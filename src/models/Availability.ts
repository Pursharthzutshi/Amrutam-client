import { Schema, model, Types } from 'mongoose';
const AvailabilitySchema = new Schema({
  doctorId: { type: Types.ObjectId, ref: 'Doctor', index: true, required: true },
  rules: [{
    daysOfWeek: [{ type: Number }],
    startTime: { type: String },
    endTime: { type: String },
    slotMinutes: { type: Number, default: 30 }
  }],
  overrides: [{
    date: { type: String },
    add: [String],
    remove: [String]
  }]
}, { timestamps: true });
export default model('Availability', AvailabilitySchema);
