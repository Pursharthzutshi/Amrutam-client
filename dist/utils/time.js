"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addMinutes = addMinutes;
exports.rangeDays = rangeDays;
function addMinutes(d, m) { return new Date(d.getTime() + m * 60000); }
function rangeDays(from, days) {
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    return Array.from({ length: days }, (_, i) => new Date(start.getTime() + i * 24 * 60 * 60 * 1000));
}
