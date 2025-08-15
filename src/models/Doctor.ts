import { Schema, model, Types } from 'mongoose';
const DoctorSchema = new Schema({
  userId: { type: Types.ObjectId, ref: 'User', required: true, unique: true },
  specializations: [{ type: String, index: true }],
  mode: [{ type: String, enum: ['ONLINE','IN_PERSON'] }],
  clinicAddress: { type: String },
  city: { type: String, index: true },
  fee: { type: Number, default: 0 },
  ratingAvg: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 }
}, { timestamps: true });
DoctorSchema.index({ specializations: 1, city: 1 });
export default model('Doctor', DoctorSchema);
