"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const doctor_controller_1 = require("../controllers/doctor.controller");
const r = (0, express_1.Router)();
r.get('/search', auth_1.requireAuth, doctor_controller_1.searchDoctors);
r.get('/:id/slots', auth_1.requireAuth, doctor_controller_1.getDoctorSlots);
exports.default = r;
