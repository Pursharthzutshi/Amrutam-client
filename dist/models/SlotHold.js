"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const SlotHoldSchema = new mongoose_1.Schema({
    doctorId: { type: mongoose_1.Types.ObjectId, ref: 'Doctor', required: true, index: true },
    datetime: { type: Date, required: true, index: true },
    userId: { type: mongoose_1.Types.ObjectId, ref: 'User', required: true, index: true },
    expiresAt: { type: Date, required: true, index: true }
}, { timestamps: true });
SlotHoldSchema.index({ doctorId: 1, datetime: 1 }, { unique: true });
SlotHoldSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
exports.default = (0, mongoose_1.model)('SlotHold', SlotHoldSchema);
