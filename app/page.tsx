"use client";

import { useEffect, useState } from "react";

/* ── scroll reveal ─────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── data ──────────────────────────────────────── */
const menuItems = [
  {
    category: "ESPRESSO",
    name: "Black Origin",
    desc: "Single-origin espresso from Yirgacheffe, Ethiopia. Bright, floral, with notes of jasmine and bergamot.",
    price: "¥650",
    tag: "Signature",
  },
  {
    category: "FILTER",
    name: "Pour Over",
    desc: "Slow-brewed with precision. Seasonal single-origin rotating every four weeks, highlighting terroir.",
    price: "¥780",
    tag: "Seasonal",
  },
  {
    category: "MILK",
    name: "Cortado",
    desc: "Equal parts espresso and warm oat milk. Balanced, silky, and precise — the way we love it.",
    price: "¥720",
    tag: "Favourite",
  },
  {
    category: "COLD",
    name: "Cold Brew Tonic",
    desc: "18-hour cold brew over fever-tree tonic with a lemon peel. Effervescent and bold.",
    price: "¥850",
    tag: "Summer",
  },
  {
    category: "FOOD",
    name: "Sourdough Toast",
    desc: "House-baked sourdough, cultured butter, Maldon sea salt. Simple and honest.",
    price: "¥520",
    tag: "Baked Daily",
  },
  {
    category: "FOOD",
    name: "Banana Walnut Cake",
    desc: "Moist, dense, and naturally sweetened. Pairs perfectly with any of our espresso drinks.",
    price: "¥480",
    tag: "House Made",
  },
];

const values = [
  {
    num: "01",
    title: "Direct Trade",
    desc: "We work directly with farmers in Ethiopia, Colombia, and Guatemala — paying above fair-trade prices and visiting farms annually.",
  },
  {
    num: "02",
    title: "Small Batch Roasting",
    desc: "Every batch is roasted in-house on a 5kg drum roaster. We roast to order, ensuring peak freshness in every cup.",
  },
  {
    num: "03",
    title: "Precision Brewing",
    desc: "We use calibrated scales, temperature control, and timed extraction across every brew method. Consistency is craft.",
  },
];

const faqs = [
  {
    q: "Do you offer beans to take home?",
    a: "Yes — all our seasonal roasts are available in 150g and 250g bags at the counter. We also offer a monthly subscription through our online shop.",
  },
  {
    q: "Is there Wi-Fi available?",
    a: "We intentionally don't offer Wi-Fi. We designed ORIGIN as a space for presence — conversations, books, and good coffee.",
  },
  {
    q: "Do you accept reservations?",
    a: "We're walk-in only during the day. For private events or cuppings, please reach out via our contact form below.",
  },
  {
    q: "Are there plant-based milk options?",
    a: "We stock oat, almond, and soy milk at no additional charge. We recommend oat with our espresso-based drinks.",
  },
];

