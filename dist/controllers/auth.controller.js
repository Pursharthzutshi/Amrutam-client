"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const env_1 = require("../config/env");
async function register(req, res) {
    const { name, phone, password, role = 'USER' } = req.body;
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const u = await User_1.default.create({ name, phone, passwordHash, role });
    res.json({ id: u._id });
}
async function login(req, res) {
    const { phone, password } = req.body;
    const u = await User_1.default.findOne({ phone });
    if (!u || !(await bcryptjs_1.default.compare(password, u.passwordHash)))
        return res.status(401).json({ error: 'invalid_credentials' });
    const token = jsonwebtoken_1.default.sign({ sub: u._id.toString(), role: u.role }, env_1.env.JWT_SECRET, { expiresIn: env_1.env.JWT_EXPIRES_IN });
    res.json({ token });
}
