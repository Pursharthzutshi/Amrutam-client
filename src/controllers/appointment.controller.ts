import * as svc from '../services/appointment.service';
import { verifyOTP } from '../services/otp.service';
export async function hold(req: any, res: any) {
  const { doctorId, datetime } = req.body;
  const out = await svc.holdSlot({ userId: req.user.sub, doctorId, datetime: new Date(datetime) });
  if (!out.ok) return res.status(409).json(out);
  res.json(out);
}
export async function sendOTPHandler(_req: any, res: any) {
  res.json({ ok: true });
}
export async function confirm(req: any, res: any) {
  const { doctorId, datetime, mode, fee, otp } = req.body;
  if (!(await verifyOTP('NA', otp))) return res.status(400).json({ ok:false, reason:'otp_invalid' });
  const out = await svc.confirmBookingWithOTP({ userId: req.user.sub, doctorId, datetime: new Date(datetime), mode, fee });
  if (!out.ok) return res.status(409).json(out);
  res.json(out);
}
export async function cancel(req: any, res: any) {
  const out = await svc.cancelAppointment({ appointmentId: req.params.id, userId: req.user.sub });
  if (!out.ok) return res.status(400).json(out);
  res.json(out);
}
export async function reschedule(req: any, res: any) {
  const out = await svc.reschedule({ appointmentId: req.params.id, userId: req.user.sub, newDatetime: new Date(req.body.newDatetime) });
  if (!out.ok) return res.status(400).json(out);
  res.json(out);
}
export async function list(req: any, res: any) {
  const { status } = req.query;
  const query: any = { userId: req.user.sub };
  if (status) query.status = status;
  const m = (await import('../models/Appointment')).default;
  const appts = await m.find(query).sort({ datetime: 1 });
  res.json({ results: appts });
}
