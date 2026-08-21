import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EVENT_TITLE = "Viraaj's Birthday Party";
const EVENT_LOCATION = "Fieldhouse Polaris, 1400 Polaris Parkway, Columbus, OH 43240";
const EVENT_DESCRIPTION = "Get ready for some fun at Viraaj's trampoline birthday celebration.";
const EVENT_START = "20260829T134500";
const EVENT_END = "20260829T170000";
const TIMEZONE = "America/New_York";

function escapeIcsText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export async function GET() {
  const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const uid = `viraaj-birthday-${Date.now()}@rsvp.local`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Viraaj RSVP//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART;TZID=${TIMEZONE}:${EVENT_START}`,
    `DTEND;TZID=${TIMEZONE}:${EVENT_END}`,
    `SUMMARY:${escapeIcsText(EVENT_TITLE)}`,
    `LOCATION:${escapeIcsText(EVENT_LOCATION)}`,
    `DESCRIPTION:${escapeIcsText(EVENT_DESCRIPTION)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Reminder",
    "TRIGGER:-P1D",
    "END:VALARM",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Reminder",
    "TRIGGER:-PT5H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new NextResponse(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="viraaj-birthday.ics"',
      "Cache-Control": "no-store",
    },
  });
}
