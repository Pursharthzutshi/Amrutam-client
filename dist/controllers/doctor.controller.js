"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchDoctors = searchDoctors;
exports.getDoctorSlots = getDoctorSlots;
const Doctor_1 = __importDefault(require("../models/Doctor"));
const Appointment_1 = __importDefault(require("../models/Appointment"));
const SlotHold_1 = __importDefault(require("../models/SlotHold"));
const Availability_1 = __importDefault(require("../models/Availability"));
const availability_service_1 = require("../services/availability.service");
async function searchDoctors(req, res) {
    const { specialization, mode, city, days = 14 } = req.query;
    const q = {};
    if (specialization)
        q.specializations = specialization;
    if (mode)
        q.mode = mode;
    if (city)
        q.city = city;
    const doctors = await Doctor_1.default.find(q).lean();
    const now = new Date();
    const doctorWithNext = [];
    for (const d of doctors) {
        const avail = await Availability_1.default.findOne({ doctorId: d._id }).lean();
        const slots = await (0, availability_service_1.generateSlotsForHorizon)(d._id, avail, now, Number(days));
        const booked = await Appointment_1.default.find({ doctorId: d._id, status: 'BOOKED', datetime: { $gte: now } }).select('datetime').lean();
        const held = await SlotHold_1.default.find({ doctorId: d._id, expiresAt: { $gt: now } }).select('datetime').lean();
        const taken = new Set([...booked, ...held].map(x => new Date(x.datetime).getTime()));
        const next = slots.find(s => !taken.has(s.getTime()));
        doctorWithNext.push({ ...d, nextAvailableAt: next || null });
    }
    doctorWithNext.sort((a, b) => {
        if (!a.nextAvailableAt && !b.nextAvailableAt)
            return 0;
        if (!a.nextAvailableAt)
            return 1;
        if (!b.nextAvailableAt)
            return -1;
        return new Date(a.nextAvailableAt).getTime() - new Date(b.nextAvailableAt).getTime();
    });
    res.json({ results: doctorWithNext });
}
async function getDoctorSlots(req, res) {
    const { id } = req.params;
    const { days = 7 } = req.query;
    const now = new Date();
    const avail = await Availability_1.default.findOne({ doctorId: id }).lean();
    const slots = await (0, availability_service_1.generateSlotsForHorizon)(id, avail, now, Number(days));
    const booked = await Appointment_1.default.find({ doctorId: id, status: 'BOOKED', datetime: { $gte: now } }).select('datetime').lean();
    const held = await SlotHold_1.default.find({ doctorId: id, expiresAt: { $gt: now } }).select('datetime').lean();
    const taken = new Set([...booked, ...held].map(x => new Date(x.datetime).getTime()));
    const available = slots.filter(s => !taken.has(s.getTime()));
    res.json({ results: available });
}
