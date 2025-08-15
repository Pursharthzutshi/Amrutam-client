"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.holdSlot = holdSlot;
exports.confirmBookingWithOTP = confirmBookingWithOTP;
exports.cancelAppointment = cancelAppointment;
exports.reschedule = reschedule;
const mongoose_1 = __importDefault(require("mongoose"));
const SlotHold_1 = __importDefault(require("../models/SlotHold"));
const Appointment_1 = __importDefault(require("../models/Appointment"));
const HOLD_MINUTES = 5;
async function holdSlot({ userId, doctorId, datetime }) {
    const expiresAt = new Date(Date.now() + HOLD_MINUTES * 60000);
    try {
        await SlotHold_1.default.create({ userId, doctorId, datetime, expiresAt });
        return { ok: true, expiresAt };
    }
    catch (e) {
        if (e.code === 11000)
            return { ok: false, reason: 'already_held' };
        throw e;
    }
}
async function confirmBookingWithOTP({ userId, doctorId, datetime, mode, fee }) {
    const session = await mongoose_1.default.startSession();
    session.startTransaction();
    try {
        const hold = await SlotHold_1.default.findOne({ doctorId, datetime }).session(session);
        if (!hold || hold.userId.toString() !== userId) {
            await session.abortTransaction();
            return { ok: false, reason: 'no_valid_hold' };
        }
        const clash = await Appointment_1.default.findOne({ doctorId, datetime, status: 'BOOKED' }).session(session);
        if (clash) {
            await session.abortTransaction();
            return { ok: false, reason: 'already_booked' };
        }
        const appt = await Appointment_1.default.create([{
                userId, doctorId, datetime, mode, fee, otpConfirmed: true, status: 'BOOKED'
            }], { session });
        await SlotHold_1.default.deleteOne({ _id: hold._id }).session(session);
        await session.commitTransaction();
        return { ok: true, appointment: appt[0] };
    }
    catch (e) {
        await session.abortTransaction();
        throw e;
    }
    finally {
        session.endSession();
    }
}
async function cancelAppointment({ appointmentId, userId }) {
    const appt = await Appointment_1.default.findById(appointmentId);
    if (!appt)
        return { ok: false, reason: 'not_found' };
    if (appt.userId.toString() !== userId)
        return { ok: false, reason: 'forbidden' };
    const twentyFourH = 24 * 60 * 60 * 1000;
    if (appt.datetime.getTime() - Date.now() <= twentyFourH)
        return { ok: false, reason: 'too_late' };
    appt.status = 'CANCELLED';
    await appt.save();
    return { ok: true };
}
async function reschedule({ appointmentId, userId, newDatetime }) {
    const appt = await Appointment_1.default.findById(appointmentId);
    if (!appt || appt.userId.toString() !== userId)
        return { ok: false, reason: 'forbidden' };
    const twentyFourH = 24 * 60 * 60 * 1000;
    if (appt.datetime.getTime() - Date.now() <= twentyFourH)
        return { ok: false, reason: 'too_late' };
    const session = await mongoose_1.default.startSession();
    session.startTransaction();
    try {
        const clash = await Appointment_1.default.findOne({ doctorId: appt.doctorId, datetime: newDatetime, status: 'BOOKED' }).session(session);
        if (clash) {
            await session.abortTransaction();
            return { ok: false, reason: 'target_taken' };
        }
        appt.datetime = newDatetime;
        await appt.save({ session });
        await session.commitTransaction();
        return { ok: true, appointment: appt };
    }
    catch (e) {
        await session.abortTransaction();
        throw e;
    }
    finally {
        session.endSession();
    }
}
