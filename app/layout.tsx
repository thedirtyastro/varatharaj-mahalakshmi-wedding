import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "மு வரதராஜ் & செ மகாலட்சுமி | திருமண அழைப்பிதழ்",
  description:
    "மு வரதராஜ் மற்றும் செ மகாலட்சுமியின் திருமண அழைப்பிதழ். அன்பும் அறமும் இணையும் இனிய தருணத்தில் எங்களுடன் கலந்து கொள்ளுங்கள்.",
  applicationName: "தமிழ் திருமண அழைப்பிதழ்",
  openGraph: {
    title: "மு வரதராஜ் & செ மகாலட்சுமி | திருமண அழைப்பிதழ்",
    description: "இரு குடும்பத்தினரின் அன்பான திருமண அழைப்பு.",
    type: "website",
    locale: "ta_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f0e5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ta">
      <body>
        <div className="mobile-frame">{children}</div>
      </body>
    </html>
  );
}
