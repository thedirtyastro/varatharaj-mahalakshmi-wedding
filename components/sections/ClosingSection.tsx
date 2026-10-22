import { ArrowUpRight, CalendarDays, Heart, Share2 } from "lucide-react";
import { weddingDetails } from "@/lib/wedding";
import { downloadCalendar } from "@/lib/calendar";

const wedding = weddingDetails.events[1];

export default function ClosingSection({ onShare }: { onShare: () => void }) {
  return (
    <section id="blessings" className="closing-section paper-section">
      <img className="closing-garlands decor-image" src="/tamil-parallax/resampled_2x/decor/hanging_garlands_top.png" alt="" />
      <img className="closing-leaf-left decor-image" src="/tamil-parallax/resampled_2x/foliage/banana_leaves_left.png" alt="" />
      <img className="closing-leaf-right decor-image" src="/tamil-parallax/resampled_2x/foliage/large_plant_right.png" alt="" />
      <img className="closing-hands depth-art" src="/tamil-parallax/resampled_2x/couple/hands_closeup.png" alt="மணமக்களின் இணைந்த கரங்கள்" />
      <img className="closing-lamp" src="/tamil-parallax/resampled_2x/decor/brass_lamps.png" alt="" />
      <div className="closing-copy reveal">
        <span className="closing-heart"><Heart size={17} strokeWidth={1.4} /></span>
        <p className="section-kicker"><span /> அன்புடன் <span /></p>
        <h2>மனமார்ந்த<br /><em>நன்றிகள்</em></h2>
        <div className="event-divider"><i /><span>✦</span><i /></div>
        {weddingDetails.closingMessage.map((line) => <p className="closing-line" key={line}>{line}</p>)}
        <p className="closing-invite">வாருங்கள்! மணமக்களை வாழ்த்துங்கள்.</p>
        <p className="closing-names">மு வரதராஜ் <span>♥</span> செ மகாலட்சுமி</p>
        <div className="closing-actions">
          <button className="button button-primary" onClick={onShare}><Share2 size={16} /> அழைப்பைப் பகிர</button>
          <button className="button button-outline" onClick={() => downloadCalendar(wedding)}><CalendarDays size={16} /> நாட்காட்டியில் சேர்</button>
        </div>
        <a className="back-to-top" href="#top">மீண்டும் காண <ArrowUpRight size={15} /></a>
      </div>
      <footer className="site-footer">அன்பும் அறமும் என்றும் நிலைக்கட்டும் <span>✦</span></footer>
    </section>
  );
}
