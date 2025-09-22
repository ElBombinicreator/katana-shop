"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/** KATANA — minimal shop (leasing + ostrzenie + kalendarzyk) **/

const CATEGORIES = [
  { key: "classic", name: "Classic" },
  { key: "pro", name: "Pro" },
  { key: "thinning", name: "Degażówki" },
  { key: "lefty", name: "Leworęczne" },
  { key: "students", name: "Dla uczniów" },
  { key: "sharpen", name: "Ostrzenie" },
  { key: "limited", name: "Limited" },
  { key: "accessories", name: "Akcesoria" },
  { key: "leasing", name: "Leasing" },
];

const PRODUCTS = [
  { id: "k1", title: "Katana Classic 5.5\"", price: 699, category: "classic", desc: "Wyważone, codzienne cięcie." },
  { id: "k2", title: "Katana Pro 6.0\"", price: 999, category: "pro", desc: "Stal VG10, mikro-poler." },
  { id: "k3", title: "Katana Degażówki 6.0\"", price: 1099, category: "thinning", desc: "40 zębów, miękkie blendy." },
  { id: "k5", title: "Katana Pro Lefty 6.0\"", price: 1049, category: "lefty", desc: "Wersja leworęczna Pro." },
  { id: "stu1", title: "Katana Student 5.5\"", price: 349, category: "students", desc: "Start dla uczniów." },
  { id: "srv1", title: "Ostrzenie — 1 szt.", price: 89, category: "sharpen", desc: "Solingen: kalibracja + poler." },
  { id: "srv3", title: "Ostrzenie — pakiet 3 szt.", price: 239, category: "sharpen", desc: "Pakiet oszczędny (3)." },
  { id: "a1", title: "Etui magnetyczne", price: 149, category: "accessories", desc: "Bezpieczny transport." },
];

const FREE_SHIPPING_THRESHOLD = 300; // PLN