/* ── component ─────────────────────────────────── */
export default function CafeLp() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((p) => ({ ...p, [e.target.id]: e.target.value }));
  }

  return (
    <div className="overflow-x-hidden">

      {/* ═══ HEADER ═══════════════════════════════ */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "nav-blur bg-[#0d0a07]/80" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a href="#" className="font-display text-lg tracking-[0.3em] text-cream">
            ORIGIN
          </a>
          <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.18em] text-muted uppercase">
            {["Menu", "Story", "Values", "Visit"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="link-hover hover:text-cream transition-colors">
                {item}
              </a>
            ))}
          </nav>
          <a href="#visit" className="hidden md:inline-block btn-outline text-xs px-6 py-2.5 rounded-none">
            Find Us
          </a>
          {/* mobile */}
          <button className="md:hidden p-2 flex flex-col gap-1.5" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
            <span className={`block w-5 h-px bg-cream transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-px bg-cream transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-px bg-cream transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#0d0a07]/95 border-t border-[#c8a96e]/10 px-6 py-6 flex flex-col gap-5 text-xs tracking-[0.2em] uppercase text-muted">
            {["Menu", "Story", "Values", "Visit"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="hover:text-cream transition-colors">{item}</a>
            ))}
            <a href="#visit" onClick={() => setMenuOpen(false)} className="btn-outline text-center py-3 mt-2">Find Us</a>
          </div>
        )}
      </header>

      {/* ═══ HERO ══════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center hero-bg">
        {/* abstract coffee texture shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-[#2c1a0e]/40 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#1a100a]/60 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#c8a96e]/4 blur-[150px]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <p className="tag mb-8 inline-block" style={{ animationDelay: "0.2s" }}>
            Specialty Coffee · Tokyo
          </p>

          {/* headline — word reveal */}
          <h1 className="font-display text-[clamp(3rem,10vw,9rem)] leading-none tracking-tight text-cream mb-8">
            <span className="word-reveal"><span style={{ animationDelay: "0.1s" }}>Rooted&nbsp;</span></span>
            <em className="word-reveal text-gold italic"><span style={{ animationDelay: "0.25s" }}>in&nbsp;</span></em>
            <br />
            <span className="word-reveal"><span style={{ animationDelay: "0.4s" }}>Origin.</span></span>
          </h1>

          <p className="text-muted text-sm md:text-base tracking-wider leading-relaxed max-w-lg mx-auto word-reveal">
            <span style={{ animationDelay: "0.6s" }}>
              Single-origin beans, direct trade, small-batch roasted.<br className="hidden sm:block" />
              We source from farms we know by name.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 word-reveal">
            <span style={{ animationDelay: "0.75s" }} className="contents">
              <a href="#menu" className="btn-solid px-8 py-3.5 text-xs rounded-none">
                Explore Menu
              </a>
              <a href="#story" className="btn-outline px-8 py-3.5 text-xs rounded-none">
                Our Story
              </a>
            </span>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-muted text-[0.6rem] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#c8a96e]/60 to-transparent relative overflow-hidden">
            <div className="scroll-dot mx-auto" />
          </div>
        </div>
      </section>

      {/* ═══ INTRO STRIP ═══════════════════════════ */}
      <section className="bg-dark-2 py-6 border-y border-[#c8a96e]/10 overflow-hidden">
        <div className="flex gap-16 items-center justify-center flex-wrap px-8 text-[0.65rem] tracking-[0.3em] uppercase text-muted">
          {["Direct Trade Sourcing", "·", "Small Batch Roasted", "·", "Seasonal Single-Origin", "·", "Open Daily 8am–6pm", "·", "Shimokitazawa, Tokyo"].map((t, i) => (
            <span key={i} className={t === "·" ? "text-[#c8a96e]/30 hidden md:block" : ""}>{t}</span>
          ))}
        </div>
      </section>

      {/* ═══ STORY ═════════════════════════════════ */}
      <section className="py-28 md:py-36 bg-dark" id="story">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">
          {/* left: visual placeholder */}
          <div className="reveal">
            <div className="img-zoom aspect-[4/5] rounded-none bg-gradient-to-br from-[#2c1a0e] to-[#160f0a] flex items-center justify-center relative">
              <div className="inner absolute inset-0 flex items-center justify-center">
                <div className="text-center text-[#c8a96e]/30">
                  <div className="font-display text-8xl italic">O</div>
                  <div className="text-xs tracking-[0.4em] uppercase mt-2 text-[#c8a96e]/20">Origin Coffee</div>
                </div>
              </div>
              {/* corner accent */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#c8a96e]/30" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#c8a96e]/30" />
            </div>
            {/* caption */}
            <p className="text-muted text-xs tracking-wider mt-4 text-right">Yirgacheffe, Ethiopia — 2024 Harvest</p>
          </div>

          {/* right: text */}
          <div>
            <p className="tag mb-6 reveal">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-cream mb-8 reveal">
              Coffee that<br />
              <em className="italic text-gold">remembers</em><br />
              where it came from.
            </h2>
            <div className="space-y-5 text-muted text-sm leading-relaxed reveal">
              <p>
                ORIGIN was founded in 2019 with one conviction: that the story of a coffee bean —
                the soil, the farmer, the altitude — should be present in every cup.
              </p>
              <p>
                We travel to source. We roast in small batches. We serve with intention.
                Not as a performance, but because we genuinely believe it makes a difference you can taste.
              </p>
              <p>
                Our café in Shimokitazawa is a space designed for slowness. No Wi-Fi. No rush.
                Just coffee that asks you to pay attention.
              </p>
            </div>
            <div className="mt-10 flex gap-10 reveal">
              {[
                { num: "2019", label: "Founded" },
                { num: "12+", label: "Farm Partners" },
                { num: "4", label: "Origins Rotating" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl text-gold">{s.num}</div>
                  <div className="text-xs text-muted tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MENU ══════════════════════════════════ */}
      <section className="py-28 md:py-36 bg-dark-3" id="menu">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="text-center mb-16">
            <p className="tag mb-5 reveal">What We Serve</p>
            <h2 className="font-display text-4xl md:text-5xl text-cream reveal">
              The Menu
            </h2>
            <div className="gold-line mx-auto mt-5 reveal" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#c8a96e]/8">
            {menuItems.map((item, i) => (
              <div key={i} className={`menu-card bg-dark-3 p-8 reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="flex items-start justify-between mb-5">
                  <span className="text-[0.6rem] tracking-[0.25em] uppercase text-muted">{item.category}</span>
                  <span className="tag">{item.tag}</span>
                </div>
                <h3 className="font-display text-2xl text-cream mb-3">{item.name}</h3>
                <p className="text-muted text-sm leading-relaxed mb-6">{item.desc}</p>
                <p className="font-display text-xl text-gold">{item.price}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-muted text-xs tracking-wider mt-8 reveal">
            Menu changes seasonally. Ask us about today&apos;s filter offering.
          </p>
        </div>
      </section>

      {/* ═══ VALUES ════════════════════════════════ */}
      <section className="py-28 md:py-36 bg-dark" id="values">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="mb-16">
            <p className="tag mb-5 reveal">How We Work</p>
            <h2 className="font-display text-4xl md:text-5xl text-cream reveal">
              Three commitments<br />
              <em className="italic text-gold">we never compromise.</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            {values.map((v, i) => (
              <div key={i} className={`relative pt-8 reveal reveal-delay-${i + 1}`}>
                <span className="num-badge">{v.num}</span>
                <div className="gold-line mb-6" style={{ marginLeft: 0 }} />
                <h3 className="font-display text-2xl text-cream mb-4">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUOTE BREAK ═══════════════════════════ */}
      <section className="py-24 bg-dark-2 border-y border-[#c8a96e]/10">
        <div className="max-w-3xl mx-auto px-6 text-center reveal">
          <div className="font-display text-5xl text-[#c8a96e]/20 mb-4">&ldquo;</div>
          <blockquote className="font-display text-2xl md:text-3xl italic text-cream/80 leading-relaxed">
            Good coffee doesn&apos;t need to be complicated.
            It needs to be cared for.
          </blockquote>
          <p className="text-muted text-xs tracking-[0.2em] uppercase mt-6">— Founder, ORIGIN Coffee</p>
        </div>
      </section>

      {/* ═══ GALLERY PLACEHOLDER ═══════════════════ */}
      <section className="py-28 bg-dark">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between mb-10 reveal">
            <h2 className="font-display text-3xl text-cream">From the Café</h2>
            <a href="#" className="link-hover text-xs tracking-[0.2em] uppercase text-muted hover:text-gold transition-colors">
              Instagram ↗
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { label: "Morning Light", sub: "Shimokitazawa" },
              { label: "The Pour", sub: "Ethiopia Yirgacheffe" },
              { label: "Cortado", sub: "Our Favourite" },
              { label: "Farm Visit", sub: "Guatemala, 2024" },
            ].map((item, i) => (
              <div key={i} className={`img-zoom aspect-square bg-gradient-to-br from-[#2c1a0e] to-[#0d0a07] relative reveal reveal-delay-${i + 1}`}>
                <div className="inner absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div className="font-display text-2xl italic text-[#c8a96e]/20">{item.label}</div>
                  <div className="text-[0.6rem] tracking-[0.2em] uppercase text-[#c8a96e]/15">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══════════════════════════════════ */}
      <section className="py-28 bg-dark-3">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="tag mb-5 reveal">Questions</p>
            <h2 className="font-display text-4xl text-cream reveal">
              Good to Know
            </h2>
            <div className="gold-line mx-auto mt-5 reveal" />
          </div>
          <div className="divide-y divide-[#c8a96e]/10">
            {faqs.map((faq, i) => (
              <details key={i} className={`py-5 reveal reveal-delay-${Math.min(i + 1, 4)}`}>
                <summary className="flex justify-between items-center text-sm text-cream/80 tracking-wide cursor-pointer">
                  <span>{faq.q}</span>
                  <span className="faq-icon text-gold text-xl ml-4 shrink-0">+</span>
                </summary>
                <p className="text-muted text-sm leading-relaxed mt-4 pt-1">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ VISIT ═════════════════════════════════ */}
      <section className="py-28 md:py-36 bg-dark" id="visit">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16">
          {/* info */}
          <div>
            <p className="tag mb-6 reveal">Find Us</p>
            <h2 className="font-display text-4xl md:text-5xl text-cream mb-10 reveal">
              Come in.<br />
              <em className="italic text-gold">Stay a while.</em>
            </h2>
            <dl className="space-y-6 text-sm reveal">
              {[
                { label: "Address", value: "2-XX-XX Shimokitazawa, Setagaya-ku, Tokyo" },
                { label: "Hours", value: "Monday – Friday  8:00 – 18:00\nSaturday – Sunday  9:00 – 19:00" },
                { label: "Closed", value: "Third Tuesday of each month" },
                { label: "Access", value: "Shimokitazawa Station (Odakyu / Keio Inokashira Line), 4 min walk" },
              ].map((item) => (
                <div key={item.label} className="flex gap-8">
                  <dt className="w-20 text-muted shrink-0 tracking-wider text-xs uppercase pt-0.5">{item.label}</dt>
                  <dd className="text-cream/70 whitespace-pre-line">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* contact */}
          <div className="reveal">
            <p className="tag mb-6">Private Events & Enquiries</p>
            <p className="text-muted text-sm leading-relaxed mb-8">
              Interested in a private cupping, wholesale enquiry, or just want to say hello? We&apos;d love to hear from you.
            </p>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted mb-2">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.id as keyof typeof form]}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border border-[#c8a96e]/20 px-4 py-3 text-sm text-cream/80 placeholder:text-muted/40 focus:outline-none focus:border-[#c8a96e]/60 transition-colors rounded-none"
                  />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us what you have in mind."
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-[#c8a96e]/20 px-4 py-3 text-sm text-cream/80 placeholder:text-muted/40 focus:outline-none focus:border-[#c8a96e]/60 transition-colors rounded-none resize-none"
                />
              </div>
              <button type="submit" className="btn-solid w-full py-4 text-xs rounded-none mt-2">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ════════════════════════════════ */}
      <footer className="bg-dark-2 border-t border-[#c8a96e]/10 py-14">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <p className="font-display text-2xl tracking-[0.3em] text-cream">ORIGIN</p>
              <p className="text-muted text-xs tracking-wider mt-1">Specialty Coffee Roasters · Shimokitazawa, Tokyo</p>
            </div>
            <nav className="flex flex-wrap gap-8 text-[0.65rem] tracking-[0.2em] uppercase text-muted">
              {["Menu", "Story", "Values", "Visit", "Instagram"].map((item) => (
                <a key={item} href="#" className="link-hover hover:text-gold transition-colors">{item}</a>
              ))}
            </nav>
          </div>
          <div className="border-t border-[#c8a96e]/8 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-[0.65rem] tracking-wider text-muted">
            <p>© 2026 ORIGIN Coffee. All rights reserved.</p>
            <p>Roasted with intention · Served with care</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
