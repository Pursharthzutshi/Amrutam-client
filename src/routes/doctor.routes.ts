import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { searchDoctors, getDoctorSlots } from '../controllers/doctor.controller';
const r = Router();
r.get('/search', requireAuth, searchDoctors);
r.get('/:id/slots', requireAuth, getDoctorSlots);
export default r;
