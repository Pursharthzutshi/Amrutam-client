"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOTP = sendOTP;
exports.verifyOTP = verifyOTP;
async function sendOTP(_phone) {
    const code = '123456';
    return code;
}
async function verifyOTP(_phone, code) {
    return code === '123456';
}
