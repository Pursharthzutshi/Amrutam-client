"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const AppointmentSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Types.ObjectId, ref: 'User', index: true, required: true },
    doctorId: { type: mongoose_1.Types.ObjectId, ref: 'Doctor', index: true, required: true },
    datetime: { type: Date, index: true, required: true },
    mode: { type: String, enum: ['ONLINE', 'IN_PERSON'], required: true },
    status: { type: String, enum: ['BOOKED', 'COMPLETED', 'CANCELLED'], index: true, default: 'BOOKED' },
    otpConfirmed: { type: Boolean, default: false },
    fee: Number,
    notes: String
}, { timestamps: true });
AppointmentSchema.index({ doctorId: 1, datetime: 1, status: 1 });
exports.default = (0, mongoose_1.model)('Appointment', AppointmentSchema);
