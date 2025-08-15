"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const DoctorSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Types.ObjectId, ref: 'User', required: true, unique: true },
    specializations: [{ type: String, index: true }],
    mode: [{ type: String, enum: ['ONLINE', 'IN_PERSON'] }],
    clinicAddress: { type: String },
    city: { type: String, index: true },
    fee: { type: Number, default: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 }
}, { timestamps: true });
DoctorSchema.index({ specializations: 1, city: 1 });
exports.default = (0, mongoose_1.model)('Doctor', DoctorSchema);
