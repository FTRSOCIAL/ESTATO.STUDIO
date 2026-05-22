import React, { useState, useEffect, useRef } from "react";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', sans-serif; background: #0E0E14; color: #F0EDE8; overflow-x: hidden; }
    a { text-decoration: none; color: inherit; }
    button { cursor: pointer; font-family: 'DM Sans', sans-serif; }
    input, textarea { font-family: 'DM Sans', sans-serif; }
    .serif { font-family: 'Cormorant Garamond', Georgia, serif; }

    .progress-bar {
      position: fixed; top: 0; left: 0; height: 2px;
      background: linear-gradient(90deg, #C9A96E, #E8C98A);
      z-index: 9999; transition: width 0.1s linear;
    }

    /* NAVBAR */
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 500;
      padding: 0 24px; height: 64px;
      display: flex; align-items: center; justify-content: space-between;
      transition: all 0.3s;
    }
    .navbar.scrolled {
      background: rgba(14,14,20,0.97);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(201,169,110,0.08);
    }
    .logo { cursor: pointer; }
    .logo-main { font-family: 'Cormorant Garamond', serif; font-size: 20px; font-weight: 700; color: #F0EDE8; letter-spacing: 0.05em; }
    .logo-sub { font-size: 9px; letter-spacing: 0.35em; color: #C9A96E; font-weight: 500; margin-top: -2px; }

    .desktop-nav { display: flex; gap: 32px; align-items: center; }
    .nav-link { color: rgba(240,237,232,0.6); font-size: 13px; font-weight: 400; background: none; border: none; cursor: pointer; transition: color 0.2s; padding: 4px 0; }
    .nav-link:hover { color: #C9A96E; }

    .hamburger { background: none; border: none; cursor: pointer; padding: 8px; display: none; color: #F0EDE8; }

    /* MOBILE MENU */
    .mobile-menu {
      position: fixed; inset: 0; background: #0E0E14; z-index: 400;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28px;
      padding: 40px 24px;
    }
    .mobile-nav-link {
      font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 600;
      color: #F0EDE8; background: none; border: none; cursor: pointer; transition: color 0.2s;
    }
    .mobile-nav-link:hover { color: #C9A96E; }
    .mobile-close {
      position: absolute; top: 20px; right: 24px;
      background: none; border: none; cursor: pointer; color: #F0EDE8; padding: 8px;
    }

    /* BUTTONS */
    .btn-gold {
      background: #C9A96E; color: #0E0E14; font-weight: 600; font-size: 14px;
      padding: 13px 28px; border-radius: 8px; border: none; cursor: pointer;
      transition: all 0.2s; letter-spacing: 0.01em; display: inline-block;
    }
    .btn-gold:hover { background: #E8C98A; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(201,169,110,0.3); }
    .btn-outline {
      background: transparent; color: #F0EDE8; font-weight: 500; font-size: 14px;
      padding: 13px 28px; border-radius: 8px; border: 1px solid rgba(240,237,232,0.25); cursor: pointer; transition: all 0.2s;
    }
    .btn-outline:hover { border-color: #C9A96E; color: #C9A96E; }

    .badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(201,169,110,0.08); border: 1px solid rgba(201,169,110,0.2);
      border-radius: 100px; padding: 6px 16px; font-size: 11px; font-weight: 500;
      color: #C9A96E; letter-spacing: 0.1em; text-transform: uppercase;
    }

    .card {
      background: #16161F; border: 1px solid rgba(201,169,110,0.12);
      border-radius: 16px; padding: 28px; transition: all 0.3s;
    }
    .card:hover { border-color: rgba(201,169,110,0.3); box-shadow: 0 12px 40px rgba(0,0,0,0.3); }

    .tag {
      display: inline-block; background: rgba(201,169,110,0.1);
      border: 1px solid rgba(201,169,110,0.2); border-radius: 100px;
      padding: 4px 12px; font-size: 11px; color: #C9A96E;
    }

    .check-item { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
    .check-circle { width: 18px; height: 18px; border-radius: 50%; background: rgba(201,169,110,0.15); display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }

    .faq-item { border-bottom: 1px solid rgba(201,169,110,0.1); padding: 18px 0; cursor: pointer; }
    .faq-q { font-size: 14px; font-weight: 500; color: #F0EDE8; display: flex; justify-content: space-between; align-items: center; gap: 16px; line-height: 1.5; }
    .faq-a { font-size: 13px; color: rgba(240,237,232,0.5); line-height: 1.75; overflow: hidden; transition: max-height 0.4s ease, opacity 0.3s ease, margin-top 0.3s ease; }

    .floating-email {
      position: fixed; bottom: 20px; left: 20px; z-index: 90;
      background: #16161F; border: 1px solid rgba(201,169,110,0.2);
      border-radius: 100px; padding: 10px 16px;
      display: flex; align-items: center; gap: 8px;
      font-size: 12px; color: #F0EDE8; cursor: pointer;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4); transition: all 0.3s;
    }
    .floating-email:hover { border-color: #C9A96E; }

    .scroll-top {
      position: fixed; bottom: 20px; right: 20px; z-index: 90;
      width: 42px; height: 42px; background: #C9A96E; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; border: none; box-shadow: 0 4px 16px rgba(201,169,110,0.3); transition: all 0.2s;
    }
    .scroll-top:hover { background: #E8C98A; transform: translateY(-2px); }

    .pricing-featured {
      border: 2px solid #C9A96E !important; background: #1A1A28 !important; position: relative;
    }
    .pricing-featured::before {
      content: 'MOST POPULAR'; position: absolute; top: -13px; left: 50%; transform: translateX(-50%);
      background: #C9A96E; color: #0E0E14; font-size: 10px; font-weight: 700;
      padding: 3px 12px; border-radius: 100px; letter-spacing: 0.1em; white-space: nowrap;
    }

    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
    .pulse { animation: pulse 2s infinite; }

    /* ── RESPONSIVE ── */
    @media (min-width: 769px) {
      .hamburger { display: none !important; }
      .desktop-nav { display: flex !important; }
      .desktop-cta { display: inline-block !important; }
      .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
      .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; }
      .hero-title { font-size: 66px; }
      .hero-sub { font-size: 19px; }
      .section-title { font-size: 48px; }
      .stat-num { font-size: 52px; }
      .section-pad { padding: 100px 24px; }
      .btn-row { flex-direction: row; }
    }

    @media (max-width: 768px) {
      .hamburger { display: flex !important; align-items: center; justify-content: center; }
      .desktop-nav { display: none !important; }
      .desktop-cta { display: none !important; }
      .grid-2 { display: grid; grid-template-columns: 1fr; gap: 16px; }
      .grid-3 { display: grid; grid-template-columns: 1fr; gap: 16px; }
      .hero-title { font-size: 36px; line-height: 1.15 !important; }
      .hero-sub { font-size: 15px; }
      .section-title { font-size: 32px; }
      .stat-num { font-size: 38px; }
      .section-pad { padding: 64px 20px; }
      .btn-row { flex-direction: column; align-items: stretch; }
      .btn-row button, .btn-row .btn-gold, .btn-row .btn-outline { width: 100%; text-align: center; }
      .stats-row { gap: 24px !important; }
      .hero-pad { padding: 100px 20px 60px !important; }
      .contact-pad { padding: 40px 24px !important; }
      .process-max { max-width: 100% !important; padding: 0 4px; }
      .faq-max { max-width: 100% !important; }
      .portfolio-offer { padding: 28px 20px !important; }
      .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
      .footer-bottom { flex-direction: column !important; gap: 8px !important; text-align: center; }
      .pricing-featured::before { font-size: 9px; }
    }

    @media (max-width: 480px) {
      .hero-title { font-size: 30px; }
      .section-title { font-size: 28px; }
      .stat-num { font-size: 32px; }
      .card { padding: 20px; }
    }
  `}</style>
);

function useScrollY() {
  const [y, setY] = React.useState(0);
  React.useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeUp({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      ...style
    }}>
      {children}
    </div>
  );
}

const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);
const ChevDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);
const ChevUp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 15l-6-6-6 6" />
  </svg>
);
const ArrowUpIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E0E14" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);
const MailSVG = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <path d="M22 6l-10 7L2 6" />
  </svg>
);
const MenuSVG = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const CloseSVG = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

function ScrollProgress() {
  const scrollY = useScrollY();
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const t = document.documentElement.scrollHeight - window.innerHeight;
    setPct(t > 0 ? (scrollY / t) * 100 : 0);
  }, [scrollY]);
  return <div className="progress-bar" style={{ width: `${pct}%` }} />;
}

function Navbar() {
  const scrollY = useScrollY();
  const [open, setOpen] = useState(false);

  const go = (id) => { setOpen(false); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50); };
  const links = [["Services", "services"], ["Process", "process"], ["Work", "work"], ["Pricing", "pricing"], ["Contact", "contact"]];

  return (
    <>
      <nav className={`navbar ${scrollY > 50 ? "scrolled" : ""}`}>
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="logo-main">ESTATO</div>
          <div className="logo-sub">STUDIO</div>
        </div>

        <div className="desktop-nav">
          {links.map(([l, id]) => <button key={id} className="nav-link" onClick={() => go(id)}>{l}</button>)}
        </div>

        <button className="btn-gold desktop-cta" style={{ padding: "10px 20px", fontSize: 13 }} onClick={() => go("contact")}>
          Book Free Audit →
        </button>

        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <CloseSVG /> : <MenuSVG />}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu">
          <button className="mobile-close" onClick={() => setOpen(false)}><CloseSVG /></button>
          {links.map(([l, id]) => (
            <button key={id} className="mobile-nav-link" onClick={() => go(id)}>{l}</button>
          ))}
          <button className="btn-gold" style={{ width: "80%", padding: "14px", fontSize: 15, marginTop: 8 }} onClick={() => go("contact")}>
            Book Free Audit →
          </button>
        </div>
      )}
    </>
  );
}

function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="hero-pad" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "110px 24px 72px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-10%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,110,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,169,110,0.025) 1px, transparent 1px),linear-gradient(90deg, rgba(201,169,110,0.025) 1px, transparent 1px)", backgroundSize: "72px 72px", pointerEvents: "none" }} />

      <div style={{ maxWidth: 820, margin: "0 auto", position: "relative", zIndex: 2, width: "100%" }}>
        <FadeUp>
          <div className="badge" style={{ marginBottom: 28 }}>
            <span className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
            Now accepting clients in Brisbane & Australia
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="serif hero-title" style={{ fontWeight: 700, lineHeight: 1.1, color: "#F0EDE8", marginBottom: 20 }}>
            We Build Websites That Turn{" "}
            <em style={{ color: "#C9A96E" }}>Real Estate Visitors</em>{" "}
            Into Qualified Leads.
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="hero-sub" style={{ color: "rgba(240,237,232,0.6)", fontWeight: 300, lineHeight: 1.75, maxWidth: 580, margin: "0 auto 36px" }}>
            Most real estate agency websites look beautiful but convert terribly. We fix that — combining prestige design with proven lead generation strategy, built exclusively for real estate.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="stats-row" style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap", marginBottom: 40, padding: "28px 0", borderTop: "1px solid rgba(201,169,110,0.1)", borderBottom: "1px solid rgba(201,169,110,0.1)" }}>
            {[["8–12×", "Average ROI"], ["48hrs", "First design concept"], ["100%", "Real estate focused"]].map(([n, l]) => (
              <div key={n} style={{ textAlign: "center" }}>
                <div className="serif stat-num" style={{ fontWeight: 700, color: "#C9A96E", lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 11, color: "rgba(240,237,232,0.45)", marginTop: 5 }}>{l}</div>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.4}>
          <div className="btn-row" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-gold" onClick={() => go("contact")}>Get Your Free Website Audit →</button>
            <button className="btn-outline" onClick={() => go("process")}>See how we work ↓</button>
          </div>
          <p style={{ fontSize: 11, color: "rgba(240,237,232,0.18)", marginTop: 18 }}>
            No lock-in contracts · Results-first · Brisbane based, Australia wide
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

function Problem() {
  const cards = [
    { emoji: "⚠️", color: "#f87171", title: "No Clear Call to Action", body: "Visitors land on your homepage with no idea what to do next. No lead magnet above the fold. They leave within 8 seconds — forever." },
    { emoji: "📱", color: "#fb923c", title: "Broken on Mobile", body: "Over 70% of property searches happen on mobile. If your site loads slowly or looks wrong on a phone, you're invisible to most potential clients." },
    { emoji: "📉", color: "#f87171", title: "Invisible on Google", body: "Without suburb-specific pages and proper SEO, your competitors outrank you for every Brisbane property search that matters." },
  ];
  return (
    <section className="section-pad" style={{ background: "#16161F" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 18 }}>The Real Problem</div>
            <h2 className="serif section-title" style={{ color: "#F0EDE8", lineHeight: 1.2 }}>
              Your Website Is Losing You{" "}
              <em style={{ color: "#C9A96E" }}>Leads Every Single Day.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 14, maxWidth: 500, margin: "14px auto 0", lineHeight: 1.7, fontSize: 14 }}>
              Most real estate agency websites were built to look impressive — not to convert.
            </p>
          </div>
        </FadeUp>
        <div className="grid-3">
          {cards.map((c, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="card" style={{ height: "100%" }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{c.emoji}</div>
                <h3 className="serif" style={{ fontSize: 20, color: "#F0EDE8", marginBottom: 10 }}>{c.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(240,237,232,0.5)", lineHeight: 1.7 }}>{c.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={0.3}>
          <div style={{ textAlign: "center", marginTop: 56 }}>
            <p className="serif" style={{ fontSize: "clamp(18px,3vw,24px)", fontStyle: "italic", color: "#F0EDE8", maxWidth: 640, margin: "0 auto" }}>
              "We built Estato Studio to solve exactly these problems — for real estate agencies, and nobody else."
            </p>
            <div style={{ width: 36, height: 2, background: "#C9A96E", margin: "16px auto 0" }} />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function Services() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const services = [
    {
      emoji: "🖥️", title: "Website Design & Development",
      body: "We design and build high-converting websites that look premium, load fast, and turn visitors into enquiries. Mobile-first, fully custom, and optimised for lead capture from day one.",
      includes: ["Custom design — no templates, no Squarespace", "Lead capture forms + Calendly integration", "Property listing integration ready", "WhatsApp & phone click tracking", "90+ Google PageSpeed score guaranteed", "30-day post-launch support included"],
      result: "Average result: 3–5× more monthly enquiries"
    },
    {
      emoji: "🔍", title: "SEO Optimisation",
      body: "We make sure your agency appears on Google when Brisbane property buyers and sellers search for your services. Suburb pages, technical SEO, and content strategy that compounds over time.",
      includes: ["Full technical SEO audit", "Suburb-specific landing pages (Brisbane, Gold Coast, Byron Bay)", "Google Business Profile optimisation", "Core Web Vitals optimisation", "Monthly ranking reports", "Schema markup for real estate"],
      result: "Average result: Page 1 Google within 90 days"
    }
  ];
  return (
    <section id="services" className="section-pad" style={{ background: "#0E0E14" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 18 }}>What We Do</div>
            <h2 className="serif section-title" style={{ color: "#F0EDE8", lineHeight: 1.2 }}>
              Two Services. One Goal.{" "}
              <em style={{ color: "#C9A96E" }}>More Qualified Leads.</em>
            </h2>
          </div>
        </FadeUp>
        <div className="grid-2">
          {services.map((s, i) => (
            <FadeUp key={i} delay={i * 0.12}>
              <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 34, marginBottom: 18 }}>{s.emoji}</div>
                <h3 className="serif" style={{ fontSize: 22, color: "#F0EDE8", marginBottom: 12 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(240,237,232,0.5)", lineHeight: 1.75, marginBottom: 20 }}>{s.body}</p>
                <div style={{ flex: 1 }}>
                  {s.includes.map((item, j) => (
                    <div key={j} className="check-item">
                      <div className="check-circle"><CheckIcon /></div>
                      <span style={{ fontSize: 13, color: "rgba(240,237,232,0.7)" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 20, background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 100, padding: "8px 16px" }}>
                  <span style={{ fontSize: 12, color: "#C9A96E" }}>{s.result}</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { num: "01", title: "Free Website Audit", body: "We analyse your current website and show you exactly what's costing you leads. No charge, no obligation.", tag: "Day 0 — Free" },
    { num: "02", title: "Strategy Call", body: "A focused 30-minute call where we map your goals, target suburbs, and ideal client profile.", tag: "Day 1" },
    { num: "03", title: "Design Concept", body: "Within 48 hours you receive your homepage design concept — real design, not a wireframe.", tag: "Day 2–3" },
    { num: "04", title: "Build & Review", body: "We build the full website and send you a live preview link. Two rounds of revisions included.", tag: "Day 4–12" },
    { num: "05", title: "Launch & Handover", body: "We launch, connect your domain, set up analytics, and hand you a simple update guide.", tag: "Day 14" },
  ];
  return (
    <section id="process" className="section-pad" style={{ background: "#16161F" }}>
      <div className="process-max" style={{ maxWidth: 680, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 18 }}>How We Work</div>
            <h2 className="serif section-title" style={{ color: "#F0EDE8", lineHeight: 1.2 }}>
              From First Call to Live Website{" "}
              <em style={{ color: "#C9A96E" }}>in 14 Days.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 14, lineHeight: 1.7, fontSize: 14 }}>
              A clear, fast process with no surprises — designed for busy real estate professionals.
            </p>
          </div>
        </FadeUp>
        {steps.map((step, i) => (
          <FadeUp key={i} delay={i * 0.08}>
            <div style={{ display: "flex", gap: 20, marginBottom: 32 }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: i === 0 ? "#C9A96E" : "#1E1E2A", border: "1px solid rgba(201,169,110,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span className="serif" style={{ fontSize: 13, fontWeight: 700, color: i === 0 ? "#0E0E14" : "#C9A96E" }}>{step.num}</span>
                </div>
                {i < steps.length - 1 && <div style={{ width: 1, flex: 1, minHeight: 32, background: "linear-gradient(180deg,rgba(201,169,110,0.25) 0%,transparent 100%)", marginTop: 6 }} />}
              </div>
              <div style={{ paddingTop: 6, paddingBottom: 12, flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: "#F0EDE8" }}>{step.title}</h3>
                  <span className="tag" style={{ fontSize: 10 }}>{step.tag}</span>
                </div>
                <p style={{ fontSize: 13, color: "rgba(240,237,232,0.5)", lineHeight: 1.7 }}>{step.body}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function Portfolio() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const projects = [
    { gradient: "linear-gradient(135deg,#0A1A3B,#1a2d5a)", badge: "Concept Redesign", title: "Prestige Agency Redesign — Brisbane", tags: ["Web Design", "Lead Optimisation", "Brisbane"], result: "Identified 9 conversion failures. Designed solution to 3–5× enquiry rate." },
    { gradient: "linear-gradient(135deg,#1a1a2e,#2d2d4e)", badge: "UI Concept", title: "Luxury Property Group — Gold Coast", tags: ["Web Design", "SEO Structure", "Gold Coast"], result: "Suburb landing page system targeting 12 Gold Coast search terms." },
  ];
  return (
    <section id="work" className="section-pad" style={{ background: "#0E0E14" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 18 }}>Our Work</div>
            <h2 className="serif section-title" style={{ color: "#F0EDE8", lineHeight: 1.2 }}>
              Built for Real Estate.{" "}
              <em style={{ color: "#C9A96E" }}>Designed to Convert.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 14, maxWidth: 480, margin: "14px auto 0", lineHeight: 1.7, fontSize: 14 }}>
              We're a new studio — which means you get senior-level work at launch pricing, and our complete focus on your project.
            </p>
          </div>
        </FadeUp>
        <div className="grid-2" style={{ marginBottom: 32 }}>
          {projects.map((p, i) => (
            <FadeUp key={i} delay={i * 0.12}>
              <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ height: 180, background: p.gradient, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <div style={{ position: "absolute", top: 10, left: 10 }}>
                    <span style={{ background: "#C9A96E", color: "#0E0E14", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 100 }}>{p.badge}</span>
                  </div>
                  <span className="serif" style={{ fontSize: 13, color: "rgba(255,255,255,0.25)", fontStyle: "italic" }}>estato.studio</span>
                </div>
                <div style={{ padding: 20 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 600, color: "#F0EDE8", marginBottom: 10 }}>{p.title}</h3>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                    {p.tags.map(t => <span key={t} className="tag" style={{ fontSize: 10 }}>{t}</span>)}
                  </div>
                  <p style={{ fontSize: 12, color: "#C9A96E", opacity: 0.8, lineHeight: 1.6 }}>{p.result}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={0.2}>
          <div className="portfolio-offer" style={{ background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 18, padding: "36px 28px", textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
            <h3 className="serif" style={{ fontSize: 24, color: "#F0EDE8", marginBottom: 10 }}>Want to be our first paid client?</h3>
            <p style={{ color: "rgba(240,237,232,0.5)", fontSize: 13, lineHeight: 1.7, marginBottom: 22 }}>
              First 3 clients get a heavily discounted launch rate in exchange for a testimonial and case study.
            </p>
            <button className="btn-gold" onClick={() => go("contact")}>Claim a Launch Spot →</button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function Pricing() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const plans = [
    { name: "STARTER", price: "AUD $1,500", period: "one-time", featured: false, desc: "A clean, fast, mobile-optimised website for agencies just getting started online.", includes: ["5-page custom website", "Lead capture contact form", "Calendly booking integration", "Google Analytics setup", "Mobile optimised", "30-day support"], cta: "Get Started →" },
    { name: "GROWTH", price: "AUD $2,800", period: "one-time", featured: true, desc: "The complete solution — a high-converting website built to dominate your local market.", includes: ["Everything in Starter", "Up to 10 pages + suburb landing pages", "Exit-intent lead capture popup", "WhatsApp floating button", "HubSpot CRM integration", "60-day support + competitor audit"], cta: "Book a Strategy Call →" },
    { name: "SEO ADD-ON", price: "AUD $800", period: "/month", featured: false, desc: "Ongoing SEO to rank on Google when Brisbane buyers and sellers search for your services.", includes: ["Monthly suburb page creation", "Google Business optimisation", "Technical SEO monitoring", "Competitor ranking analysis", "Monthly report & call", "Cancel anytime — no lock-in"], cta: "Add SEO →" },
  ];
  return (
    <section id="pricing" className="section-pad" style={{ background: "#16161F" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 18 }}>Investment</div>
            <h2 className="serif section-title" style={{ color: "#F0EDE8", lineHeight: 1.2 }}>
              Transparent Pricing.{" "}
              <em style={{ color: "#C9A96E" }}>No Surprises.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 14, lineHeight: 1.7, fontSize: 14 }}>
              We show our pricing upfront — because real estate professionals deserve a partner, not a sales pitch.
            </p>
          </div>
        </FadeUp>
        <div className="grid-3">
          {plans.map((plan, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className={`card ${plan.featured ? "pricing-featured" : ""}`} style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <span className="tag" style={{ marginBottom: 14, alignSelf: "flex-start" }}>{plan.name}</span>
                <div style={{ marginBottom: 4 }}>
                  <span className="serif" style={{ fontSize: 34, fontWeight: 700, color: plan.featured ? "#C9A96E" : "#F0EDE8" }}>{plan.price}</span>
                  <span style={{ fontSize: 12, color: "rgba(240,237,232,0.35)", marginLeft: 4 }}>{plan.period}</span>
                </div>
                <p style={{ fontSize: 13, color: "rgba(240,237,232,0.5)", margin: "12px 0 20px", lineHeight: 1.65 }}>{plan.desc}</p>
                <div style={{ flex: 1, borderTop: "1px solid rgba(201,169,110,0.08)", paddingTop: 16 }}>
                  {plan.includes.map((item, j) => (
                    <div key={j} className="check-item">
                      <div className="check-circle"><CheckIcon /></div>
                      <span style={{ fontSize: 12, color: "rgba(240,237,232,0.65)" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => go("contact")} className={plan.featured ? "btn-gold" : "btn-outline"} style={{ marginTop: 24, width: "100%" }}>
                  {plan.cta}
                </button>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={0.25}>
          <div style={{ background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.18)", borderRadius: 12, padding: "18px 24px", maxWidth: 560, margin: "32px auto 0", textAlign: "center" }}>
            <p style={{ color: "#F0EDE8", fontSize: 14 }}>🚀 <strong>Launch offer</strong> — first 3 clients get 40% off. <span style={{ color: "#C9A96E" }}>2 spots remaining.</span></p>
            <p style={{ color: "rgba(240,237,232,0.35)", fontSize: 12, marginTop: 5 }}>In exchange for a testimonial and case study.</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  const faqs = [
    ["Do you work with agencies outside Brisbane?", "Yes — we work with agencies anywhere in Australia remotely. Brisbane is our home base but we've designed this service to work 100% online. All calls are via Zoom, all files shared digitally."],
    ["How long does a website take to build?", "14 days from strategy call to launch for a standard project. We move fast because a better website means more leads for you every day it's delayed."],
    ["What if I don't have photos or content ready?", "We handle it. We write all website copy as part of every package, and source professional photography that fits your brand. You just review and approve."],
    ["Do I own the website after it's built?", "100%. You own every file, every line of code, and hosting is in your name. No platform lock-in, ever."],
    ["What results can I realistically expect?", "Most agencies see their first enquiry within the first week of launch. Within 3 months, with our SEO add-on, most clients generate 8–15 qualified leads per month from organic search alone."],
    ["Why choose Estato over a larger agency?", "Because we do one thing — real estate websites. We know the Brisbane property market, buyer psychology, suburb search terms, and the conversion triggers specific to real estate. That focus is your advantage."],
  ];
  return (
    <section className="section-pad" style={{ background: "#0E0E14" }}>
      <div className="faq-max" style={{ maxWidth: 700, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="badge" style={{ marginBottom: 18 }}>FAQ</div>
            <h2 className="serif section-title" style={{ color: "#F0EDE8" }}>Questions We Get Asked.</h2>
          </div>
        </FadeUp>
        {faqs.map(([q, a], i) => (
          <FadeUp key={i} delay={i * 0.05}>
            <div className="faq-item" onClick={() => setOpen(open === i ? null : i)}>
              <div className="faq-q">
                <span>{q}</span>
                <span style={{ flexShrink: 0 }}>{open === i ? <ChevUp /> : <ChevDown />}</span>
              </div>
              <div className="faq-a" style={{ maxHeight: open === i ? 200 : 0, opacity: open === i ? 1 : 0, marginTop: open === i ? 12 : 0 }}>{a}</div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", agency: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
  };

  const iStyle = { width: "100%", padding: "13px 15px", borderRadius: 10, border: "1px solid rgba(201,169,110,0.15)", background: "rgba(201,169,110,0.04)", color: "#F0EDE8", fontSize: 14, outline: "none", transition: "border-color 0.2s" };

  return (
    <section id="contact" className="section-pad" style={{ background: "#16161F" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 18 }}>Let's Talk</div>
            <h2 className="serif section-title" style={{ color: "#F0EDE8", lineHeight: 1.15 }}>
              Ready to Turn Your Website Into{" "}
              <em style={{ color: "#C9A96E" }}>Your Best Agent?</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 16, maxWidth: 480, margin: "16px auto 0", lineHeight: 1.7, fontSize: 14 }}>
              Book a free 30-minute call. We'll audit your current website live and show you exactly what's costing you leads. No pitch, no pressure.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="contact-pad" style={{ background: "#1E1E2A", border: "1px solid rgba(201,169,110,0.12)", borderRadius: 20, padding: "44px 36px", maxWidth: 560, margin: "0 auto" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "32px 0" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(201,169,110,0.1)", border: "1px solid #C9A96E", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 26, color: "#C9A96E" }}>✓</div>
                <h3 className="serif" style={{ fontSize: 26, color: "#F0EDE8", marginBottom: 10 }}>Message Received!</h3>
                <p style={{ color: "rgba(240,237,232,0.5)", fontSize: 14, lineHeight: 1.7 }}>We'll review your site and reply within 24 hours with your personalised audit.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[["Your full name", "name", "text"], ["Agency name", "agency", "text"], ["Email address", "email", "email"]].map(([ph, field, type]) => (
                  <input key={field} type={type} placeholder={ph} required value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })} style={iStyle}
                    onFocus={e => e.target.style.borderColor = "#C9A96E"}
                    onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.15)"} />
                ))}
                <textarea placeholder="Tell us about your goals (optional)" value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={3} style={{ ...iStyle, resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = "#C9A96E"}
                  onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.15)"} />
                <button type="submit" className="btn-gold" style={{ width: "100%", padding: "15px", fontSize: 15, marginTop: 6 }}>
                  {loading ? "Sending..." : "Book My Free Audit Call →"}
                </button>
                <p style={{ textAlign: "center", fontSize: 11, color: "rgba(240,237,232,0.18)" }}>Free 30-min call · No obligation · Reply within 24 hours</p>
              </form>
            )}
          </div>
        </FadeUp>

        <FadeUp delay={0.25}>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap", marginTop: 40 }}>
            {["Free 30-min audit", "No lock-in contracts", "Brisbane based", "Real estate specialists"].map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <CheckIcon />
                <span style={{ fontSize: 12, color: "rgba(240,237,232,0.35)" }}>{t}</span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer style={{ background: "#0E0E14", borderTop: "1px solid rgba(201,169,110,0.07)", padding: "56px 24px 28px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 36, paddingBottom: 40, borderBottom: "1px solid rgba(201,169,110,0.07)" }}>
          <div>
            <div className="serif" style={{ fontSize: 18, fontWeight: 700, color: "#F0EDE8", letterSpacing: "0.05em" }}>ESTATO</div>
            <div style={{ fontSize: 9, letterSpacing: "0.3em", color: "#C9A96E", marginTop: -2, fontWeight: 500, marginBottom: 14 }}>STUDIO</div>
            <p style={{ fontSize: 13, color: "rgba(240,237,232,0.35)", lineHeight: 1.7 }}>We build high-converting websites and SEO for real estate agencies across Australia. Based in Brisbane.</p>
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.15em", color: "rgba(240,237,232,0.18)", marginBottom: 16, textTransform: "uppercase" }}>Services</div>
            {["Website Design", "SEO Optimisation", "Free Website Audit", "Launch Pricing"].map(s => (
              <div key={s} onClick={() => go("services")} style={{ fontSize: 13, color: "rgba(240,237,232,0.4)", marginBottom: 9, cursor: "pointer" }}
                onMouseOver={e => e.target.style.color = "#C9A96E"} onMouseOut={e => e.target.style.color = "rgba(240,237,232,0.4)"}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.15em", color: "rgba(240,237,232,0.18)", marginBottom: 16, textTransform: "uppercase" }}>Get In Touch</div>
            <a href="mailto:hello@estato.studio" style={{ fontSize: 14, color: "#C9A96E", display: "block", marginBottom: 6 }}>hello@estato.studio</a>
            <p style={{ fontSize: 12, color: "rgba(240,237,232,0.22)", lineHeight: 1.7, marginBottom: 16 }}>Brisbane, QLD, Australia<br />Working remotely Australia-wide</p>
            <button className="btn-gold" style={{ padding: "9px 18px", fontSize: 13 }} onClick={() => go("contact")}>Book Free Call →</button>
          </div>
        </div>
        <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 20, flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontSize: 11, color: "rgba(240,237,232,0.14)" }}>© 2026 Estato Studio. All rights reserved. Brisbane, Australia.</p>
          <p style={{ fontSize: 11, color: "rgba(240,237,232,0.14)" }}>Privacy Policy · Terms</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingElements() {
  const scrollY = useScrollY();
  const [showEmail, setShowEmail] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowEmail(true), 20000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {showEmail && !dismissed && (
        <div className="floating-email">
          <MailSVG />
          <a href="mailto:hello@estato.studio" style={{ color: "inherit", fontSize: 12 }}>hello@estato.studio</a>
          <button onClick={() => setDismissed(true)} style={{ background: "rgba(201,169,110,0.1)", border: "none", color: "rgba(240,237,232,0.5)", borderRadius: "50%", width: 18, height: 18, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>×</button>
        </div>
      )}
      {scrollY > 400 && (
        <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUpIcon />
        </button>
      )}
    </>
  );
}

export default function App() {
  return (
    <>
      <GlobalStyles />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Process />
        <Portfolio />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingElements />
    </>
  );
}