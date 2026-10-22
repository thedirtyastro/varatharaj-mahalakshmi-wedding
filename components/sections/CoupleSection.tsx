import { ChevronDown } from "lucide-react";
import { weddingDetails } from "@/lib/wedding";

export default function CoupleSection() {
  return (
    <section id="couple" className="couple-section paper-section">
      <div className="section-backdrop-mountains" />
      <img className="decor-image intro-gopuram depth-art" src="/tamil-parallax/resampled_2x/temple/gopuram_main.png" alt="" />
      <img className="decor-image intro-flower-left depth-art" src="/tamil-parallax/resampled_2x/flowers/flower_tree_left.png" alt="" />
      <img className="decor-image intro-flower-right depth-art" src="/tamil-parallax/resampled_2x/flowers/flower_tree_right.png" alt="" />
      <img className="decor-image intro-garlands" src="/tamil-parallax/resampled_2x/decor/hanging_garlands_top.png" alt="" />
      <div className="couple-content">
        <p className="section-kicker reveal"><span /> இரு குடும்பத்தினரின் அன்பான அழைப்பு <span /></p>
        <div className="couple-names reveal">
          <p className="name-caption">மணமகன்</p>
          <h2>{weddingDetails.couple.groom.name}</h2>
          <p className="parent-line">{weddingDetails.couple.groom.father} · {weddingDetails.couple.groom.mother} அவர்களின் அன்பு மகன்</p>
          <span className="ampersand">&</span>
          <p className="name-caption">மணமகள்</p>
          <h2>{weddingDetails.couple.bride.name}</h2>
          <p className="parent-line">{weddingDetails.couple.bride.father} · {weddingDetails.couple.bride.mother} அவர்களின் அன்பு மகள்</p>
        </div>
        <div className="poetry-card reveal">
          <div className="poetry-ornament"><span /> ❋ <span /></div>
          <p className="poetry-label">குறுந்தொகை · பாடல் ௪௦</p>
          <blockquote>
            {weddingDetails.poems.kurunthogai40.map((line) => <span key={line}>{line}</span>)}
          </blockquote>
          <p className="poetry-author">— செம்புலப்பெயனீரார்</p>
          <p className="poetry-meaning">செம்மண்ணில் பெய்த மழைநீரைப் போல,<br />அன்புடைய இரு உள்ளங்கள் ஒன்றிணையும் பிணைப்பு.</p>
        </div>
        <a className="text-link reveal" href="#events">நிகழ்வுகளைக் காண <ChevronDown size={16} /></a>
      </div>
    </section>
  );
}
