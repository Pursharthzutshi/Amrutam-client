import { Schema, model, Types } from 'mongoose';
const SlotHoldSchema = new Schema({
  doctorId: { type: Types.ObjectId, ref: 'Doctor', required: true, index: true },
  datetime: { type: Date, required: true, index: true },
  userId: { type: Types.ObjectId, ref: 'User', required: true, index: true },
  expiresAt: { type: Date, required: true, index: true }
}, { timestamps: true });
SlotHoldSchema.index({ doctorId: 1, datetime: 1 }, { unique: true });
SlotHoldSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
export default model('SlotHold', SlotHoldSchema);
