"use client";

import { useRef, useState } from "react";
import { useGsapAnimations } from "@/components/useGsapAnimations";
import HeroSection from "@/components/sections/HeroSection";
import CoupleSection from "@/components/sections/CoupleSection";
import CountdownSection from "@/components/sections/CountdownSection";
import ReceptionSection from "@/components/sections/ReceptionSection";
import WeddingSection from "@/components/sections/WeddingSection";
import ClosingSection from "@/components/sections/ClosingSection";

export default function WeddingExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shareNotice, setShareNotice] = useState("");

  useGsapAnimations(rootRef);

  async function shareInvitation() {
    const url = `${window.location.origin}${window.location.pathname}`;
    const shareData = {
      title: "மு வரதராஜ் & செ மகாலட்சுமி | திருமண அழைப்பிதழ்",
      text: "எங்கள் மகிழ்ச்சியான தருணத்தில் தாங்களும் கலந்து கொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.",
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareNotice("அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது");
        window.setTimeout(() => setShareNotice(""), 2800);
      } else {
        window.prompt("அழைப்பிதழ் இணைப்பை நகலெடுக்கவும்", url);
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setShareNotice("இணைப்பைப் பகிர முடியவில்லை. மீண்டும் முயற்சிக்கவும்.");
        window.setTimeout(() => setShareNotice(""), 3000);
      }
    }
  }

  return (
    <main ref={rootRef} className="wedding-experience">
      <HeroSection />
      <CoupleSection />
      <CountdownSection />
      <ReceptionSection />
      <WeddingSection />
      <ClosingSection onShare={shareInvitation} />
      {shareNotice && <div role="status" className="toast-notice">{shareNotice}</div>}
    </main>
  );
}
