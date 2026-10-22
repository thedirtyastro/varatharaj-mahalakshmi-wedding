import { weddingDetails, type WeddingEvent } from "@/lib/wedding";

function formatUtcStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcs(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function downloadCalendar(event: WeddingEvent) {
  const localDateTime = new Date(`${event.dateISO}T${event.time}:00+05:30`);
  const location = weddingDetails.venue.exactAddress || `${weddingDetails.venue.displayName}, ${weddingDetails.venue.area}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tamil Wedding Invitation//Varatharaj Mahalakshmi//TA",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${event.dateISO}@tamil-wedding-invitation.local`,
    `DTSTAMP:${formatUtcStamp(new Date())}`,
    `DTSTART:${formatUtcStamp(localDateTime)}`,
    `SUMMARY:${escapeIcs(event.calendarSummary)}`,
    `LOCATION:${escapeIcs(location)}`,
    `DESCRIPTION:${escapeIcs("இரு குடும்பத்தினரின் அன்பான திருமண அழைப்பு. மணமக்கள்: மு. வரதராஜ் & செ மகாலட்சுமி.")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = `${event.id}-varatharaj-mahalakshmi.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(href);
}

export function mapsUrl() {
  if (weddingDetails.venue.googleMapsUrl) return weddingDetails.venue.googleMapsUrl;
  const destination = weddingDetails.venue.exactAddress || weddingDetails.venue.provisionalMapsDestination;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
