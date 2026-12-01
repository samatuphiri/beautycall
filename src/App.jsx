import { useState, useEffect, useRef } from "react";
import KaniBookingConfigurator from "./KaniBookingConfigurator.jsx";

const services = {
  individual: [
    "Royalty Massage", "Couples Massage", "Deep Tissue", "Swedish", "Aromatherapy", "Manual Lymphatic Drainage",
    "Thai", "Hot/Cold Stone", "Pre/Post Natal", "Reflexology",
    "Geriatric", "Back, Neck & Shoulders", "Leg Work", "Sports Massage"
  ],
  group: [
    "Family Wellness Experience", "Kids Massage", "Group Relaxation Sessions"
  ],
  events: [
    "Bridal Party Recovery", "Birthday Wellness Events", "Wedding Wellness",
    "Private Celebrations", "Wellness Retreats"
  ],
  corporate: [
    "Corporate Wellness Days", "Sports Event Recovery", "Ongoing Wellness Programs"
  ]
};

const serviceDescriptions = {
  "Royalty Massage": "A signature four-hand experience performed by two therapists working in synchrony. Designed to create an immersive, indulgent experience with coordinated movements and continuous attention.",
  "Couples Massage": "Enjoy a shared massage experience with two clients receiving their treatments simultaneously. A relaxing way to unwind together while each person receives individual attention.",
  "Deep Tissue": "A focused massage using slower strokes and firmer pressure to work on deeper muscle layers and areas of persistent tension. Pressure is adapted to individual comfort.",
  "Swedish": "A classic relaxation massage using flowing strokes, gentle kneading and rhythmic movements to ease everyday tension and encourage relaxation.",
  "Aromatherapy": "A soothing massage incorporating selected essential oils to complement the experience through calming aromas and flowing massage techniques.",
  "Manual Lymphatic Drainage": "A specialised, gentle massage technique using light, rhythmic movements to encourage the natural movement of lymph fluid. Performed by a suitably trained therapist.",
  "Thai": "A traditional treatment combining assisted stretches, rhythmic pressure and guided movements to encourage mobility and relaxation.",
  "Hot/Cold Stone": "A distinctive treatment incorporating heated and cooled stones alongside massage techniques to create a contrasting sensory experience.",
  "Pre/Post Natal": "A carefully adapted massage experience designed around the comfort and changing needs of expectant and new mothers, with appropriate positioning and techniques.",
  "Reflexology": "A focused treatment applying pressure to specific areas of the feet, based on traditional reflexology techniques, for a calming and restorative experience.",
  "Geriatric": "A gentle, personalised massage adapted to the comfort, mobility and individual needs of older adults.",
  "Back, Neck & Shoulders": "A targeted treatment concentrating on the back, neck and shoulder areas, using focused massage techniques to ease everyday muscular tension.",
  "Leg Work": "A focused massage for the legs, using techniques suited to tired or tense muscles. Ideal for those who spend long periods standing, walking or exercising.",
  "Sports Massage": "A focused treatment tailored to physically active individuals, incorporating techniques suited to muscular preparation, recovery and general maintenance.",
  "Bridal Party Recovery": "A dedicated pampering experience for the bridal party. From relaxing massages to beauty treatments, we bring a little calm and indulgence to the celebrations before the big day.",
  "Birthday Wellness Events": "Make a birthday celebration a little different with a tailored wellness experience. Guests can enjoy massages, beauty treatments and relaxing spa experiences in the comfort of your chosen venue.",
  "Wedding Wellness": "Thoughtfully curated wellness and pampering experiences for weddings. Whether preparing for the ceremony or unwinding afterwards, we help create moments of relaxation for the couple and their guests.",
  "Private Celebrations": "Bring a touch of luxury to your private gathering with a personalised mobile spa experience. We tailor the treatments and setup to suit the occasion, venue and people attending.",
  "Wellness Retreats": "Enhance your retreat with carefully selected massage, beauty and relaxation experiences. We work around your programme to create opportunities for guests to pause, recharge and reconnect.",
  "Corporate Wellness Days": "Bring relaxation and wellbeing into the workplace with a dedicated corporate wellness experience. We provide on-site massage and pampering services designed to give employees a chance to pause, recharge and return to their day feeling refreshed.",
  "Sports Event Recovery": "Support athletes and active participants with tailored recovery treatments at sporting events. From focused sports massage to treatments for tired muscles, we help make recovery part of the event experience.",
  "Ongoing Wellness Programs": "Make employee wellbeing an ongoing priority with a recurring wellness programme tailored to your organisation. We work with your team to arrange regular on-site treatments that fit your workplace, schedule and wellness objectives."
};

