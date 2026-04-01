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
    category: "エスプレッソ",
    name: "ブラックオリジン",
    desc: "エチオピア・イルガチェフェのシングルオリジンエスプレッソ。明るく、フローラルで、ジャスミンとベルガモットの香り。",
    price: "¥650",
    tag: "シグネチャー",
  },
  {
    category: "フィルター",
    name: "ポアオーバー",
    desc: "精密に抽出するスロードリップ。4週間ごとにシーズナルシングルオリジンが変わり、産地のテロワールを表現します。",
    price: "¥780",
    tag: "季節限定",
  },
  {
    category: "ミルク",
    name: "コルタード",
    desc: "エスプレッソとオーツミルクを等量合わせた一杯。バランスよく、なめらかで、正確——私たちの好きな飲み方です。",
    price: "¥720",
    tag: "人気",
  },
  {
    category: "コールド",
    name: "コールドブリュートニック",
    desc: "18時間低温抽出のコールドブリューをトニックウォーターで割り、レモンピールを添えました。爽やかで力強い一杯。",
    price: "¥850",
    tag: "夏季",
  },
  {
    category: "フード",
    name: "サワードウトースト",
    desc: "自家製サワードウ、発酵バター、マルドン海塩。シンプルで誠実な一品。",
    price: "¥520",
    tag: "毎日焼きたて",
  },
  {
    category: "フード",
    name: "バナナウォルナットケーキ",
    desc: "しっとりと密度があり、自然な甘みのケーキ。エスプレッソドリンクとの相性は抜群です。",
    price: "¥480",
    tag: "自家製",
  },
];

const values = [
  {
    num: "01",
    title: "ダイレクトトレード",
    desc: "エチオピア、コロンビア、グアテマラの農家と直接取引しています。フェアトレード以上の価格を支払い、毎年農園を訪問します。",
  },
  {
    num: "02",
    title: "スモールバッチ焙煎",
    desc: "すべてのバッチを5kgドラム焙煎機で自家焙煎。受注後に焙煎することで、常に最高の鮮度をお届けします。",
  },
  {
    num: "03",
    title: "精密な抽出",
    desc: "すべての抽出方法において、校正済みのスケール、温度管理、タイマー計測を実施しています。一貫性こそが、技術です。",
  },
];

const faqs = [
  {
    q: "豆のお持ち帰りはできますか？",
    a: "はい。すべてのシーズナルロースト豆を150gと250gの袋でカウンターにてご購入いただけます。オンラインショップでは月額サブスクリプションもご用意しています。",
  },
  {
    q: "Wi-Fiはありますか？",
    a: "意図的にWi-Fiを提供していません。ORIGINは「今、この瞬間」のための空間として設計しています——会話、本、そして良いコーヒーのために。",
  },
  {
    q: "予約はできますか？",
    a: "昼間はウォークインのみです。プライベートイベントやカッピングについては、下記のお問い合わせフォームよりご連絡ください。",
  },
  {
    q: "植物性ミルクはありますか？",
    a: "オーツ、アーモンド、豆乳をご用意しており、追加料金はかかりません。エスプレッソ系ドリンクにはオーツミルクをおすすめしています。",
  },
];