function Icon({ type, className = "" }: { type?: string; className?: string }) {
  if (!type) return null;
  const p = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as any;
  if (type === "classic") return (<svg {...p}><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/><line x1="3" y1="21" x2="21" y2="3"/><line x1="3" y1="3" x2="9" y2="9"/></svg>);
  if (type === "pro") return (<svg {...p}><path d="M3 17h18"/><path d="M5 17l2-7 5 4 5-4 2 7"/></svg>);
  if (type === "thinning") return (<svg {...p}><rect x="3" y="7" width="14" height="6" rx="1"/><line x1="6" y1="7" x2="6" y2="13"/><line x1="8" y1="7" x2="8" y2="13"/><line x1="10" y1="7" x2="10" y2="13"/><line x1="12" y1="7" x2="12" y2="13"/><line x1="14" y1="7" x2="14" y2="13"/></svg>);
  if (type === "lefty") return (<svg {...p}><path d="M14 7l-5 5 5 5"/><path d="M19 12H9"/></svg>);
  if (type === "students") return (<svg {...p}><path d="M12 4l9 5-9 5L3 9l9-5z"/><path d="M21 9v4"/><path d="M12 14v6"/></svg>);
  if (type === "sharpen") return (<svg {...p}><path d="M12 3l1.2 3.2L16 7l-2.8.8L12 11l-1.2-3.2L8 7l2.8-.8L12 3z"/><path d="M18 6l.8 2.2L21 9l-2.2.6L18 12l-.8-2.4L15 9l2.2-.8L18 6z"/></svg>);
  if (type === "limited") return (<svg {...p}><path d="M12 3l2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 18l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 3z"/></svg>);
  if (type === "accessories") return (<svg {...p}><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5h6v2"/><path d="M3 12h18"/></svg>);
  if (type === "leasing") return (<svg {...p}><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 8h10M7 12h6"/><path d="M9 20h6"/></svg>);
  return null;
}

/*** ————— OSTRZENIE + KALENDARZYK (Solingen) ————— ***/
function SharpeningSection() {
  return (
    <section className="pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
          <h3 className="text-xl font-semibold">Ostrzenie w Solingen (Niemcy)</h3>
          <p className="mt-2 text-sm text-zinc-300/90">
            Każda para nożyczek Katana przechodzi kontrolę i przygotowanie w naszym serwisie w <strong>Solingen</strong>.
            Pracuje tam technik ostrzenia z <strong>ponad 60-letnim doświadczeniem</strong>, posługujący się tradycyjną techniką <em>pasem na kole</em>.
            Ręczne wykończenie pozwala precyzyjnie dobrać kąt i nacisk – efekt, którego nie zawsze daje sama obróbka laserowa.
            Dlatego wiele globalnie rozpoznawalnych marek powierza mu swoje narzędzia do finalnego wyostrzenia.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-zinc-300/85 list-disc pl-5">
            <li><strong>Zakres:</strong> ostrzenie, kalibracja pivotu, geometria krawędzi, polerka, test na wiskozie, czyszczenie i oliwienie.</li>
            <li><strong>Wysyłka:</strong> zabezpiecz ostrza, dołącz dane i numer zamówienia – po zakupie wyślemy etykietę.</li>
            <li><strong>Czas:</strong> 5–10 dni roboczych (PL↔DE).</li>
            <li><strong>Gwarancja:</strong> 30 dni na jakość cięcia.</li>
            <li><strong>Uwaga:</strong> pęknięcia / ubytki &gt; 1 mm – najpierw szybka konsultacja foto.</li>
          </ul>
        </div>

        {/* Kalendarzyk ostrzeń */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { t:"Intensywna praca", d:"Co ~6 miesięcy", sub:"Salon z dużym ruchem, codzienne cięcie." },
            { t:"Średnia praca", d:"Co ~12 miesięcy", sub:"Standardowe tempo, regularne użycie." },
            { t:"Okazjonalna", d:"Co ~18 miesięcy", sub:"Szkoły, starter, mniejsze obciążenie." },
          ].map((x,i)=>(
            <div key={i} className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5">
              <p className="text-sm text-zinc-400">{x.t}</p>
              <p className="mt-1 text-lg font-semibold">{x.d}</p>
              <p className="mt-2 text-xs text-zinc-500">{x.sub}</p>
              <div className="mt-4 flex items-center justify-between">
                <a href="#serwis-formularz" className="metal-ghost px-3 py-1.5 text-xs font-semibold hover:bg-white/10">Zgłoś ostrzenie</a>
                {/* Podmień na własny QR w /public/qr/serwis.png */}
                <img src="/qr/serwis.png" alt="QR do formularza serwisu" className="h-10 w-10 rounded-md ring-1 ring-white/10 object-contain" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/*** ————— LEASING / NAJEM DŁUGOTERMINOWY ————— ***/
function LeasingSection() {
  const tiles = [
    { name: "Leasing 24 m-ce", price: "od ~99 zł/m-c", includes: ["1× ostrzenie/rok w cenie", "Niski wykup na końcu", "Możliwość wymiany na nowszy model"], cta: "Zapytaj o ofertę" },
    { name: "Leasing 36 m-cy", price: "od ~79 zł/m-c", includes: ["1× ostrzenie/rok w cenie", "Najniższa rata", "Niski wykup | opcja wymiany"], cta: "Zapytaj o ofertę" },
    { name: "Najem długoterminowy", price: "od ~129 zł/m-c", includes: ["Serwis/ostrzenie w cenie", "Bez wykupu — wymiana co 24–36 m-cy", "Stały koszt w firmie"], cta: "Zapytaj o ofertę" },
  ];
  return (
    <section id="leasing" className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold">Leasing / Najem Katana</h3>
        <p className="mt-2 text-sm text-zinc-300/85 max-w-2xl">
          Modele premium bez jednorazowego dużego wydatku. Raty dopasowane do wartości narzędzia, a serwis w Solingen możesz mieć w cenie.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {tiles.map((t,i)=>(
            <div key={i} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
              <p className="text-sm text-zinc-400">{t.name}</p>
              <p className="mt-1 text-xl font-semibold">{t.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300/90">
                {t.includes.map((li,idx)=>(<li key={idx} className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/70" />{li}</li>))}
              </ul>
              <a href="#leasing-kontakt" className="metal-btn mt-5 inline-block px-5 py-2 text-sm font-semibold">{t.cta}</a>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-white/5 ring-1 ring-white/10 p-5">
          <h4 className="font-semibold">Co wybrać?</h4>
          <ul className="mt-2 text-sm text-zinc-300/90 list-disc pl-5">
            <li><strong>Duże obciążenie nożyczek:</strong> najem długoterminowy (serwis w cenie, wymiana na nowy model).</li>
            <li><strong>Stabilna rata i własność:</strong> leasing 24/36 m-cy z niskim wykupem.</li>
          </ul>
          <p className="mt-2 text-xs text-zinc-500">Raty orientacyjne netto. Pełną ofertę dopasujemy do modelu i wartości zamówienia.</p>
        </div>
      </div>
    </section>
  );
}

export default function KatanaCompetitionPlus() {
  const [selectedCat, setSelectedCat] = useState("all");
  const [quickBuy, setQuickBuy] = useState<{id:string; qty:number} | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [palette, setPalette] = useState({ open: false, query: "", index: 0 });
  const isSharpen = selectedCat === "sharpen";
  const isLeasing = selectedCat === "leasing";
  const liveRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement as any;
    const onPointer = (e: MouseEvent) => {
      root.style.setProperty("--mx", `${(e.clientX / window.innerWidth) * 100}%`);
      root.style.setProperty("--my", `${(e.clientY / window.innerHeight) * 100}%`);
    };
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrollPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || e.key === "/") { e.preventDefault(); setPalette(p => ({ ...p, open: true })); }
      if (e.key === "Escape") { setQuickBuy(null); setPalette(p => ({ ...p, open: false })); }
      const idx = parseInt(e.key, 10);
      if (!isNaN(idx) && idx >= 1 && idx <= CATEGORIES.length) {
        setSelectedCat(CATEGORIES[idx - 1].key);
        document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
        vibrate(8);
      }
    };
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true } as any);
    window.addEventListener("keydown", onKey);
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll as any);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const products = useMemo(() => (selectedCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === selectedCat)), [selectedCat]);
  const qb = useMemo(() => (quickBuy ? PRODUCTS.find(p => p.id === quickBuy.id) : null), [quickBuy]);
  const currentSubtotal = quickBuy && qb ? qb.price * (quickBuy.qty || 1) : 0;
  const toFree = Math.max(0, FREE_SHIPPING_THRESHOLD - currentSubtotal);

  const firstFocusable = useRef<HTMLButtonElement | null>(null);
  const lastFocusable = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!quickBuy) return;
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const start = firstFocusable.current; const end = lastFocusable.current;
      if (!start || !end) return;
      if (e.shiftKey && document.activeElement === start) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); start.focus(); }
    };
    (document.body as any).style.overflow = 'hidden';
    window.addEventListener("keydown", onTab as any);
    announce(`Otwarty szybki zakup: ${qb?.title || ''}`);
    return () => { (document.body as any).style.overflow = ''; window.removeEventListener("keydown", onTab as any); };
  }, [quickBuy, qb]);

  const paletteItems = useMemo(() => {
    const catItems = CATEGORIES.map(c => ({ type: "cat", key: c.key, label: c.name }));
    const prodItems = PRODUCTS.map(p => ({ type: "prod", key: p.id, label: p.title }));
    return [...catItems, ...prodItems];
  }, []);
  const filteredPalette = useMemo(() => {
    const q = palette.query.trim().toLowerCase();
    if (!q) return paletteItems;
    return paletteItems.filter(it => it.label.toLowerCase().includes(q));
  }, [palette.query, paletteItems]);
  function choosePalette(it: any) {
    if (!it) return;
    if (it.type === "cat") { setSelectedCat(it.key); document.getElementById('shop')?.scrollIntoView({behavior:'smooth'}); vibrate(8); }
    if (it.type === "prod") { setQuickBuy({ id: it.key, qty: 1 }); vibrate(8); }
    setPalette(p => ({ ...p, open: false, query: "", index: 0 }));
  }

  const format = (n: number) => new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(n);
  function vibrate(ms: number) { try { (navigator as any)?.vibrate?.(ms); } catch {} }
  function announce(msg: string) { const el = liveRef.current; if (el) el.textContent = msg; }

  function tilt(e: any, intensity = 10) {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = e.currentTarget as HTMLElement;
    const r = card.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = (e.clientX - cx) / (r.width / 2);
    const dy = (e.clientY - cy) / (r.height / 2);
    card.style.transform = `perspective(1000px) rotateX(${-dy * intensity}deg) rotateY(${dx * intensity}deg)`;
  }
  function untilt(e: any) { (e.currentTarget as HTMLElement).style.transform = "perspective(1000px) rotateX(0) rotateY(0)"; }

  const productJsonLd = useMemo(() => {
    const list = products.map(p => ({
      '@type': 'Product',
      name: p.title,
      offers: { '@type': 'Offer', priceCurrency: 'PLN', price: String(p.price), availability: 'http://schema.org/InStock' }
    }));
    return { '@context': 'http://schema.org', '@type': 'ItemList', itemListElement: list };
  }, [products]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <div aria-live="polite" aria-atomic="true" className="sr-only" ref={liveRef}></div>

      {/* Progress */}
      <div aria-hidden className="fixed left-0 top-0 z-[60] h-[3px] bg-white/70" style={{ width: `${scrollPct}%` }} />

      {/* BG */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_10%,rgba(255,255,255,0.05),transparent_60%),radial-gradient(40%_40%_at_80%_20%,rgba(255,255,255,0.03),transparent_60%)]" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(600px 400px at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.06), transparent 60%)" }} />
        <div className="noise absolute inset-0 opacity-[0.03]" />
      </div>

      <a href="#shop" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 bg-white text-black px-3 py-2 rounded">Skocz do produktów</a>
      <style>{`
        :root{ --radius:24px }
        h1{ font-size: clamp(2.4rem, 4vw, 3.2rem) }
        @keyframes sheen { from { transform: translateX(-120%); } to { transform: translateX(120%); } }
        .metal-btn { position:relative; overflow:hidden; border-radius:9999px; background:linear-gradient(180deg,#f4f4f4,#cfcfcf 50%,#fafafa); color:#111; box-shadow: inset 0 1px 0 rgba(255,255,255,.7), inset 0 -1px 0 rgba(0,0,0,.18), 0 20px 60px -35px rgba(0,0,0,.7); transition: transform .08s ease; }
        .metal-btn:active { transform: translateY(1px); }
        .metal-btn::before { content:""; position:absolute; inset:0; background:repeating-linear-gradient(90deg, rgba(0,0,0,.06) 0 1px, rgba(255,255,255,.06) 1px 3px); opacity:.35; pointer-events:none; mix-blend-mode:overlay; }
        .metal-btn::after { content:""; position:absolute; top:-40%; height:180%; width:40%; left:-40%; transform:skewX(-20deg); background:linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent); opacity:.65; }
        .metal-btn:hover::after { animation: sheen 1.2s linear; }
        .metal-ghost { border:1px solid rgba(255,255,255,.25); color:#f7f7f7; border-radius:9999px; background: rgba(255,255,255,0.02); }
        .chip { background: linear-gradient(180deg,#2a2a2a,#1a1a1a); border:1px solid rgba(255,255,255,.06); border-radius:9999px; }
        .noise { background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%32200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%22.4%22/></svg>'); mix-blend-mode: soft-light; }
        @media (prefers-reduced-motion: reduce){ .metal-btn::after, .metal-btn::before { display:none } }
      `}</style>

      {/* Free shipping banner */}
      <div className="border-b border-white/10 bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 text-sm">
          <div className="flex items-center gap-3">
            <span>Darmowa dostawa od {FREE_SHIPPING_THRESHOLD} zł</span>
            <div aria-hidden className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden">
              <div className="h-1 bg-white/70" style={{ width: `${Math.min(100, (currentSubtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }} />
            </div>
            {currentSubtotal > 0 && (<span className="text-zinc-300">{toFree > 0 ? `brakuje ${toFree} zł` : 'aktywna 🎉'}</span>)}
          </div>
        </div>
      </div>

      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="inline-flex items-center gap-3">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-zinc-300 via-zinc-500 to-zinc-200" />
            <span className="text-lg font-bold tracking-tight">Katana</span>
          </a>
          <nav className="flex items-center gap-6 text-sm text-zinc-300 overflow-x-auto whitespace-nowrap">
            <button onClick={() => setSelectedCat("all")} className="hover:text-white">Start</button>
            {CATEGORIES.map((c) => (
              <button key={c.key} onClick={() => setSelectedCat(c.key)} className="hover:text-white group inline-flex items-center gap-2">
                <Icon type={c.key} className="h-4 w-4 opacity-80 group-hover:opacity-100" />
                <span>{c.name}</span>
              </button>
            ))}
            <button onClick={() => setPalette(p => ({ ...p, open: true }))} className="metal-ghost px-3 py-1.5 text-xs font-semibold hover:bg-white/10" aria-label="Otwórz paletę poleceń (Ctrl/Cmd+K)">Ctrl/Cmd+K</button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{ once: true }} transition={{duration:.6}} className="font-extrabold tracking-tight">
              Minimal shop — kup w 1 kroku
              <span className="block text-zinc-400 text-xl mt-3 font-normal">Czerń • Biel • Szarość • Metaliczne akcenty</span>
            </motion.h1>
            <p className="mt-5 max-w-xl text-zinc-300/80">Wybierz model → kliknij → <em>Kup teraz</em>. Skróty: <kbd>1…9</kbd> kategorie, <kbd>Esc</kbd> zamknij, <kbd>Ctrl/Cmd+K</kbd> szukaj.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => { setSelectedCat("pro"); document.getElementById('shop')?.scrollIntoView({behavior:'smooth'}); }} className="metal-btn px-6 py-3 text-sm font-semibold">Zobacz serię Pro</button>
              <button onClick={() => { setSelectedCat("students"); document.getElementById('shop')?.scrollIntoView({behavior:'smooth'}); }} className="metal-ghost px-6 py-3 text-sm font-semibold hover:bg-white/10">Dla uczniów</button>
              <button onClick={()=>{ setSelectedCat('sharpen'); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }} className="metal-ghost px-6 py-3 text-sm font-semibold hover:bg-white/10">Ostrzenie</button>
              <button onClick={()=>{ setSelectedCat('leasing'); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }} className="metal-ghost px-6 py-3 text-sm font-semibold hover:bg-white/10">Leasing</button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {["1-krokowy checkout", "Monochrom", "A11y", "Perf 90+"].map(t => (<span key={t} className="chip px-3 py-1 text-xs text-zinc-200">{t}</span>))}
            </div>
          </div>
          <motion.div initial={{opacity:0,scale:.98}} whileInView={{opacity:1,scale:1}} viewport={{ once: true }} transition={{duration:.7}}>
            <div className="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-br from-zinc-700/40 via-zinc-600/30 to-zinc-400/20">
              <div className="rounded-[calc(theme(borderRadius.3xl)-4px)] p-6 bg-black/60 ring-1 ring-white/10 backdrop-blur">
                <div className="aspect-[4/3] w-full rounded-2xl grid place-items-center bg-gradient-to-b from-zinc-800 to-black">
                  <div className="mx-auto h-24 w-24 rounded-full ring-1 ring-white/15 bg-gradient-to-br from-zinc-200 via-zinc-500 to-zinc-100" />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Katana Pro 6.0"</h3>
                    <p className="text-sm text-zinc-400">Wyważenie • VG10 • minimal look</p>
                  </div>
                  <button onClick={() => setQuickBuy({ id: "k2", qty: 1 })} className="metal-btn px-4 py-2 text-sm font-semibold">Kup teraz</button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-12 md:py-16" id="shop">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">{selectedCat === "all" ? "Produkty" : CATEGORIES.find(c => c.key === selectedCat)?.name}</h2>
              <p className="text-zinc-400">Kliknij produkt, aby kupić.</p>
            </div>
            <button onClick={() => setSelectedCat("all")} className="text-zinc-300 hover:text-white">Pokaż wszystkie</button>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="list">
            {products.map((p, i) => (
              <li key={p.id} style={{ contentVisibility: 'auto', containIntrinsicSize: '360px 480px' }}>
                <motion.article
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.03 }}
                  className="group overflow-hidden rounded-3xl ring-1 ring-white/10 bg-white/5 cursor-pointer will-change-transform"
                  onMouseMove={(e) => tilt(e)} onMouseLeave={untilt}
                  onClick={() => setQuickBuy({ id: p.id, qty: 1 })}
                  aria-label={`Kup ${p.title}`}
                >
                  <div className="relative">
                    <div className="aspect-[4/5] w-full grid place-items-center bg-gradient-to-b from-zinc-900 to-black">
                      <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-zinc-300 via-zinc-600 to-zinc-200 ring-1 ring-white/10" />
                    </div>
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(60%_40%_at_50%_30%,rgba(255,255,255,0.08),transparent_60%)]" />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{p.title}</h3>
                      <p className="text-zinc-400">{format(p.price)}</p>
                      <p className="text-[11px] text-zinc-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">{p.desc}</p>
                    </div>
                    <button className="metal-btn px-4 py-2 text-sm font-semibold" onClick={(e) => { e.stopPropagation(); setQuickBuy({ id: p.id, qty: 1 }); vibrate(8); }}>Kup</button>
                  </div>
                </motion.article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INFO sections */}
      {isSharpen && <SharpeningSection />}
      {isLeasing && <LeasingSection />}

      {/* FOOTER */}
      <footer id="kontakt" className="border-t border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-zinc-400">© {new Date().getFullYear()} Katana</p>
          <nav className="flex gap-6 text-sm text-zinc-300">
            <a href="#" className="hover:text-white">Prywatność</a>
            <a href="#" className="hover:text-white">Regulamin</a>
            <a href="#" className="hover:text-white">Instagram</a>
          </nav>
        </div>
      </footer>

      {/* QUICK BUY */}
      <AnimatePresence>
        {quickBuy && (
          <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/70" onClick={() => setQuickBuy(null)} />
            <motion.div role="dialog" aria-modal="true" aria-label="Szybki zakup"
              initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="absolute bottom-0 left-0 right-0 md:left-auto md:right-6 md:bottom-6 md:w-[420px] rounded-t-3xl md:rounded-2xl bg-[#0c0c0f] text-white ring-1 ring-white/10 shadow-[0_30px_120px_-40px_rgba(0,0,0,.9)]"
              style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0) + 0px)' }}>
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <h3 className="font-semibold">{qb?.title}</h3>
                <button ref={firstFocusable} className="text-sm opacity-80 hover:opacity-100" onClick={() => setQuickBuy(null)}>Zamknij</button>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between"><span>Cena</span><strong>{qb ? format(qb.price) : ''}</strong></div>
                <div className="mt-3 inline-flex items-center rounded-full ring-1 ring-white/15 overflow-hidden">
                  <button onClick={() => setQuickBuy({ ...quickBuy!, qty: Math.max(1, (quickBuy?.qty||1)-1) })} className="px-3 py-1 text-sm">−</button>
                  <span className="px-3 py-1 text-sm">{quickBuy?.qty||1}</span>
                  <button onClick={() => setQuickBuy({ ...quickBuy!, qty: (quickBuy?.qty||1)+1 })} className="px-3 py-1 text-sm" ref={lastFocusable}>＋</button>
                </div>
                <button onClick={() => alert('Checkout (TEST) — podepnij Stripe /api/checkout')} className="metal-btn w-full mt-4 px-6 py-3 text-sm font-semibold">Kup teraz</button>
                {toFree > 0 ? <p className="mt-2 text-xs text-zinc-400">Do darmowej dostawy brakuje: {format(toFree)}</p> : <p className="mt-2 text-xs text-zinc-300">Masz <strong>darmową dostawę</strong> 🎉</p>}
                <p className="mt-1 text-[11px] text-zinc-500">Kody rabatowe wpiszesz w Stripe Checkout.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CMD Palette */}
      <AnimatePresence>
        {palette.open && (
          <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/70" onClick={() => setPalette(p => ({ ...p, open: false }))} />
            <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -6, opacity: 0 }} transition={{ duration: .12 }}
              className="absolute left-1/2 top-[10%] w-[92vw] max-w-lg -translate-x-1/2 rounded-2xl bg-[#0c0c0f] ring-1 ring-white/10 shadow-2xl">
              <div className="p-3 border-b border-white/10">
                <input autoFocus value={palette.query} onChange={(e) => setPalette(p => ({ ...p, query: e.target.value }))} onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setPalette(p => ({ ...p, index: Math.min(p.index + 1, filteredPalette.length - 1) })); }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setPalette(p => ({ ...p, index: Math.max(p.index - 1, 0) })); }
                  if (e.key === 'Enter') { choosePalette(filteredPalette[palette.index]); }
                }} placeholder="Szukaj: kategorie lub produkty…" className="w-full bg-transparent outline-none text-sm placeholder:text-zinc-500" />
              </div>
              <ul role="listbox" className="max-h-[50vh] overflow-auto py-2">
                {filteredPalette.map((it, i) => (
                  <li key={it.type + it.key} role="option" aria-selected={i === palette.index}
                      onMouseDown={(e) => { e.preventDefault(); choosePalette(it); }}
                      onMouseEnter={() => setPalette(p => ({ ...p, index: i }))} className={`px-4 py-2 text-sm cursor-pointer ${i === palette.index ? 'bg-white/10' : ''}`}>
                    <span className="opacity-60 mr-2">{it.type === 'cat' ? 'Kategoria' : 'Produkt'}</span>{it.label}
                  </li>
                ))}
                {filteredPalette.length === 0 && (<li className="px-4 py-3 text-sm text-zinc-500">Brak wyników…</li>)}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      {/* Back to top */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 right-6 rounded-full bg-white text-black px-4 py-2 text-sm font-semibold shadow hover:opacity-90">Do góry</button>
    </div>
  );
}
