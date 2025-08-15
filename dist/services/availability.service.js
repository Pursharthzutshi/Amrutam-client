"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSlotsForHorizon = generateSlotsForHorizon;
const time_1 = require("../utils/time");
async function generateSlotsForHorizon(_doctorId, availability, from, days) {
    if (!availability || !availability.rules?.length)
        return [];
    const slots = [];
    const horizon = (0, time_1.rangeDays)(from, days);
    for (const day of horizon) {
        const dow = day.getDay();
        for (const r of availability.rules) {
            if (!r.daysOfWeek?.includes(dow))
                continue;
            const [sh, sm] = r.startTime.split(':').map(Number);
            const [eh, em] = r.endTime.split(':').map(Number);
            let cursor = new Date(day.getFullYear(), day.getMonth(), day.getDate(), sh, sm, 0, 0);
            const end = new Date(day.getFullYear(), day.getMonth(), day.getDate(), eh, em, 0, 0);
            while (cursor < end) {
                slots.push(new Date(cursor));
                cursor = (0, time_1.addMinutes)(cursor, r.slotMinutes || 30);
            }
        }
    }
    return slots.filter(s => s >= from);
}