const navItems = [
  { label: "メニュー", href: "#menu" },
  { label: "ストーリー", href: "#story" },
  { label: "こだわり", href: "#values" },
  { label: "アクセス", href: "#visit" },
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
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="link-hover hover:text-cream transition-colors">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#visit" className="hidden md:inline-block btn-outline text-xs px-6 py-2.5 rounded-none">
            場所を見る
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
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="hover:text-cream transition-colors">{item.label}</a>
            ))}
            <a href="#visit" onClick={() => setMenuOpen(false)} className="btn-outline text-center py-3 mt-2">場所を見る</a>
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
            スペシャルティコーヒー · 東京
          </p>

          {/* headline — word reveal */}
          <h1 className="font-display text-[clamp(3rem,10vw,9rem)] leading-none tracking-tight text-cream mb-8">
            <span className="word-reveal"><span style={{ animationDelay: "0.1s" }}>原点に、</span></span>
            <br />
            <em className="word-reveal text-gold italic"><span style={{ animationDelay: "0.3s" }}>根ざす。</span></em>
          </h1>

          <p className="text-muted text-sm md:text-base tracking-wider leading-relaxed max-w-lg mx-auto word-reveal">
            <span style={{ animationDelay: "0.6s" }}>
              シングルオリジン豆、ダイレクトトレード、スモールバッチロースト。<br className="hidden sm:block" />
              名前を知る農園から、丁寧に仕入れています。
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 word-reveal">
            <span style={{ animationDelay: "0.75s" }} className="contents">
              <a href="#menu" className="btn-solid px-8 py-3.5 text-xs rounded-none">
                メニューを見る
              </a>
              <a href="#story" className="btn-outline px-8 py-3.5 text-xs rounded-none">
                私たちについて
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
          {["ダイレクトトレード", "·", "スモールバッチ焙煎", "·", "シーズナルシングルオリジン", "·", "毎日営業 8時〜18時", "·", "下北沢、東京"].map((t, i) => (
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
            <p className="text-muted text-xs tracking-wider mt-4 text-right">イルガチェフェ、エチオピア — 2024年収穫</p>
          </div>

          {/* right: text */}
          <div>
            <p className="tag mb-6 reveal">私たちのストーリー</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-cream mb-8 reveal">
              コーヒーが<br />
              <em className="italic text-gold">生まれた場所</em>を、<br />
              カップの中に。
            </h2>
            <div className="space-y-5 text-muted text-sm leading-relaxed reveal">
              <p>
                ORIGINは2019年、一つの信念のもとに創業しました。コーヒー豆の物語——土壌、農家、標高——が、すべてのカップに宿るべきだという確信です。
              </p>
              <p>
                私たちは生産地へ足を運び、少量ずつ焙煎し、意識を持って提供します。それはパフォーマンスではなく、味の違いを生み出すと、心から信じているからです。
              </p>
              <p>
                下北沢のカフェは、ゆっくりとした時間のために設計された空間です。Wi-Fiはありません。急ぐ必要もありません。ただ、注意を払う価値のあるコーヒーがあります。
              </p>
            </div>
            <div className="mt-10 flex gap-10 reveal">
              {[
                { num: "2019", label: "創業" },
                { num: "12+", label: "農園パートナー" },
                { num: "4", label: "産地ローテーション" },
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
            <p className="tag mb-5 reveal">ご提供メニュー</p>
            <h2 className="font-display text-4xl md:text-5xl text-cream reveal">
              メニュー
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
            メニューは季節ごとに変わります。本日のフィルターコーヒーはスタッフにお尋ねください。
          </p>
        </div>
      </section>

      {/* ═══ VALUES ════════════════════════════════ */}
      <section className="py-28 md:py-36 bg-dark" id="values">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="mb-16">
            <p className="tag mb-5 reveal">私たちのあり方</p>
            <h2 className="font-display text-4xl md:text-5xl text-cream reveal">
              妥協しない、<br />
              <em className="italic text-gold">三つの約束。</em>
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
            良いコーヒーは、複雑である必要はありません。<br />
            大切にされる必要があるのです。
          </blockquote>
          <p className="text-muted text-xs tracking-[0.2em] uppercase mt-6">— ファウンダー、ORIGIN Coffee</p>
        </div>
      </section>

      {/* ═══ GALLERY PLACEHOLDER ═══════════════════ */}
      <section className="py-28 bg-dark">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between mb-10 reveal">
            <h2 className="font-display text-3xl text-cream">カフェから</h2>
            <a href="#" className="link-hover text-xs tracking-[0.2em] uppercase text-muted hover:text-gold transition-colors">
              Instagram ↗
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { label: "朝の光", sub: "下北沢" },
              { label: "注ぐ瞬間", sub: "エチオピア・イルガチェフェ" },
              { label: "コルタード", sub: "お気に入りの一杯" },
              { label: "農園訪問", sub: "グアテマラ、2024年" },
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
            <p className="tag mb-5 reveal">よくある質問</p>
            <h2 className="font-display text-4xl text-cream reveal">
              知っておきたいこと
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
            <p className="tag mb-6 reveal">アクセス</p>
            <h2 className="font-display text-4xl md:text-5xl text-cream mb-10 reveal">
              ぜひ、お越しください。<br />
              <em className="italic text-gold">ゆっくりとどうぞ。</em>
            </h2>
            <dl className="space-y-6 text-sm reveal">
              {[
                { label: "住所", value: "東京都世田谷区下北沢2-XX-XX" },
                { label: "営業時間", value: "月曜日〜金曜日  8:00〜18:00\n土曜日・日曜日  9:00〜19:00" },
                { label: "定休日", value: "毎月第3火曜日" },
                { label: "アクセス", value: "下北沢駅（小田急線 / 京王井の頭線）より徒歩4分" },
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
            <p className="tag mb-6">プライベートイベント・お問い合わせ</p>
            <p className="text-muted text-sm leading-relaxed mb-8">
              プライベートカッピング、卸売のご相談、またはただご挨拶でも、お気軽にご連絡ください。
            </p>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              {[
                { id: "name", label: "お名前", type: "text", placeholder: "山田 太郎" },
                { id: "email", label: "メールアドレス", type: "email", placeholder: "your@email.com" },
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
                  メッセージ
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="お気軽にご記入ください。"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-[#c8a96e]/20 px-4 py-3 text-sm text-cream/80 placeholder:text-muted/40 focus:outline-none focus:border-[#c8a96e]/60 transition-colors rounded-none resize-none"
                />
              </div>
              <button type="submit" className="btn-solid w-full py-4 text-xs rounded-none mt-2">
                送信する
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
              <p className="text-muted text-xs tracking-wider mt-1">スペシャルティコーヒーロースターズ · 下北沢、東京</p>
            </div>
            <nav className="flex flex-wrap gap-8 text-[0.65rem] tracking-[0.2em] uppercase text-muted">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className="link-hover hover:text-gold transition-colors">{item.label}</a>
              ))}
              <a href="#" className="link-hover hover:text-gold transition-colors">Instagram</a>
            </nav>
          </div>
          <div className="border-t border-[#c8a96e]/8 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-[0.65rem] tracking-wider text-muted">
            <p>© 2026 ORIGIN Coffee. All rights reserved.</p>
            <p>丁寧に焙煎し、心を込めてお届けします</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
