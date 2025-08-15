"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.hold = hold;
exports.sendOTPHandler = sendOTPHandler;
exports.confirm = confirm;
exports.cancel = cancel;
exports.reschedule = reschedule;
exports.list = list;
const svc = __importStar(require("../services/appointment.service"));
const otp_service_1 = require("../services/otp.service");
async function hold(req, res) {
    const { doctorId, datetime } = req.body;
    const out = await svc.holdSlot({ userId: req.user.sub, doctorId, datetime: new Date(datetime) });
    if (!out.ok)
        return res.status(409).json(out);
    res.json(out);
}
async function sendOTPHandler(_req, res) {
    res.json({ ok: true });
}
async function confirm(req, res) {
    const { doctorId, datetime, mode, fee, otp } = req.body;
    if (!(await (0, otp_service_1.verifyOTP)('NA', otp)))
        return res.status(400).json({ ok: false, reason: 'otp_invalid' });
    const out = await svc.confirmBookingWithOTP({ userId: req.user.sub, doctorId, datetime: new Date(datetime), mode, fee });
    if (!out.ok)
        return res.status(409).json(out);
    res.json(out);
}
async function cancel(req, res) {
    const out = await svc.cancelAppointment({ appointmentId: req.params.id, userId: req.user.sub });
    if (!out.ok)
        return res.status(400).json(out);
    res.json(out);
}
async function reschedule(req, res) {
    const out = await svc.reschedule({ appointmentId: req.params.id, userId: req.user.sub, newDatetime: new Date(req.body.newDatetime) });
    if (!out.ok)
        return res.status(400).json(out);
    res.json(out);
}
async function list(req, res) {
    const { status } = req.query;
    const query = { userId: req.user.sub };
    if (status)
        query.status = status;
    const m = (await Promise.resolve().then(() => __importStar(require('../models/Appointment')))).default;
    const appts = await m.find(query).sort({ datetime: 1 });
    res.json({ results: appts });
}
