export const weddingDetails = {
  couple: {
    groom: {
      name: "மு வரதராஜ்",
      father: "முருகன்",
      mother: "கவிதா",
    },
    bride: {
      name: "செ மகாலட்சுமி",
      father: "செல்வம்",
      mother: "அரசி",
    },
  },
  venue: {
    displayName: "திருப்பரங்குன்றம்",
    area: "மதுரை, தமிழ்நாடு",
    // Replace with the exact hall name/address before publishing.
    exactAddress: "",
    googleMapsUrl: "",
    provisionalMapsDestination: "Thiruparankundram, Madurai, Tamil Nadu, India",
  },
  events: [
    {
      id: "reception",
      title: "திருமண வரவேற்பு",
      dateISO: "2027-02-17",
      time: "18:00",
      displayDate: "௧௭ பிப்ரவரி ௨௦௨௭",
      weekday: "புதன்கிழமை",
      displayTime: "மாலை ௬:௦௦ மணி முதல்",
      calendarSummary: "திருமண வரவேற்பு | மு வரதராஜ் & செ மகாலட்சுமி",
    },
    {
      id: "wedding",
      title: "திருமணம்",
      dateISO: "2027-02-18",
      time: "10:00",
      displayDate: "௧௮ பிப்ரவரி ௨௦௨௭",
      weekday: "வியாழக்கிழமை",
      displayTime: "காலை ௧௦:௦௦ மணி முதல்",
      calendarSummary: "திருமணம் | மு வரதராஜ் & செ மகாலட்சுமி",
    },
  ],
  poems: {
    kurunthogai40: [
      "யாயும் ஞாயும் யாராகியரோ?",
      "எந்தையும் நுந்தையும் எம்முறைக் கேளிர்?",
      "யானும் நீயும் எவ்வழி அறிதும்?",
      "செம்புலப் பெயனீர் போல",
      "அன்புடை நெஞ்சம் தாம் கலந்தனவே.",
    ],
    thirukkural45: [
      "அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை",
      "பண்பும் பயனும் அது.",
    ],
  },
  closingMessage: [
    "இரு மனங்கள் ஒன்றிணையும் இந்த இனிய தருணத்தில்,",
    "உங்கள் வருகையும் அன்பான வாழ்த்துகளும்",
    "எங்கள் மகிழ்ச்சியை மேலும் சிறப்பிக்கட்டும்.",
  ],
} as const;

export type WeddingEvent = (typeof weddingDetails.events)[number];
