"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const AvailabilitySchema = new mongoose_1.Schema({
    doctorId: { type: mongoose_1.Types.ObjectId, ref: 'Doctor', index: true, required: true },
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
exports.default = (0, mongoose_1.model)('Availability', AvailabilitySchema);
