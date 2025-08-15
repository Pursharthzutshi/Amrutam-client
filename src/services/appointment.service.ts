import mongoose from 'mongoose';
import SlotHold from '../models/SlotHold';
import Appointment from '../models/Appointment';
const HOLD_MINUTES = 5;
export async function holdSlot({ userId, doctorId, datetime }: {
  userId: string; doctorId: string; datetime: Date;
}) {
  const expiresAt = new Date(Date.now() + HOLD_MINUTES * 60_000);
  try {
    await SlotHold.create({ userId, doctorId, datetime, expiresAt });
    return { ok: true, expiresAt };
  } catch (e: any) {
    if (e.code === 11000) return { ok: false, reason: 'already_held' };
    throw e;
  }
}
export async function confirmBookingWithOTP({
  userId, doctorId, datetime, mode, fee
}: { userId: string; doctorId: string; datetime: Date; mode:'ONLINE'|'IN_PERSON'; fee:number }) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const hold = await SlotHold.findOne({ doctorId, datetime }).session(session);
    if (!hold || hold.userId.toString() !== userId) {
      await session.abortTransaction(); return { ok: false, reason: 'no_valid_hold' };
    }
    const clash = await Appointment.findOne({ doctorId, datetime, status: 'BOOKED' }).session(session);
    if (clash) { await session.abortTransaction(); return { ok: false, reason: 'already_booked' }; }
    const appt = await Appointment.create([{
      userId, doctorId, datetime, mode, fee, otpConfirmed: true, status: 'BOOKED'
    }], { session });
    await SlotHold.deleteOne({ _id: hold._id }).session(session);
    await session.commitTransaction();
    return { ok: true, appointment: appt[0] };
  } catch (e) {
    await session.abortTransaction(); throw e;
  } finally {
    session.endSession();
  }
}
export async function cancelAppointment({ appointmentId, userId }: { appointmentId: string; userId: string }) {
  const appt = await Appointment.findById(appointmentId);
  if (!appt) return { ok: false, reason: 'not_found' };
  if (appt.userId.toString() !== userId) return { ok: false, reason: 'forbidden' };
  const twentyFourH = 24 * 60 * 60 * 1000;
  if (appt.datetime.getTime() - Date.now() <= twentyFourH) return { ok: false, reason: 'too_late' };
  appt.status = 'CANCELLED';
  await appt.save();
  return { ok: true };
}
export async function reschedule({ appointmentId, userId, newDatetime }: {
  appointmentId: string; userId: string; newDatetime: Date;
}) {
  const appt = await Appointment.findById(appointmentId);
  if (!appt || appt.userId.toString() !== userId) return { ok: false, reason: 'forbidden' };
  const twentyFourH = 24 * 60 * 60 * 1000;
  if (appt.datetime.getTime() - Date.now() <= twentyFourH) return { ok: false, reason: 'too_late' };
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const clash = await Appointment.findOne({ doctorId: appt.doctorId, datetime: newDatetime, status: 'BOOKED' }).session(session);
    if (clash) { await session.abortTransaction(); return { ok: false, reason: 'target_taken' }; }
    appt.datetime = newDatetime;
    await appt.save({ session });
    await session.commitTransaction();
    return { ok: true, appointment: appt };
  } catch (e) {
    await session.abortTransaction(); throw e;
  } finally {
    session.endSession();
  }
}
