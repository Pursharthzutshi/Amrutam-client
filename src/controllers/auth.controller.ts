import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";
import User from '../models/User';
import 'dotenv/config';

export async function register(req: any, res: any) {
  const { name, phone, password, role='USER' } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  const u = await User.create({ name, phone, passwordHash, role });
  res.json({ id: u._id });
}
export async function login(req: any, res: any) {
  const { phone, password } = req.body;
  const u = await User.findOne({ phone });
  if (!u || !(await bcrypt.compare(password, u.passwordHash))) return res.status(401).json({ error: 'invalid_credentials' });

const token = (jwt as any).sign(
  { sub: u._id.toString(), role: u.role },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN }
);

  res.json({ token });
}
