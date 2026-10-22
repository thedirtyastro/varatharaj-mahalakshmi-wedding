"use client";

import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { weddingDetails } from "@/lib/wedding";
import { downloadCalendar, mapsUrl } from "@/lib/calendar";

const wedding = weddingDetails.events[1];

export default function WeddingSection() {
  return (
    <section className="event-section wedding-section">
      <div className="wedding-ambient" />
      <img className="wedding-garland decor-image" src="/tamil-parallax/resampled_2x/decor/hanging_garlands_top.png" alt="" />
      <img className="wedding-leaf-left decor-image" src="/tamil-parallax/resampled_2x/foliage/banana_leaves_left.png" alt="" />
      <img className="wedding-leaf-right decor-image" src="/tamil-parallax/resampled_2x/foliage/banana_leaves_right.png" alt="" />
      <div className="event-layout wedding-layout">
        <div className="wedding-visual">
          <div className="wedding-visual-frame" />
          <img className="wedding-couple depth-art" src="/tamil-parallax/resampled_2x/couple/couple_seated_ceremony.png" alt="புனிதத் திருமணச் சடங்கில் மணமக்கள்" />
          <img className="wedding-lamp wedding-lamp-left" src="/tamil-parallax/resampled_2x/decor/brass_lamps.png" alt="" />
          <img className="wedding-lamp wedding-lamp-right" src="/tamil-parallax/resampled_2x/decor/brass_lamps.png" alt="" />
          <img className="wedding-vessels" src="/tamil-parallax/resampled_2x/decor/pooja_vessels_flowers.png" alt="" />
          <div className="wedding-glow" />
        </div>
        <div className="event-copy wedding-copy reveal">
          <p className="section-kicker"><span /> மங்கலத் தருணம் <span /></p>
          <p className="event-overline">அன்பும் அறமும் இணையும் நாள்</p>
          <h2>திருமணம்</h2>
          <div className="event-divider"><i /><span>✦</span><i /></div>
          <p className="event-date">{wedding.displayDate}</p>
          <p className="event-weekday">{wedding.weekday}</p>
          <p className="event-time">{wedding.displayTime}</p>
          <div className="venue-line">
            <MapPin size={17} strokeWidth={1.5} />
            <span>{weddingDetails.venue.displayName}<small>{weddingDetails.venue.area}</small></span>
          </div>
          <button className="button button-primary" onClick={() => window.open(mapsUrl(), "_blank", "noopener,noreferrer")}>
            <MapPin size={16} /> வழித்தடம் காண <ArrowUpRight size={14} />
          </button>
          <button className="button button-outline wedding-calendar" onClick={() => downloadCalendar(wedding)}>
            <CalendarDays size={16} /> நாட்காட்டியில் சேர்
          </button>
          <div className="kural-note">
            <p className="poetry-label">திருக்குறள் · குறள் ௪௫</p>
            <blockquote>{weddingDetails.poems.thirukkural45.map((line) => <span key={line}>{line}</span>)}</blockquote>
            <p className="poetry-author">— திருவள்ளுவர்</p>
            <p className="kural-meaning">அன்பும் அறமும் நிறைந்த இல்லறமே<br />வாழ்வின் சிறப்பும் பயனும் ஆகும்.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
