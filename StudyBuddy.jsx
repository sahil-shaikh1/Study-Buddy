import { useState, useRef, useEffect } from "react";
import {
  Calculator,
  Atom,
  BookOpen,
  Lightbulb,
  Handshake,
  Star,
  TrendingUp,
  Phone,
  Mail,
  Link2,
  MapPin,
  Menu,
  X,
  Users,
  ClipboardCheck,
  Target,
  Sparkles,
  ChevronDown,
  Quote,
  Instagram,
  Facebook,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  EDIT THIS SECTION — swap in your own centre's info                */
/* ------------------------------------------------------------------ */

const CENTRE = {
  name: "Study Buddy",
  tagline: "Empowering Students, Ensuring Excellence!",
  grades: "School (Nursery – Grade 7)",
  phone: "9699546280",
  email: "info@studybuddy.com",
  website: "www.studybuddy.com",
  location: "Kamlapur, near Royal Cake Shop",
  instagram: "instagram.com/studybuddy",
  facebook: "facebook.com/studybuddy",
};

const SUBJECTS = [
  { icon: Calculator, name: "Mathematics", detail: "Logic, arithmetic, problem solving" },
  { icon: Atom, name: "Science", detail: "Physics, chemistry, biology, EVS" },
  { icon: BookOpen, name: "English Language", detail: "Communication, grammar, creative writing, storytelling" },
];

const FEATURES = [
  { icon: Lightbulb, name: "Experienced Tutors" },
  { icon: Handshake, name: "Personalized Attention" },
  { icon: Users, name: "Small Batches" },
  { icon: ClipboardCheck, name: "Regular Assessments" },
  { icon: Target, name: "Focussed Curriculum" },
];

const TESTIMONIALS = [
  {
    name: "Priya Shah",
    role: "Parent, Grade 4",
    quote:
      "My daughter used to dread math homework. Six months at Study Buddy and she asks to do extra practice sheets on weekends.",
  },
  {
    name: "Rohan Mehta",
    role: "Parent, Grade 2",
    quote:
      "Small batches make a real difference — the tutors actually notice when my son is stuck, instead of just moving on.",
  },
  {
    name: "Anjali Rao",
    role: "Parent, Grade 6",
    quote:
      "The regular assessments keep us in the loop. We always know exactly where our child stands before the school term tests.",
  },
];

const FAQS = [
  {
    q: "What age groups do you teach?",
    a: "We currently teach students from Nursery through Grade 7, with curriculum and pacing adjusted for each age group.",
  },
  {
    q: "How big are the batches?",
    a: "We keep batches small on purpose, so every tutor can give real, individual attention rather than teaching to a crowd.",
  },
  {
    q: "How often are assessments held?",
    a: "Students are assessed regularly through the term, not just before exams, so gaps get caught and fixed early.",
  },
  {
    q: "How do I enroll my child?",
    a: "Call or email us with your child's grade and subjects of interest, and we'll help you find the right batch and schedule.",
  },
];

/* ------------------------------------------------------------------ */
/*  Scroll-reveal helper                                               */
/* ------------------------------------------------------------------ */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

/* Small hexagon-motif divider between sections, echoing the icon badges */
function HexDivider({ colors }) {
  return (
    <div className="flex items-center justify-center gap-3 py-2 select-none" aria-hidden="true">
      {colors.map((color, i) => (
        <div
          key={i}
          style={{
            width: i === Math.floor(colors.length / 2) ? 10 : 6,
            height: i === Math.floor(colors.length / 2) ? 10 : 6,
            background: color,
            clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
            opacity: i === Math.floor(colors.length / 2) ? 1 : 0.45,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function StudyBuddy() {
  const [navOpen, setNavOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const c = {
    navy: "#0A1220",
    navyLight: "#101E32",
    navyLighter: "#182A44",
    line: "#28405F",
    gold: "#EEC160",
    goldDim: "#B8934A",
    blue: "#5FAEE8",
    orange: "#F2994A",
    white: "#F6F8FB",
    muted: "#96A9C0",
  };

  const accents = [c.gold, c.blue, c.orange];

  const scrollTo = (id) => {
    setNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{ backgroundColor: c.navy, color: c.white, fontFamily: "'Manrope', sans-serif" }}
      className="min-h-screen w-full relative overflow-x-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@400;500;600;700;800&display=swap');
        .font-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.02em; }
        .gold-text {
          background: linear-gradient(180deg, #FDE6A8 0%, #E9BE5E 45%, #B8934A 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .hex-card { transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease; }
        .hex-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px -12px rgba(0,0,0,0.5); }
        .nav-link { position: relative; }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0; bottom: -4px;
          width: 0; height: 2px;
          background: currentColor;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }
        .twinkle { animation: twinkle 3s ease-in-out infinite; }
        @keyframes twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        .reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal-in { opacity: 1; transform: translateY(0); }
        .float-bounce { animation: floatBounce 2.4s ease-in-out infinite; }
        @keyframes floatBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .drift {
          animation: drift 7s ease-in-out infinite;
        }
        @keyframes drift {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(3deg); }
        }
        .cta-glow {
          box-shadow: 0 8px 24px -8px rgba(242,153,74,0.55);
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }
        .cta-glow:hover { box-shadow: 0 12px 32px -8px rgba(242,153,74,0.75); transform: translateY(-2px); }
        .outline-glow { transition: box-shadow 0.3s ease, transform 0.3s ease, background-color 0.3s ease; }
        .outline-glow:hover { box-shadow: 0 8px 24px -10px rgba(233,190,94,0.5); transform: translateY(-2px); background-color: rgba(233,190,94,0.08); }
        @media (prefers-reduced-motion: reduce) {
          .hex-card, .nav-link::after, .twinkle, .reveal, .float-bounce, .drift, .cta-glow, .outline-glow { transition: none !important; animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      {/* NAV */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b"
        style={{ borderColor: c.line, backgroundColor: "rgba(10,18,32,0.85)" }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("top")} className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-md flex items-center justify-center font-display text-lg"
              style={{
                background: `linear-gradient(145deg, ${c.gold}, ${c.goldDim})`,
                color: c.navy,
                boxShadow: "0 4px 14px -4px rgba(233,190,94,0.5)",
              }}
            >
              SB
            </div>
            <span className="font-display text-2xl gold-text">{CENTRE.name}</span>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: c.muted }}>
            {["subjects", "features", "testimonials", "faq"].map((id) => (
              <button key={id} onClick={() => scrollTo(id)} className="nav-link capitalize">
                {id}
              </button>
            ))}
          </nav>

          <button
            onClick={() => scrollTo("enroll")}
            className="hidden md:block cta-glow px-5 py-2 rounded-md text-sm font-bold"
            style={{ background: `linear-gradient(135deg, ${c.orange}, #D9772E)`, color: c.navy }}
          >
            Enroll Now
          </button>

          <button className="md:hidden" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle menu">
            {navOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {navOpen && (
          <div className="md:hidden flex flex-col gap-1 px-5 pb-4 text-sm" style={{ borderTop: `1px solid ${c.line}`, color: c.muted }}>
            {["subjects", "features", "testimonials", "faq", "enroll"].map((id) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-left py-2 capitalize">
                {id}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden"
      >
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: c.blue, opacity: 0.14, filter: "blur(90px)" }}
        />
        <div
          className="absolute top-10 -right-20 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: c.gold, opacity: 0.16, filter: "blur(90px)" }}
        />

        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center relative">
          <div>
            <div
              className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ backgroundColor: c.navyLight, border: `1px solid ${c.line}`, color: c.gold }}
            >
              <Star size={12} fill={c.gold} /> {CENTRE.grades}
            </div>
            <h1 className="font-display text-6xl sm:text-8xl gold-text leading-[0.92] mb-5">
              {CENTRE.name.toUpperCase()}
            </h1>
            <p className="text-xl sm:text-2xl font-bold mb-4" style={{ color: c.white }}>
              {CENTRE.tagline}
            </p>
            <p className="text-base mb-9 max-w-md" style={{ color: c.muted }}>
              Small batches, focused curriculum, and tutors who notice when a child is stuck —
              from Nursery all the way through Grade 7.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <button
                onClick={() => scrollTo("enroll")}
                className="cta-glow px-7 py-3.5 rounded-md font-bold text-sm"
                style={{ background: `linear-gradient(135deg, ${c.orange}, #D9772E)`, color: c.navy }}
              >
                Enroll Now
              </button>
              <button
                onClick={() => scrollTo("subjects")}
                className="outline-glow px-7 py-3.5 rounded-md font-bold text-sm border"
                style={{ borderColor: c.gold, color: c.gold }}
              >
                See Subjects
              </button>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm" style={{ color: c.muted }}>
              <span className="flex items-center gap-2">
                <Phone size={14} style={{ color: c.orange }} /> {CENTRE.phone}
              </span>
              <span className="flex items-center gap-2">
                <Mail size={14} style={{ color: c.orange }} /> {CENTRE.email}
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={14} style={{ color: c.orange }} /> {CENTRE.location}
              </span>
            </div>
          </div>

          {/* Hero badge illustration */}
          <div className="relative hidden lg:flex items-center justify-center h-96">
            <Star size={18} className="twinkle absolute top-6 left-10" style={{ color: c.gold }} fill={c.gold} />
            <Star size={12} className="twinkle absolute bottom-16 right-8" style={{ color: c.blue, animationDelay: "1s" }} fill={c.blue} />
            <Star size={14} className="twinkle absolute top-24 right-2" style={{ color: c.orange, animationDelay: "1.6s" }} fill={c.orange} />

            <div
              className="drift w-56 h-56 flex items-center justify-center relative"
              style={{
                clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                background: `linear-gradient(155deg, ${c.gold}, ${c.orange})`,
                boxShadow: "0 30px 70px -20px rgba(238,193,96,0.45)",
              }}
            >
              <div
                className="w-40 h-40 flex items-center justify-center"
                style={{
                  clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                  backgroundColor: c.navy,
                }}
              >
                <span className="font-display text-5xl gold-text">SB</span>
              </div>
            </div>

            <div
              className="absolute -bottom-2 -left-4 w-24 h-24"
              style={{
                clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                background: `linear-gradient(155deg, ${c.blue}, #2E6FA6)`,
                opacity: 0.9,
              }}
            />
            <div
              className="absolute -top-4 -right-6 w-16 h-16"
              style={{
                clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                background: c.navyLighter,
                border: `1.5px solid ${c.line}`,
              }}
            />
          </div>
        </div>
      </section>

      <HexDivider colors={[c.blue, c.gold, c.orange, c.gold, c.blue]} />

      {/* SUBJECTS */}
      <section id="subjects" className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <Reveal>
          <p className="font-display text-xl gold-text mb-1 tracking-widest">SUBJECTS OFFERED</p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-10" style={{ color: c.white }}>
            Everything they need, in one place
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {SUBJECTS.map(({ icon: Icon, name, detail }, i) => {
            const accent = accents[i % accents.length];
            return (
              <Reveal key={name} delay={i * 100}>
                <div
                  className="hex-card rounded-2xl p-6 border h-full relative overflow-hidden"
                  style={{ backgroundColor: c.navyLight, borderColor: c.line }}
                >
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ background: accent }} />
                  <div
                    className="w-14 h-14 flex items-center justify-center mb-5"
                    style={{
                      clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                      background: `linear-gradient(145deg, ${accent}, ${c.navyLighter})`,
                    }}
                  >
                    <Icon size={24} style={{ color: c.navy }} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: c.white }}>
                    {name}
                  </h3>
                  <p className="text-sm" style={{ color: c.muted }}>
                    {detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <HexDivider colors={[c.gold, c.blue, c.orange, c.blue, c.gold]} />

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <Reveal>
          <p className="font-display text-xl gold-text mb-1 tracking-widest">KEY FEATURES</p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-10" style={{ color: c.white }}>
            Why families choose us
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {FEATURES.map(({ icon: Icon, name }, i) => {
            const accent = accents[i % accents.length];
            return (
              <Reveal key={name} delay={i * 80}>
                <div
                  className="hex-card rounded-2xl p-5 border flex flex-col items-center text-center gap-3 h-full"
                  style={{ backgroundColor: c.navyLight, borderColor: c.line }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center"
                    style={{
                      clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                      background: `linear-gradient(145deg, ${accent}, ${c.navyLighter})`,
                    }}
                  >
                    <Icon size={20} style={{ color: c.navy }} strokeWidth={2.2} />
                  </div>
                  <span className="text-sm font-semibold" style={{ color: c.white }}>
                    {name}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* GRADES */}
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8 pb-16">
        <div
          className="rounded-2xl p-8 sm:p-10 border flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden"
          style={{ background: `linear-gradient(120deg, ${c.navyLighter}, ${c.navyLight})`, borderColor: c.line }}
        >
          <div
            className="absolute -right-10 -top-10 w-40 h-40"
            style={{
              clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
              background: c.blue,
              opacity: 0.12,
            }}
          />
          <div className="flex items-center gap-4 relative">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ backgroundColor: c.navy, border: `1.5px solid ${c.blue}` }}
            >
              <TrendingUp size={22} style={{ color: c.blue }} />
            </div>
            <div>
              <p className="font-display text-lg gold-text tracking-widest">GRADES</p>
              <h3 className="text-2xl font-bold" style={{ color: c.white }}>
                {CENTRE.grades}
              </h3>
            </div>
          </div>
          <p className="max-w-sm text-sm relative" style={{ color: c.muted }}>
            A focused curriculum built for young learners, from their very first classroom steps
            through Grade 7.
          </p>
        </div>
      </Reveal>

      <HexDivider colors={[c.orange, c.gold, c.blue, c.gold, c.orange]} />

      {/* TESTIMONIALS */}
      <section id="testimonials" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 overflow-hidden">
        <Reveal>
          <p className="font-display text-xl gold-text mb-1 tracking-widest">WHAT PARENTS SAY</p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-10" style={{ color: c.white }}>
            Real feedback, real progress
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className={i === 1 ? "sm:mt-6" : ""}>
              <div
                className="hex-card rounded-2xl p-6 border h-full flex flex-col relative overflow-hidden"
                style={{ backgroundColor: c.navyLight, borderColor: c.line }}
              >
                <Quote
                  size={64}
                  style={{ color: accents[i % accents.length], opacity: 0.1 }}
                  className="absolute -top-2 -right-2"
                />
                <Quote size={20} style={{ color: accents[i % accents.length] }} className="mb-3 relative" />
                <p className="text-sm mb-5 flex-1 relative" style={{ color: c.white }}>
                  {t.quote}
                </p>
                <div className="relative">
                  <p className="text-sm font-bold" style={{ color: accents[i % accents.length] }}>
                    {t.name}
                  </p>
                  <p className="text-xs" style={{ color: c.muted }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <HexDivider colors={[c.blue, c.orange, c.gold, c.orange, c.blue]} />

      {/* FAQ */}
      <section id="faq" className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <Reveal>
          <p className="font-display text-xl gold-text mb-1 tracking-widest">FAQ</p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-10" style={{ color: c.white }}>
            Good to know before you enroll
          </h2>
        </Reveal>

        <div className="max-w-2xl mx-auto flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = openFaq === i;
            const accent = accents[i % accents.length];
            return (
              <Reveal key={item.q} delay={i * 60}>
                <div
                  className="rounded-xl border overflow-hidden"
                  style={{ backgroundColor: c.navyLight, borderColor: isOpen ? accent : c.line, borderLeftWidth: 3 }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold" style={{ color: c.white }}>
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      style={{
                        color: accent,
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s ease",
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-4 text-sm" style={{ color: c.muted }}>
                      {item.a}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ENROLL / CONTACT */}
      <section id="enroll" className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <Reveal>
          <div
            className="rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${c.navyLighter}, ${c.navyLight})`, border: `1px solid ${c.goldDim}` }}
          >
            <div
              className="absolute -left-16 -bottom-16 w-56 h-56"
              style={{
                clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                background: c.gold,
                opacity: 0.1,
              }}
            />
            <div
              className="absolute -right-10 -top-10 w-40 h-40"
              style={{
                clipPath: "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                background: c.blue,
                opacity: 0.12,
              }}
            />
            <div className="flex items-center justify-center gap-2 mb-3 relative" style={{ color: c.gold }}>
              <Sparkles size={16} />
              <span className="font-display text-lg tracking-widest">ENROLL NOW</span>
              <Sparkles size={16} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3 relative" style={{ color: c.white }}>
              Give them a head start this term
            </h2>
            <p className="mb-8 max-w-md mx-auto text-sm relative" style={{ color: c.muted }}>
              Reach out and we'll help you find the right batch and schedule.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold relative">
              <a
                href={`tel:${CENTRE.phone}`}
                className="cta-glow flex items-center gap-2 px-5 py-3 rounded-md"
                style={{ background: `linear-gradient(135deg, ${c.orange}, #D9772E)`, color: c.navy }}
              >
                <Phone size={15} /> {CENTRE.phone}
              </a>
              <a
                href={`mailto:${CENTRE.email}`}
                className="outline-glow flex items-center gap-2 px-5 py-3 rounded-md border"
                style={{ borderColor: c.line, color: c.white }}
              >
                <Mail size={15} /> {CENTRE.email}
              </a>
              <span className="flex items-center gap-2 px-5 py-3 rounded-md border" style={{ borderColor: c.line, color: c.white }}>
                <Link2 size={15} /> {CENTRE.website}
              </span>
            </div>
            <p className="mt-6 flex items-center justify-center gap-2 text-sm relative" style={{ color: c.muted }}>
              <MapPin size={14} style={{ color: c.gold }} /> {CENTRE.location}
            </p>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t text-xs" style={{ borderColor: c.line, color: c.muted }}>
        <span>
          {CENTRE.name} · {CENTRE.tagline}
        </span>
        <div className="flex items-center gap-4">
          <a href={`https://${CENTRE.instagram}`} aria-label="Instagram" style={{ color: c.muted }}>
            <Instagram size={16} />
          </a>
          <a href={`https://${CENTRE.facebook}`} aria-label="Facebook" style={{ color: c.muted }}>
            <Facebook size={16} />
          </a>
        </div>
      </footer>

      {/* FLOATING MOBILE ENROLL BUTTON */}
      <button
        onClick={() => scrollTo("enroll")}
        className="md:hidden fixed bottom-5 right-5 z-50 float-bounce cta-glow px-5 py-3 rounded-full font-bold text-sm flex items-center gap-2"
        style={{ background: `linear-gradient(135deg, ${c.orange}, #D9772E)`, color: c.navy }}
      >
        <Sparkles size={15} /> Enroll
      </button>
    </div>
  );
}
