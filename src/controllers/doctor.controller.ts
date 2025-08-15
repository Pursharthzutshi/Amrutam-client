import Doctor from '../models/Doctor';
import Appointment from '../models/Appointment';
import SlotHold from '../models/SlotHold';
import Availability from '../models/Availability';
import { generateSlotsForHorizon } from '../services/availability.service';
export async function searchDoctors(req: any, res: any) {
  const { specialization, mode, city, days = 14 } = req.query;
  const q: any = {};
  if (specialization) q.specializations = specialization;
  if (mode) q.mode = mode;
  if (city) q.city = city;
  const doctors = await Doctor.find(q).lean();
  const now = new Date();
  const doctorWithNext: any[] = [];
  for (const d of doctors) {
    const avail = await Availability.findOne({ doctorId: d._id }).lean();
    const slots = await generateSlotsForHorizon(d._id, avail, now, Number(days));
    const booked = await Appointment.find({ doctorId: d._id, status: 'BOOKED', datetime: { $gte: now }}).select('datetime').lean();
    const held = await SlotHold.find({ doctorId: d._id, expiresAt: { $gt: now }}).select('datetime').lean();
    const taken = new Set([...booked, ...held].map(x => new Date(x.datetime).getTime()));
    const next = slots.find(s => !taken.has(s.getTime()));
    doctorWithNext.push({ ...d, nextAvailableAt: next || null });
  }
  doctorWithNext.sort((a,b) => {
    if (!a.nextAvailableAt && !b.nextAvailableAt) return 0;
    if (!a.nextAvailableAt) return 1;
    if (!b.nextAvailableAt) return -1;
    return new Date(a.nextAvailableAt).getTime() - new Date(b.nextAvailableAt).getTime();
  });
  res.json({ results: doctorWithNext });
}
export async function getDoctorSlots(req: any, res: any) {
  const { id } = req.params;
  const { days = 7 } = req.query;
  const now = new Date();
  const avail = await Availability.findOne({ doctorId: id }).lean();
  const slots = await generateSlotsForHorizon(id, avail, now, Number(days));
  const booked = await Appointment.find({ doctorId: id, status: 'BOOKED', datetime: { $gte: now }}).select('datetime').lean();
  const held = await SlotHold.find({ doctorId: id, expiresAt: { $gt: now }}).select('datetime').lean();
  const taken = new Set([...booked, ...held].map(x => new Date(x.datetime).getTime()));
  const available = slots.filter(s => !taken.has(s.getTime()));
  res.json({ results: available });
}
