import { ArrowDown, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="top" className="hero-scroll" aria-label="கோவில் வாசல்">
      <div className="hero-stage">
        <div className="hero-sky" />
        <div className="hero-sun-glow" />
        <img className="parallax-layer layer-mountains" src="/tamil-parallax/resampled_2x/background/mountain_range.png" alt="" />
        <img className="parallax-layer layer-tree-left" src="/tamil-parallax/resampled_2x/background/distant_trees_left.png" alt="" />
        <img className="parallax-layer layer-tree-right" src="/tamil-parallax/resampled_2x/background/trees_right.png" alt="" />
        <img className="parallax-layer layer-palms" src="/tamil-parallax/resampled_2x/foliage/palm_trees.png" alt="" />
        <img className="parallax-layer layer-temple" src="/tamil-parallax/resampled_2x/temple/gopuram_main.png" alt="திருக்கோவில் கோபுரம்" fetchPriority="high" />
        <img className="parallax-layer layer-mandapam" src="/tamil-parallax/resampled_2x/temple/mandapam_entrance.png" alt="" />
        <img className="parallax-layer layer-path" src="/tamil-parallax/resampled_2x/background/garden_path.png" alt="" />
        <img className="parallax-layer layer-flowers" src="/tamil-parallax/resampled_2x/flowers/foreground_flower_beds.png" alt="" />
    
        <div className="hero-vignette" />
        <div className="hero-copy" style={{ bottom: "auto", top: "12%" }}>
          <span className="eyebrow"><Sparkles size={14} /> ஒரு இனிய தொடக்கம்</span>
          <p>இயற்கையும் இறையருளும்</p>
          <h1>சாட்சி நிற்க...</h1>
          <div className="hero-monogram">V <span>✦</span> M</div>
          <span className="hero-rule"><i /> ♡ <i /></span>
        </div>

        <div className="hero-side-note">திருப்பரங்குன்றம் · மதுரை</div>
      </div>
    </section>
  );
}
