"use client";

import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { weddingDetails } from "@/lib/wedding";
import { downloadCalendar, mapsUrl } from "@/lib/calendar";

const reception = weddingDetails.events[0];

export default function ReceptionSection() {
  return (
    <section id="events" className="event-section reception-section">
      <div className="event-paper-texture" />
      <img className="event-arch decor-image depth-art" src="/tamil-parallax/resampled_2x/decor/mandapam_arch.png" alt="" />
      <img className="event-garland decor-image" src="/tamil-parallax/resampled_2x/decor/hanging_garlands_top.png" alt="" />
      <img className="event-leaf-left decor-image" src="/tamil-parallax/resampled_2x/foliage/banana_leaves_left.png" alt="" />
      <img className="event-leaf-right decor-image" src="/tamil-parallax/resampled_2x/foliage/large_plant_right.png" alt="" />
      <img className="event-petal petal-one" src="/tamil-parallax/resampled_2x/effects/floating_petals.png" alt="" />
      <img className="event-petal petal-two" src="/tamil-parallax/resampled_2x/effects/floating_petals.png" alt="" />
      <div className="event-layout">
        <div className="event-copy reveal">
          <p className="section-kicker"><span /> முதல் மங்கல நிகழ்வு <span /></p>
          <p className="event-overline">அன்புடன் அழைக்கிறோம்</p>
          <h2>திருமண<br /><em>வரவேற்பு</em></h2>
          <div className="event-divider"><i /><span>✦</span><i /></div>
          <p className="event-date">{reception.displayDate}</p>
          <p className="event-weekday">{reception.weekday}</p>
          <p className="event-time">{reception.displayTime}</p>
          <div className="venue-line">
            <MapPin size={17} strokeWidth={1.5} />
            <span>{weddingDetails.venue.displayName}<small>{weddingDetails.venue.area}</small></span>
          </div>
          <div className="event-actions">
            <button className="button button-primary" onClick={() => window.open(mapsUrl(), "_blank", "noopener,noreferrer")}>
              <MapPin size={16} /> வழித்தடம் காண <ArrowUpRight size={14} />
            </button>
            <button className="button button-outline" onClick={() => downloadCalendar(reception)}>
              <CalendarDays size={16} /> நாட்காட்டியில் சேர்
            </button>
          </div>
        </div>
        <div className="reception-visual" aria-label="பாரம்பரிய திருமண உடையில் மணமக்கள்">
          <div className="visual-halo" />
          <img className="reception-pillar" src="/tamil-parallax/resampled_2x/temple/mandapam.png" alt="" />
          <img className="reception-groom depth-art" src="/tamil-parallax/resampled_2x/couple/groom_standing.png" alt="பாரம்பரிய உடையில் மணமகன்" />
          <img className="reception-bride depth-art" src="/tamil-parallax/resampled_2x/couple/bride_standing.png" alt="பாரம்பரிய பட்டுப்புடவையில் மணமகள்" />
          <img className="reception-lamp" src="/tamil-parallax/resampled_2x/decor/brass_lamps.png" alt="" />
          <div className="visual-caption">இணையும் இரு இல்லங்கள்</div>
        </div>
      </div>
    </section>
  );
}
