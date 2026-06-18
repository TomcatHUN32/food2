import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { settingsApi } from '@/services/api';
import AppHeader from '@/components/AppHeader';
import {
  UtensilsCrossed, Truck, CreditCard, MapPin,
  ShoppingBag, Leaf, ArrowRight, Phone, Mail, Instagram,
  Facebook, Youtube, CheckCircle
} from 'lucide-react';

// ─── Betűtípus CSS változók a landing page-hez ───────────────────────────────
const BRAND = '#e73423';
const FONT_HEADING = "'Bricolage Grotesque', system-ui, sans-serif";
const FONT_BODY = "'Barlow', system-ui, sans-serif";

// ─── Animáció hook ─────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Stat kártya ───────────────────────────────────────────────────────────────
function StatCard({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        textAlign: 'center',
      }}
    >
      <div style={{ fontFamily: FONT_HEADING, fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: BRAND, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: '1rem', color: '#757575', marginTop: '0.4rem', fontWeight: 500 }}>
        {label}
      </div>
    </div>
  );
}

// ─── Feature kártya ────────────────────────────────────────────────────────────
function FeatureCard({ icon: Icon, title, desc, delay = 0 }: { icon: React.ElementType; title: string; desc: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        background: '#f4f4f5',
        borderRadius: '1.2rem',
        padding: '2rem 1.6rem',
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: BRAND + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
        <Icon size={22} color={BRAND} />
      </div>
      <h3 style={{ fontFamily: FONT_HEADING, fontSize: '1.15rem', fontWeight: 700, color: '#1a1a1a', margin: '0 0 0.5rem' }}>{title}</h3>
      <p style={{ fontFamily: FONT_BODY, fontSize: '0.9rem', color: '#757575', margin: 0, lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

// ─── YouTube videó kártya ─────────────────────────────────────────────────────
function VideoCard({ videoId, title, delay = 0 }: { videoId: string; title: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        borderRadius: '1.2rem',
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        background: '#000',
      }}
    >
      <div style={{ position: 'relative', paddingBottom: '56.25%' }}>
        <iframe
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <div style={{ background: '#1a1a1a', padding: '1rem 1.2rem' }}>
        <p style={{ fontFamily: FONT_BODY, fontSize: '0.9rem', color: '#f4f4f5', margin: 0, fontWeight: 600 }}>{title}</p>
      </div>
    </div>
  );
}

// ─── Lépés kártya ─────────────────────────────────────────────────────────────
function StepCard({ num, title, desc, delay = 0 }: { num: string; title: string; desc: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.8rem',
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      <div style={{
        fontFamily: FONT_HEADING, fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800,
        color: BRAND, lineHeight: 1, letterSpacing: '-2px'
      }}>{num}</div>
      <h3 style={{ fontFamily: FONT_HEADING, fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', fontWeight: 700, color: '#1a1a1a', margin: 0, letterSpacing: '-0.3px' }}>{title}</h3>
      <p style={{ fontFamily: FONT_BODY, fontSize: '0.95rem', color: '#757575', margin: 0, lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

// ─── Fő komponens ─────────────────────────────────────────────────────────────
// ─── Fő komponens ─────────────────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState<boolean | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Nyitva/zárva lekérés
  useEffect(() => {
    settingsApi.getAll().then((res) => {
      const manual = res.data.manual_override;
      const hours = res.data.opening_hours;
      let open = false;
      if (manual?.force_manual) {
        open = manual.is_open ?? false;
      } else if (manual?.is_open !== undefined) {
        open = manual.is_open;
      } else if (hours) {
        const now = new Date();
        const day = ['vasarnap','hetfo','kedd','szerda','csutortok','pentek','szombat'][now.getDay()];
        const h = hours[day];
        if (h) {
          const [oh, om] = h.open.split(':').map(Number);
          const [ch, cm] = h.close.split(':').map(Number);
          const mins = now.getHours() * 60 + now.getMinutes();
          open = mins >= oh * 60 + om && mins < ch * 60 + cm;
        }
      }
      setIsOpen(open);
    }).catch(() => setIsOpen(null));
  }, []);

  const goOrder = () => navigate('/menu');

  const features = [
    { icon: Leaf,            title: 'Friss alapanyagok',     desc: 'Minden nap friss, válogatott alapanyagokból készülnek ételeink. Minőség kompromisszum nélkül.' },
    { icon: Truck,           title: 'Gyors kiszállítás',     desc: 'Átlagosan 30 percen belül az ajtódhoz érünk. GPS nyomkövetéssel követheted futárodat.' },
    { icon: CreditCard,      title: 'Online fizetés',        desc: 'Fizess kártyával vagy készpénzzel. Bankkártyás fizetés átadáskor is lehetséges.' },
    { icon: MapPin,          title: 'Rendelés követés',      desc: 'Valós idejű GPS nyomkövetés — látod hol jár a futárod és mikor ér hozzád.' },
    { icon: UtensilsCrossed, title: 'Széles étlap',          desc: 'Magyar ételek, burgerek, piték és desszertek — mindenki megtalálja a kedvencét.' },
    { icon: ShoppingBag,     title: 'Elvitel is lehetséges', desc: 'Nem szeretnél szállítási díjat fizetni? Rendelj és vedd át személyesen éttermeinkben.' },
  ];

  return (
    <div style={{ fontFamily: FONT_BODY, background: '#fff', color: '#1a1a1a', overflowX: 'hidden' }}>

      {/* ── KÖZÖS HEADER (AppHeader) ─────────────────────────────────────── */}
      <AppHeader isOpen={isOpen ?? undefined} />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        style={{
          minHeight: '90vh',
          background: `linear-gradient(160deg, rgba(0,0,0,0.72) 0%, rgba(231,52,35,0.35) 100%), url('https://miaoda-site-img.s3cdn.medo.dev/images/KLing_2074e907-98d7-4330-ae9f-f732123b2eba.jpg') center/cover no-repeat`,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '5rem 1.6rem 4rem',
          position: 'relative',
        }}
      >
        {/* Státusz badge */}
        {isOpen !== null && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: isOpen ? 'rgba(34,197,94,0.18)' : 'rgba(239,68,68,0.18)',
            border: `1px solid ${isOpen ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.5)'}`,
            borderRadius: 9999, padding: '0.35rem 1rem',
            fontFamily: FONT_BODY, fontSize: '0.85rem', fontWeight: 600,
            color: isOpen ? '#86efac' : '#fca5a5', marginBottom: '1.6rem',
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: isOpen ? '#22c55e' : '#ef4444', display: 'inline-block', boxShadow: isOpen ? '0 0 6px #22c55e' : '0 0 6px #ef4444' }} />
            {isOpen ? 'Jelenleg nyitva vagyunk' : 'Jelenleg zárva vagyunk'}
          </div>
        )}

        <h1 style={{
          fontFamily: FONT_HEADING,
          fontSize: 'clamp(2.8rem, 8vw, 7rem)',
          fontWeight: 800, color: '#fff',
          margin: '0 0 1.2rem',
          lineHeight: 1.02,
          letterSpacing: 'clamp(-2px, -0.5vw, -4px)',
          textTransform: 'uppercase',
          maxWidth: 900,
        }}>
          Szesztestvérek<br /><span style={{ color: BRAND }}>Falatház</span>
        </h1>

        <p style={{
          fontFamily: FONT_BODY, fontSize: 'clamp(1rem, 2.2vw, 1.3rem)',
          color: 'rgba(255,255,255,0.85)', maxWidth: 540, margin: '0 0 2.4rem',
          lineHeight: 1.65, fontWeight: 400,
        }}>
          Házi ízek, gyors kiszállítás — rendelj online, és 30 percen belül az asztalodon az ételed.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={goOrder}
            style={{
              fontFamily: FONT_BODY, fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)', fontWeight: 700,
              background: BRAND, color: '#fff', border: 'none',
              borderRadius: 9999, padding: 'clamp(0.9rem, 1.5vw, 1rem) clamp(2rem, 4vw, 3rem)',
              cursor: 'pointer', transition: 'all 0.2s ease',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}
            onMouseEnter={e => { const b = e.currentTarget; b.style.background = '#c92a1e'; b.style.transform = 'scale(1.03)'; }}
            onMouseLeave={e => { const b = e.currentTarget; b.style.background = BRAND; b.style.transform = 'scale(1)'; }}
          >
            Rendelek most <ArrowRight size={18} />
          </button>
          <button
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              fontFamily: FONT_BODY, fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)', fontWeight: 600,
              background: 'transparent', color: '#fff',
              border: '2px solid rgba(255,255,255,0.6)', borderRadius: 9999,
              padding: 'clamp(0.9rem, 1.5vw, 1rem) clamp(2rem, 4vw, 3rem)',
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.12)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
          >
            Hogyan működik?
          </button>
        </div>

        {/* Scroll hint */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)' }}>
          <div style={{ width: 28, height: 44, border: '2px solid rgba(255,255,255,0.4)', borderRadius: 14, display: 'flex', justifyContent: 'center', paddingTop: 6 }}>
            <div style={{ width: 4, height: 8, background: 'rgba(255,255,255,0.6)', borderRadius: 2, animation: 'scrollDot 1.8s ease-in-out infinite' }} />
          </div>
        </div>
      </section>

      {/* ── STATISZTIKÁK ───────────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '5rem 1.6rem', borderBottom: '1px solid #f0f0f0' }}>
        <div style={{
          maxWidth: 900, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2.5rem',
        }}>
          <StatCard value="2 000+" label="teljesített rendelés" delay={0} />
          <StatCard value="4.9★" label="átlagos értékelés" delay={100} />
          <StatCard value="30 perc" label="átlagos szállítás" delay={200} />
          <StatCard value="100%" label="friss alapanyag" delay={300} />
        </div>
      </section>

      {/* ── HOGYAN MŰKÖDIK ─────────────────────────────────────────────────── */}
      <section id="how-it-works" style={{ background: '#f4f4f5', padding: '6rem 1.6rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="HOGYAN MŰKÖDIK?" />
          <h2 style={{
            fontFamily: FONT_HEADING, fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            fontWeight: 800, color: '#1a1a1a', margin: '0 0 3.5rem',
            letterSpacing: '-1.5px', lineHeight: 1.1, maxWidth: 600,
          }}>
            Három lépés, és kész az ebéd
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem' }}>
            <StepCard num="01" title="Válassz az étlapból" desc="Böngészd a friss étlapot, add kosárba a kedvenceidet, és állítsd be a kiszállítási adatokat." delay={0} />
            <StepCard num="02" title="Fizess és erősítsd meg" desc="Válassz fizetési módot — bankkártya vagy készpénz — és add le a rendelésed egyetlen kattintással." delay={150} />
            <StepCard num="03" title="Kövesd és élvezd" desc="GPS nyomkövetéssel valós időben látod a futárodat. Frissen, melegen érkezik az étel." delay={300} />
          </div>
        </div>
      </section>

      {/* ── KÉPSZEKCIÓ ─────────────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '6rem 1.6rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="AZ ÉTTEREMRŐL" />
          <h2 style={{
            fontFamily: FONT_HEADING, fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            fontWeight: 800, color: '#1a1a1a', margin: '0 0 3rem',
            letterSpacing: '-1.5px', lineHeight: 1.1,
          }}>
            Amit a tányéron látsz,<br />az kerül hozzád
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <FadeImage
              src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_ae81b699-790c-4aae-ba3d-056f360bc1c1.jpg"
              alt="Friss ételek"
              style={{ borderRadius: '1.2rem', height: 280, objectFit: 'cover', width: '100%' }}
              delay={0}
            />
            <FadeImage
              src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_2d4031a3-c471-4204-b441-9aad0f0d1cf8.jpg"
              alt="Konyhában"
              style={{ borderRadius: '1.2rem', height: 280, objectFit: 'cover', width: '100%' }}
              delay={100}
            />
            <FadeImage
              src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_dd8fd95a-2ac3-49d2-adbb-8fa442e22226.jpg"
              alt="Kiszállítás"
              style={{ borderRadius: '1.2rem', height: 280, objectFit: 'cover', width: '100%' }}
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* ── JELLEMZŐK ──────────────────────────────────────────────────────── */}
      <section style={{ background: '#f4f4f5', padding: '6rem 1.6rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="MIÉRT MINKET?" />
          <h2 style={{
            fontFamily: FONT_HEADING, fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            fontWeight: 800, color: '#1a1a1a', margin: '0 0 3rem',
            letterSpacing: '-1.5px', lineHeight: 1.1,
          }}>
            Mindent megkapsz egy helyen
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.2rem' }}>
            {features.map((f, i) => (
              <FeatureCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ── APP BEMUTATÓ ───────────────────────────────────────────────────── */}
      <section style={{ background: '#1a1a1a', padding: '6rem 1.6rem', overflow: 'hidden' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem', alignItems: 'center',
        }}>
          <AppTextBlock />
          <FadeImage
            src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_2ef0fe1a-848f-4e64-97fa-9c28b9324a34.jpg"
            alt="Rendelési app"
            style={{ borderRadius: '1.5rem', width: '100%', maxWidth: 480, margin: '0 auto', display: 'block' }}
            delay={100}
          />
        </div>
      </section>

      {/* ── FUTÁR SZEKCIÓ ──────────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '6rem 1.6rem' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem', alignItems: 'center',
        }}>
          <FadeImage
            src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_2e32c84b-2607-4533-bdc1-2362cd8c4325.jpg"
            alt="Futár kiszállítás"
            style={{ borderRadius: '1.5rem', width: '100%', maxWidth: 480 }}
            delay={0}
          />
          <CourierTextBlock onOrder={goOrder} />
        </div>
      </section>

      {/* ── YOUTUBE VIDEÓK ─────────────────────────────────────────────────── */}
      <section style={{ background: '#f4f4f5', padding: '6rem 1.6rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="VIDEÓK" />
          <h2 style={{
            fontFamily: FONT_HEADING, fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            fontWeight: 800, color: '#1a1a1a', margin: '0 0 3rem',
            letterSpacing: '-1.5px', lineHeight: 1.1,
          }}>
            Nézz bele a konyhánkba
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <VideoCard videoId="3a54ukaJtyc" title="Éttermi rendeléskezelő rendszer" delay={0} />
            <VideoCard videoId="pM_4sQznULI" title="Online rendelés — egyszerűen, gyorsan" delay={150} />
          </div>
        </div>
      </section>

      {/* ── CTA SZEKCIÓ ────────────────────────────────────────────────────── */}
      <CtaSection onOrder={goOrder} isOpen={isOpen} />

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <LandingFooter />

      {/* ── CSS animációk ─────────────────────────────────────────────────── */}
      <style>{`
        @keyframes scrollDot {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(14px); }
        }
      `}</style>
    </div>
  );
}

// ─── Segéd komponensek ────────────────────────────────────────────────────────
function SectionLabel({ label }: { label: string }) {
  return (
    <div style={{
      fontFamily: FONT_BODY, fontSize: '0.78rem', fontWeight: 700,
      letterSpacing: '0.12em', color: BRAND,
      textTransform: 'uppercase', marginBottom: '0.8rem',
    }}>
      {label}
    </div>
  );
}

function FadeImage({ src, alt, style, delay = 0 }: { src: string; alt: string; style?: React.CSSProperties; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} style={{ transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`, opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}>
      <img src={src} alt={alt} style={style} loading="lazy" />
    </div>
  );
}

function AppTextBlock() {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} style={{ transition: 'opacity 0.6s ease, transform 0.6s ease', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)' }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', color: BRAND, textTransform: 'uppercase' as const, marginBottom: '0.8rem' }}>
        ONLINE RENDELÉS
      </div>
      <h2 style={{ fontFamily: FONT_HEADING, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#fff', margin: '0 0 1.2rem', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
        Rendelj bárhonnan,<br /><span style={{ color: BRAND }}>bármikor</span>
      </h2>
      <p style={{ fontFamily: FONT_BODY, fontSize: '1rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 2rem', lineHeight: 1.7, maxWidth: 420 }}>
        Az online rendelési felületünk egyszerű és gyors. Választhatsz kiszállítást vagy személyes átvételt, fizethetsz kártyával vagy készpénzzel.
      </p>
      {['Valós idejű rendeléskövetés', 'GPS-alapú futárkövetés', 'Azonnali visszaigazolás'].map((item) => (
        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
          <CheckCircle size={16} color={BRAND} />
          <span style={{ fontFamily: FONT_BODY, fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>{item}</span>
        </div>
      ))}
    </div>
  );
}

function CourierTextBlock({ onOrder }: { onOrder: () => void }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} style={{ transition: 'opacity 0.6s ease, transform 0.6s ease', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)' }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', color: BRAND, textTransform: 'uppercase' as const, marginBottom: '0.8rem' }}>
        KISZÁLLÍTÁS
      </div>
      <h2 style={{ fontFamily: FONT_HEADING, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#1a1a1a', margin: '0 0 1.2rem', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
        GPS nyomkövetéssel<br /><span style={{ color: BRAND }}>mindig tudod hol jár</span>
      </h2>
      <p style={{ fontFamily: FONT_BODY, fontSize: '1rem', color: '#757575', margin: '0 0 2rem', lineHeight: 1.7, maxWidth: 420 }}>
        Futáraink GPS eszközzel dolgoznak — a rendelés leadása után percről percre követheted hol jár a futárod, és mikor ér hozzád az étel.
      </p>
      <button
        onClick={onOrder}
        style={{
          fontFamily: FONT_BODY, fontSize: '1rem', fontWeight: 700,
          background: BRAND, color: '#fff', border: 'none',
          borderRadius: 9999, padding: '0.9rem 2.4rem', cursor: 'pointer',
          transition: 'all 0.2s ease', display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        }}
        onMouseEnter={e => { const b = e.currentTarget; b.style.background = '#c92a1e'; b.style.transform = 'scale(1.02)'; }}
        onMouseLeave={e => { const b = e.currentTarget; b.style.background = BRAND; b.style.transform = 'scale(1)'; }}
      >
        Rendelek most <ArrowRight size={16} />
      </button>
    </div>
  );
}

function CtaSection({ onOrder, isOpen }: { onOrder: () => void; isOpen: boolean | null }) {
  const { ref, inView } = useInView();
  return (
    <section style={{ background: BRAND, padding: '6rem 1.6rem' }}>
      <div
        ref={ref}
        style={{
          maxWidth: 700, margin: '0 auto', textAlign: 'center',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
          opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <h2 style={{ fontFamily: FONT_HEADING, fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 800, color: '#fff', margin: '0 0 1.2rem', letterSpacing: '-2px', lineHeight: 1.05, textTransform: 'uppercase' }}>
          Éhes vagy?
        </h2>
        <p style={{ fontFamily: FONT_BODY, fontSize: '1.1rem', color: 'rgba(255,255,255,0.85)', margin: '0 0 2.4rem', lineHeight: 1.65 }}>
          {isOpen === true
            ? 'Most nyitva vagyunk — rendelj most és 30 percen belül megérkezik az ebéded!'
            : isOpen === false
            ? 'Jelenleg zárva vagyunk, de már böngészheted az étlapot és leadhatod a rendelésed.'
            : 'Rendelj online — friss ételek, gyors kiszállítás, egyszerű fizetés.'}
        </p>
        <button
          onClick={onOrder}
          style={{
            fontFamily: FONT_BODY, fontSize: '1.1rem', fontWeight: 700,
            background: '#fff', color: BRAND, border: '2px solid #fff',
            borderRadius: 9999, padding: '1rem 3rem', cursor: 'pointer',
            transition: 'all 0.2s ease', display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
          }}
          onMouseEnter={e => { const b = e.currentTarget; b.style.background = 'transparent'; b.style.color = '#fff'; }}
          onMouseLeave={e => { const b = e.currentTarget; b.style.background = '#fff'; b.style.color = BRAND; }}
        >
          Megrendelem <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer style={{ background: '#111', color: '#f4f4f5', padding: '4rem 1.6rem 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Branding */}
          <div>
            <h3 style={{ fontFamily: FONT_HEADING, fontSize: '1.3rem', fontWeight: 800, color: '#fff', margin: '0 0 0.6rem' }}>
              Szesztestvérek <span style={{ color: BRAND }}>Falatház</span>
            </h3>
            <p style={{ fontFamily: FONT_BODY, fontSize: '0.88rem', color: '#9a9a9a', lineHeight: 1.65, margin: '0 0 1.2rem', maxWidth: 260 }}>
              Házi ízek, gyors kiszállítás. Rendelj online vagy elvitelre.
            </p>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              {([Facebook, Instagram, Youtube] as React.ElementType[]).map((Icon, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: '50%', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9a9a9a', transition: 'all 0.2s' }}
                  onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = BRAND; a.style.color = '#fff'; }}
                  onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = '#222'; a.style.color = '#9a9a9a'; }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nyitvatartás */}
          <div>
            <h4 style={{ fontFamily: FONT_HEADING, fontSize: '0.85rem', fontWeight: 700, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 1rem' }}>Nyitvatartás</h4>
            {[
              { day: 'Hétfő – Csütörtök', hours: '11:00 – 21:00' },
              { day: 'Péntek – Szombat', hours: '11:00 – 21:30' },
              { day: 'Vasárnap', hours: '11:00 – 18:00' },
            ].map(r => (
              <div key={r.day} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', gap: '1rem' }}>
                <span style={{ fontFamily: FONT_BODY, fontSize: '0.88rem', color: '#9a9a9a' }}>{r.day}</span>
                <span style={{ fontFamily: FONT_BODY, fontSize: '0.88rem', color: '#f4f4f5', fontWeight: 600 }}>{r.hours}</span>
              </div>
            ))}
          </div>

          {/* Kapcsolat */}
          <div>
            <h4 style={{ fontFamily: FONT_HEADING, fontSize: '0.85rem', fontWeight: 700, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 1rem' }}>Kapcsolat</h4>
            {[
              { icon: Phone, text: '+36 30 123 4567' },
              { icon: Mail,  text: 'info@falataz.hu' },
              { icon: MapPin, text: 'Budapest, Példa u. 12.' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <Icon size={15} color={BRAND} />
                <span style={{ fontFamily: FONT_BODY, fontSize: '0.88rem', color: '#9a9a9a' }}>{text}</span>
              </div>
            ))}
          </div>

          {/* Gyors linkek */}
          <div>
            <h4 style={{ fontFamily: FONT_HEADING, fontSize: '0.85rem', fontWeight: 700, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 1rem' }}>Gyors linkek</h4>
            {[
              { label: 'Étlap & Rendelés', path: '/menu' },
              { label: 'Rendeléseim', path: '/orders' },
              { label: 'Profil', path: '/profile' },
              { label: 'Bejelentkezés', path: '/login' },
            ].map(l => (
              <a key={l.path} href={l.path} style={{ display: 'block', fontFamily: FONT_BODY, fontSize: '0.88rem', color: '#9a9a9a', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = BRAND; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#9a9a9a'; }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #222', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: '0.82rem', color: '#666' }}>© 2025 Szesztestvérek Falatház. Minden jog fenntartva.</span>
          <div style={{ display: 'flex', gap: '1.2rem' }}>
            {['Adatvédelem', 'ÁSZF', 'Impresszum'].map(l => (
              <a key={l} href="#" style={{ fontFamily: FONT_BODY, fontSize: '0.82rem', color: '#666', textDecoration: 'none' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#f4f4f5'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#666'; }}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
