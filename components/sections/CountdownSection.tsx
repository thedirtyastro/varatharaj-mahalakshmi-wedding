"use client";

import { useEffect, useState } from "react";
import { Flower2 } from "lucide-react";

type CountdownParts = { days: number; hours: number; minutes: number; seconds: number };

const WEDDING_START = new Date("2027-02-18T10:00:00+05:30").getTime();

function taNumber(value: number) {
  return String(value).padStart(2, "0").replace(/[0-9]/g, (d) => "௦௧௨௩௪௫௬௭௮௯"[Number(d)]);
}

export default function CountdownSection() {
  const [countdown, setCountdown] = useState<CountdownParts>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, WEDDING_START - Date.now());
      setCountdown({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
      });
      setReady(true);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="countdown-band" aria-label="திருமணத்திற்கான கவுண்ட்டவுன்">
      <div className="countdown-glow" />
      <img className="countdown-leaf countdown-leaf-left" src="/tamil-parallax/resampled_2x/foliage/banana_leaves_left.png" alt="" />
      <img className="countdown-leaf countdown-leaf-right" src="/tamil-parallax/resampled_2x/foliage/banana_leaves_right.png" alt="" />
      <div className="countdown-inner reveal">
        <p className="countdown-eyebrow"><Flower2 size={16} /> இனிய நாளை எதிர்நோக்கி</p>
        <h2>திருமணத்திற்கு இன்னும்</h2>
        {ready && WEDDING_START <= Date.now() ? (
          <p className="wedding-started">மங்கல நிகழ்வு தொடங்கிவிட்டது</p>
        ) : (
          <div className="countdown-grid" aria-live="polite">
            {([
              [countdown.days, "நாட்கள்"],
              [countdown.hours, "மணிநேரம்"],
              [countdown.minutes, "நிமிடங்கள்"],
              [countdown.seconds, "விநாடிகள்"],
            ] as const).map(([value, label]) => (
              <div className="countdown-unit" key={label}>
                <strong>{taNumber(Number(value))}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
        <p className="countdown-date">௧௮ பிப்ரவரி ௨௦௨௭ · காலை ௧௦:௦௦ மணி</p>
      </div>
    </section>
  );
}
