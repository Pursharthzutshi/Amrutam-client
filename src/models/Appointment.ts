import { Schema, model, Types } from 'mongoose';
const AppointmentSchema = new Schema({
  userId: { type: Types.ObjectId, ref: 'User', index: true, required: true },
  doctorId: { type: Types.ObjectId, ref: 'Doctor', index: true, required: true },
  datetime: { type: Date, index: true, required: true },
  mode: { type: String, enum: ['ONLINE','IN_PERSON'], required: true },
  status: { type: String, enum: ['BOOKED','COMPLETED','CANCELLED'], index: true, default: 'BOOKED' },
  otpConfirmed: { type: Boolean, default: false },
  fee: Number,
  notes: String
}, { timestamps: true });
AppointmentSchema.index({ doctorId: 1, datetime: 1, status: 1 });
export default model('Appointment', AppointmentSchema);