const durations = ["60 min", "90 min", "120 min"];
const addons = ["Facial Massage", "Head Massage", "Body Exfoliation", "Body Wrap + Exfoliation", "Foot Soak & Scrub"];

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const TIMES = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00", "19:30"];

function useFadeIn(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeSection({ children, className = "", delay = 0 }) {
  const [ref, visible] = useFadeIn();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDay(year, month) {
  return new Date(year, month, 1).getDay();
}

export default function KaniLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [expandedService, setExpandedService] = useState(null);
  const [selectedService, setSelectedService] = useState(1);
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [selectedDate, setSelectedDate] = useState(18);
  const [selectedTime, setSelectedTime] = useState(4);
  const [calMonth, setCalMonth] = useState(4); // May = 4
  const [calYear, setCalYear] = useState(2026);
  const [address, setAddress] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const serviceTrackRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleAddon = (i) =>
    setSelectedAddons((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);

  const handleWhatsApp = () => {
    const svc = services.individual[selectedService];
    const dur = durations[selectedDuration];
    const addonList = selectedAddons.map((i) => addons[i]).join(", ") || "None";
    const msg = encodeURIComponent(
      `Hello BeautyCall!\n\nI'd like to book a session:\n\nAddress: ${address || "[To be confirmed]"}\nCategory: ${["Individual & Couples", "Small Groups", "Events & Celebrations", "Corporate Wellness"][activeCategory]}\nService: ${svc}\nDuration: ${dur}\nAdd-ons: ${addonList}\nDate: ${selectedDate} May 2026 at ${TIMES[selectedTime]}\n\nThank you!`
    );
    window.open(`https://wa.me/27624771887?text=${msg}`, "_blank");
  };

  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDay(calYear, calMonth);
  const monthName = new Date(calYear, calMonth).toLocaleString("default", { month: "long" });

  const categoryServices = activeCategory === 0 ? services.individual : activeCategory === 1 ? services.individual.filter((service) => service !== "Couples Massage") : activeCategory === 2 ? services.events : services.corporate;

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: "#0a1128", color: "#f5ebe8", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; scroll-padding-top: 88px; }
        body { background: #0a1128; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .service-track { scroll-behavior: auto !important; }
        }
        .service-track { display:flex; gap:14px; overflow-x:auto; scroll-snap-type:x mandatory; scroll-behavior:smooth; padding:8px 2px 18px; scrollbar-width:thin; scrollbar-color:rgba(212,165,162,.65) rgba(255,255,255,.06); }
        .service-track::-webkit-scrollbar { height:5px; }
        .service-track::-webkit-scrollbar-track { background:rgba(255,255,255,.06); border-radius:5px; }
        .service-track::-webkit-scrollbar-thumb { background:rgba(212,165,162,.65); border-radius:5px; }
        .service-slide { flex:0 0 clamp(210px, 24%, 270px); height:138px; min-height:138px; scroll-snap-align:start; border:1px solid rgba(255,255,255,.1); border-radius:18px; padding:22px; background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.018)); display:flex; flex-direction:column; justify-content:space-between; transition:border-color .25s,background .25s,transform .25s; }
        .service-slide:focus-visible { outline:2px solid #d4a5a2; outline-offset:3px; }
        @keyframes serviceDetailIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        .service-slide:hover { border-color:rgba(212,165,162,.55); background:linear-gradient(145deg,rgba(212,165,162,.10),rgba(255,255,255,.025)); transform:translateY(-2px); }
        .service-arrow { width:40px; height:40px; border:1px solid rgba(245,235,232,.18); border-radius:50%; background:rgba(255,255,255,.035); color:#f5ebe8; font-size:23px; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; transition:all .2s; }
        .service-arrow:hover { border-color:#d4a5a2; color:#d4a5a2; background:rgba(212,165,162,.08); }
        .service-arrow:focus-visible,.service-tab:focus-visible { outline:2px solid #d4a5a2; outline-offset:3px; }
        @media (max-width: 768px) { .service-slide { flex-basis:78%; } .service-arrow { width:36px;height:36px; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a1128; }
        ::-webkit-scrollbar-thumb { background: #d4a5a2; border-radius: 2px; }
        .sans { font-family: 'DM Sans', sans-serif; }
        .btn-primary {
          background: #d4a5a2;
          color: #0a1128;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-size: 11px;
          transition: all 0.3s ease;
        }
        .btn-primary:hover { background: #e8c4c2; transform: translateY(-2px); box-shadow: 0 12px 40px rgba(212,165,162,0.3); }
        .btn-ghost {
          background: transparent;
          color: #f5ebe8;
          border: 1px solid rgba(245,235,232,0.2);
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }
        .btn-ghost:hover { border-color: rgba(245,235,232,0.5); background: rgba(245,235,232,0.05); }
        .card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(20px);
        }
        .card-hover { transition: all 0.4s ease; cursor: pointer; }
        .card-hover:hover { background: rgba(255,255,255,0.07); border-color: rgba(212,165,162,0.3); transform: translateY(-4px); }
        .selected-card { border-color: #d4a5a2 !important; background: rgba(212,165,162,0.1) !important; }
        .tag { font-family: 'DM Sans', sans-serif; font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase; color: #d4a5a2; }
        .divider { border: none; border-top: 1px solid rgba(255,255,255,0.08); }
        input { background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); color: #f5ebe8; font-family: 'DM Sans', sans-serif; outline: none; transition: border-color 0.3s; }
        input:focus { border-color: #d4a5a2; }
        input::placeholder { color: rgba(245,235,232,0.35); }
        .noise { position: fixed; inset: 0; pointer-events: none; opacity: 0.03; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); background-repeat: repeat; z-index: 9999; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .hero-section { min-height: auto !important; padding: 112px 24px 56px !important; }
          .hero-grid {
            width: 100% !important;
            max-width: 560px !important;
            margin-inline: auto !important;
            grid-template-columns: minmax(0, 1fr) !important;
            justify-items: center !important;
            gap: 40px !important;
          }
          .hero-copy { width: 100%; text-align: center; }
          .hero-copy p { margin-left: auto !important; margin-right: auto !important; }
          .hero-actions { justify-content: center; }
          .hero-stats { justify-content: center; flex-wrap: wrap; gap: 24px !important; }
          .hero-image-container { width: 100%; max-width: 520px; margin: 0 auto; justify-self: center; }
          .hero-image-container img { object-position: center center; }
          .booking-grid { grid-template-columns: 1fr !important; }
          .cat-grid { grid-template-columns: 1fr !important; }
          .svc-grid { grid-template-columns: 1fr 1fr !important; }
          .cal-time-grid { grid-template-columns: 1fr !important; }
        }
        .no-number-spinner { text-align: center; -moz-appearance: textfield; appearance: textfield; }
        .no-number-spinner::-webkit-inner-spin-button, .no-number-spinner::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
      `}</style>

      {/* Noise overlay */}
      <div className="noise" />

      {/* Background glows */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 600, height: 600, background: "radial-gradient(circle, rgba(193,143,140,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "-10%", width: 500, height: 500, background: "radial-gradient(circle, rgba(237,194,192,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />

      </div>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, width: "100%", zIndex: 100,
        padding: "0 48px",
        height: 72,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        background: scrolled ? "rgba(10,17,40,0.85)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.5s ease",
      }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 300, letterSpacing: "0.4em" }}>BeautyCall</div>
          <div className="tag" style={{ fontSize: 9, marginTop: 2 }}>Mobile Massage Therapy</div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a href="#services" className="sans hide-mobile" style={{ color: "rgba(245,235,232,0.5)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none", transition: "color 0.3s" }}
            onMouseEnter={e => e.target.style.color = "#f5ebe8"} onMouseLeave={e => e.target.style.color = "rgba(245,235,232,0.5)"}>
            Services
          </a>
          <button className="btn-primary" style={{ padding: "10px 24px", borderRadius: 100 }}
            onClick={() => document.getElementById("booking").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })}>
            Reserve
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-section" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 48px 80px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="hero-grid">
          <div className="hero-copy">
            <FadeSection delay={0}>
              <div className="tag" style={{ marginBottom: 28 }}>Luxury Wellness · Cape Town</div>
              <h1 style={{ fontSize: "clamp(56px, 7vw, 96px)", fontWeight: 300, lineHeight: 0.9, letterSpacing: "-0.01em", marginBottom: 32 }}>
                Recovery.<br />
                <span style={{ fontStyle: "italic", color: "#d4a5a2" }}>Ritual.</span><br />
                Renewal.
              </h1>
            </FadeSection>
            <FadeSection delay={0.15}>
              <p className="sans" style={{ fontSize: 15, color: "rgba(245,235,232,0.6)", lineHeight: 1.8, maxWidth: 420, marginBottom: 40 }}>
                BeautyCall transforms your home, hotel, or workspace into a private sanctuary. Premium mobile massage therapy — delivered to you throughout Cape Town.
              </p>
              <div className="hero-actions" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn-primary" style={{ padding: "14px 32px", borderRadius: 100 }}
                  onClick={() => document.getElementById("booking").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })}>
                  Book Your Experience
                </button>
                <button className="btn-ghost" style={{ padding: "14px 32px", borderRadius: 100 }}
                  onClick={() => document.getElementById("services").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })}>
                  Explore Services
                </button>
              </div>
            </FadeSection>
            <FadeSection delay={0.3}>
              <div className="hero-stats" style={{ marginTop: 56, display: "flex", gap: 48 }}>
                {[["14+", "Treatments"], ["4", "Categories"], ["Cape Town", "Coverage"]].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: 28, fontWeight: 300, letterSpacing: "-0.02em" }}>{n}</div>
                    <div className="tag" style={{ marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </FadeSection>
          </div>

          <FadeSection delay={0.1}>
            <div className="hero-image-container" style={{ position: "relative" }}>
              <div style={{ position: "absolute", inset: -24, background: "radial-gradient(ellipse, rgba(212,165,162,0.2) 0%, transparent 70%)", borderRadius: "50%" }} />
              <div style={{ borderRadius: 40, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", position: "relative" }}>
                <img
                  src="https://i.imgur.com/lFU45yJ.jpeg"
                  alt="Luxury massage"
                  style={{ width: "100%", height: 640, objectFit: "cover", display: "block", transition: "transform 0.8s ease" }}
                  onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
                  onMouseLeave={e => e.target.style.transform = "scale(1)"}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,17,40,0.7) 0%, transparent 60%)" }} />
                <div style={{ position: "absolute", bottom: 28, left: 28, right: 28, borderRadius: 24, padding: "20px 24px", backdropFilter: "blur(20px)", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div className="tag" style={{ marginBottom: 6 }}>Signature Experience</div>
                      <div style={{ fontSize: 18, fontWeight: 300 }}>Royalty Massage — 4 hands</div>
                    </div>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#d4a5a2", color: "#0a1128", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✦</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* BOOKING CONFIGURATOR — integrated from the standalone booking app */}
      <section id="booking" style={{ padding: "48px 0 80px", position: "relative", zIndex: 1, scrollMarginTop: 88 }}>
        <KaniBookingConfigurator />
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "80px 48px 100px", scrollMarginTop: 88 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="tag" style={{ marginBottom: 16 }}>Curated Experiences</div>
              <h2 style={{ fontSize: "clamp(36px, 4.5vw, 60px)", fontWeight: 300, marginBottom: 20 }}>Luxury Massage Services</h2>
              <p className="sans" style={{ color: "rgba(245,235,232,0.55)", maxWidth: 520, margin: "0 auto", lineHeight: 1.8, fontSize: 15 }}>
                Every session is designed around restoration, comfort, and elevated care — delivered directly to you in Cape Town.
              </p>
            </div>
          </FadeSection>

          {/* Category Tabs */}
          <FadeSection delay={0.1}>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 48, flexWrap: "wrap" }}>
              {["Individual & Couples", "Small Groups", "Events & Celebrations", "Corporate Wellness"].map((cat, i) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(i); setExpandedService(null); }}
                  className="sans"
                  style={{
                    padding: "10px 24px", borderRadius: 100, fontSize: 12, letterSpacing: "0.1em",
                    textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s",
                    background: activeCategory === i ? "#d4a5a2" : "rgba(255,255,255,0.05)",
                    color: activeCategory === i ? "#0a1128" : "rgba(245,235,232,0.6)",
                    border: activeCategory === i ? "1px solid #d4a5a2" : "1px solid rgba(255,255,255,0.1)",
                    fontWeight: 500,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeSection>

          {/* Service carousel */}
          <FadeSection delay={0.2}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 12 }}>
              <div className="sans" style={{ color: "rgba(245,235,232,.48)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase" }}>
                {categoryServices.length} curated options
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button type="button" className="service-arrow" aria-label="Scroll services left" onClick={() => serviceTrackRef.current?.scrollBy({ left: -300, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>‹</button>
                <button type="button" className="service-arrow" aria-label="Scroll services right" onClick={() => serviceTrackRef.current?.scrollBy({ left: 300, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>›</button>
              </div>
            </div>
            <div ref={serviceTrackRef} className="service-track" tabIndex={0} aria-label="Browse massage services">
              {categoryServices.map((svc, i) => {
                const isSelected = expandedService === svc;
                return (
                  <article
                    key={svc}
                    className="service-slide"
                    role="button"
                    tabIndex={0}
                    aria-expanded={isSelected}
                    onClick={() => serviceDescriptions[svc] && setExpandedService(isSelected ? null : svc)}
                    onKeyDown={(event) => {
                      if (serviceDescriptions[svc] && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        setExpandedService(isSelected ? null : svc);
                      }
                    }}
                    style={{
                      cursor: serviceDescriptions[svc] ? "pointer" : "default",
                      borderColor: isSelected ? "rgba(212,165,162,.75)" : undefined,
                      background: isSelected ? "linear-gradient(145deg,rgba(212,165,162,.12),rgba(255,255,255,.025))" : undefined
                    }}
                  >
                    <div className="tag" style={{ fontSize: 9, letterSpacing: ".18em" }}>Experience {String(i + 1).padStart(2, "0")}</div>
                    <div style={{ fontSize: 21, fontWeight: 300, lineHeight: 1.25, marginTop: 22 }}>{svc}</div>
                    <div style={{ color: "#d4a5a2", fontSize: 18, alignSelf: "flex-end", marginTop: 16 }} aria-hidden="true">{isSelected ? "−" : "↗"}</div>
                  </article>
                );
              })}
            </div>
            {expandedService && serviceDescriptions[expandedService] && (
              <div
                style={{
                  marginTop: 24,
                  padding: "clamp(24px, 4vw, 44px)",
                  border: "1px solid rgba(212,165,162,.28)",
                  borderRadius: 24,
                  background: "linear-gradient(135deg,rgba(212,165,162,.09),rgba(255,255,255,.025))",
                  animation: "serviceDetailIn .3s ease both"
                }}
              >
                <div className="tag" style={{ marginBottom: 12 }}>The Experience</div>
                <h3 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 16 }}>
                  {expandedService}
                </h3>
                <p className="sans" style={{ color: "rgba(245,235,232,.7)", fontSize: 14, lineHeight: 1.85, maxWidth: 820 }}>
                  {serviceDescriptions[expandedService]}
                </p>
              </div>
            )}
          </FadeSection>

          {/* Durations + Addons */}
          <FadeSection delay={0.3}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }} className="cat-grid">
              <div className="card" style={{ borderRadius: 24, padding: 28 }}>
                <div className="tag" style={{ marginBottom: 16 }}>Session Durations</div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {["30 min", "45 min", "60 min", "90 min", "120 min"].map((d, i) => (
                    <span key={d} className="sans" style={{
                      padding: "8px 18px", borderRadius: 100, fontSize: 12,
                      background: d === "90 min" ? "#d4a5a2" : "rgba(255,255,255,0.07)",
                      color: d === "90 min" ? "#0a1128" : "rgba(245,235,232,0.7)",
                      border: d === "90 min" ? "none" : "1px solid rgba(255,255,255,0.1)",
                    }}>
                      {d}{d === "90 min" ? " ★" : ""}
                    </span>
                  ))}
                </div>
              </div>
              <div className="card" style={{ borderRadius: 24, padding: 28 }}>
                <div className="tag" style={{ marginBottom: 16 }}>Enhancement Add-ons</div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {addons.map((a) => (
                    <span key={a} className="sans" style={{ padding: "8px 18px", borderRadius: 100, fontSize: 12, background: "rgba(255,255,255,0.07)", color: "rgba(245,235,232,0.7)", border: "1px solid rgba(255,255,255,0.1)" }}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>



      {/* FOOTER */}
      <footer style={{ padding: "60px 48px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 300, letterSpacing: "0.4em", marginBottom: 8 }}>BeautyCall</div>
            <p className="sans" style={{ color: "rgba(245,235,232,0.45)", fontSize: 13, maxWidth: 360, lineHeight: 1.7 }}>
              Luxury mobile massage therapy for recovery, calm, and elevated wellness — throughout Cape Town.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>
            <button className="btn-primary" style={{ padding: "12px 28px", borderRadius: 100 }}
              onClick={() => document.getElementById("booking").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })}>
              Book Your Experience
            </button>
            <div className="sans" style={{ color: "rgba(245,235,232,0.4)", fontSize: 12 }}>WhatsApp: +27 62 477 1887</div>
          </div>
        </div>
      </footer>
    </div>
  );
}