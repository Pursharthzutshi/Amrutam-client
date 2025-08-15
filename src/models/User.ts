import { Schema, model } from 'mongoose';
const UserSchema = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true, index: true },
  role: { type: String, enum: ['USER','DOCTOR','ADMIN'], default: 'USER', index: true },
  passwordHash: { type: String, required: true }
}, { timestamps: true });
export default model('User', UserSchema);
