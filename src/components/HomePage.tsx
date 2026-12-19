import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Award,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HardHat,
  Loader2,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  COUNTERS,
  DREAM_BIG_POINTS,
  FEATURE_BOXES,
  HERO_SLIDES,
  NEWS_ARTICLES,
  PRODUCT_CARDS,
  SHOWCASE_SLIDES,
  SITE_INFO,
  TESTIMONIALS,
} from '../data/siteData';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const CounterNumber: React.FC<{ value: number; suffix: string; start: boolean }> = ({
  value,
  suffix,
  start,
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const duration = 1600;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <span className="tabular-nums">
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [testIndex, setTestIndex] = useState(0);
  const [countersVisible, setCountersVisible] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterBotField, setNewsletterBotField] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const counterRef = useRef<HTMLDivElement | null>(null);

  // Close newsletter modal on Escape key
  useEffect(() => {
    if (!newsletterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNewsletterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [newsletterOpen]);

  // Autoplay sliders
  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setShowcaseIndex((i) => (i + 1) % SHOWCASE_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTestIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  // Trigger counters when scrolled into view
  useEffect(() => {
    const node = counterRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCountersVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const navClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const activeHero = HERO_SLIDES[heroIndex];
  const activeShowcase = SHOWCASE_SLIDES[showcaseIndex];

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newsletterSubmitting) return;

    const trimmed = newsletterEmail.trim();
    if (!trimmed) {
      setNewsletterError('Email address is required.');
      setNewsletterStatus('idle');
      return;
    }

    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!re.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      setNewsletterStatus('idle');
      return;
    }

    setNewsletterError('');
    setNewsletterSubmitting(true);
    setNewsletterStatus('idle');

    try {
      const encoded = new URLSearchParams({
        'form-name': 'newsletter-subscription',
        'bot-field': newsletterBotField,
        email: trimmed,
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setNewsletterStatus('success');
      setNewsletterEmail('');
      setNewsletterBotField('');
    } catch {
      setNewsletterStatus('error');
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  const renderCounterIcon = (icon: string) => {
    switch (icon) {
      case 'clients':
        return <Users className="h-10 w-10 text-white" />;
      case 'sqft':
        return <Building2 className="h-10 w-10 text-white" />;
      case 'cabins':
        return <HardHat className="h-10 w-10 text-white" />;
      default:
        return <CalendarCheck className="h-9 w-9 text-white" />;
    }
  };

  const renderFeatureIcon = (icon: string) => {
    switch (icon) {
      case 'craft':
        return <HardHat className="h-10 w-10 text-[#FF5E14]" />;
      case 'finish':
        return <Award className="h-10 w-10 text-[#FF5E14]" />;
      default:
        return <Wrench className="h-10 w-10 text-[#FF5E14]" />;
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Primary Hero Slider (6 exact archived slides, height 750px desktop) */}
      <section
        aria-label="Featured MetalSquare Solutions"
        className="relative h-[520px] sm:h-[600px] lg:h-[750px] w-full overflow-hidden bg-[#020D26]"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== heroIndex}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === heroIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0" style={{ backgroundColor: slide.overlay }} />
          </div>
        ))}

        {/* Slide Text Content */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1300px] items-center px-6 sm:px-12 lg:px-[130px] pt-16 pb-16">
          <div key={activeHero.id} className="max-w-3xl text-left ms-slide-up">
            <p className="text-[22px] sm:text-[32px] lg:text-[45px] font-light uppercase leading-tight text-white">
              {activeHero.heading}
            </p>
            {/* Strictly ONE H1 on the homepage */}
            <h1 className="mt-2 text-[28px] sm:text-[40px] lg:text-[52px] font-medium uppercase leading-[1.15] text-white">
              {activeHero.description}
            </h1>
            <a
              href={activeHero.buttonPath}
              onClick={(e) => navClick(e, activeHero.buttonPath)}
              className="mt-7 inline-block bg-[#FF5E14] px-8 py-3.5 text-sm sm:text-base font-medium text-white border border-[#FF5E14] transition-colors hover:bg-white hover:text-[#06163A] hover:border-white"
            >
              {activeHero.buttonText}
            </a>
          </div>
        </div>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={() => setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center bg-black/30 text-white transition-colors hover:bg-[#FF5E14] cursor-pointer"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center bg-black/30 text-white transition-colors hover:bg-[#FF5E14] cursor-pointer"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setHeroIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-3 w-3 rounded-full transition-colors cursor-pointer ${
                idx === heroIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Let the numbers speak for us */}
      <section ref={counterRef} className="bg-[#F5F6F7] py-16">
        <div className="mx-auto max-w-[1140px] px-4">
          <h2 className="mb-12 text-center text-[26px] sm:text-[30px] font-medium capitalize text-[#06163A]">
            Let the numbers speak for us
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COUNTERS.map((c) => (
              <div key={c.id} className="flex flex-col items-center text-center group">
                <div className="mb-4 flex h-[96px] w-[96px] items-center justify-center bg-[#FF5E14] transition-colors group-hover:bg-[#06163A]">
                  {renderCounterIcon(c.icon)}
                </div>
                <div className="text-[40px] font-semibold leading-tight text-[#020D26]">
                  <CounterNumber value={c.value} suffix={c.suffix} start={countersVisible} />
                </div>
                <p className="mt-2 text-[17px] font-normal text-[#06163A]">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR PRODUCTS */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="text-[34px] sm:text-[45px] font-light uppercase text-[#06163A]">
              OUR PRODUCTS
            </h2>
            <p className="mt-3 text-[16px] text-[#7A7A7A]">
              From Site office to Accommodation units, from Storage Containers to E-House, from
              Security Cabins to Portable Toilets
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CARDS.map((prod) => (
              <article
                key={prod.id}
                className="flex flex-col bg-white shadow-sm border border-gray-100 transition-shadow hover:shadow-xl group"
              >
                <a
                  href={prod.path}
                  onClick={(e) => navClick(e, prod.path)}
                  className="block overflow-hidden"
                >
                  <img
                    src={prod.image}
                    alt={prod.alt}
                    className="h-[270px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
                <div className="relative flex flex-1 flex-col px-5 pt-9 pb-6">
                  {/* Small original PNG icon badge */}
                  <div className="absolute -top-7 left-5 flex h-14 w-14 items-center justify-center bg-[#06163A] shadow-md p-2">
                    <img
                      src={prod.icon}
                      alt=""
                      aria-hidden="true"
                      className="h-9 w-9 object-contain"
                    />
                  </div>
                  <h3 className="text-[20px] font-medium text-[#06163A]">
                    <a
                      href={prod.path}
                      onClick={(e) => navClick(e, prod.path)}
                      className="transition-colors hover:text-[#FF5E14]"
                    >
                      {prod.title}
                    </a>
                  </h3>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#7A7A7A]">
                    {prod.description}
                  </p>
                  <a
                    href={prod.path}
                    onClick={(e) => navClick(e, prod.path)}
                    className="mt-4 inline-block text-sm font-medium text-[#FF5E14] transition-colors hover:text-[#06163A]"
                  >
                    Read More »
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WELCOME TO THE WORLD OF PORTABLE CABINS */}
      <section className="bg-[#F5F6F7] py-20">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 flex justify-center">
              <img
                src="/assets/images/home_section-420x473-2.png"
                alt="MetalSquare portable cabins and modular structure illustration"
                className="w-full max-w-[420px] h-auto object-contain"
              />
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-[28px] sm:text-[36px] font-medium uppercase leading-tight text-[#06163A]">
                WELCOME TO THE WORLD OF PORTABLE CABINS
              </h2>
              <div className="mt-3 mb-5 h-1 w-16 bg-[#FF5E14]" />
              <p className="text-[16px] leading-[1.8] text-[#54595F]">
                If you’re looking for a leading company that can supply quality portable cabin at
                competitive prices, look no further. MetalSquare is a leader in the Portable Building
                Industry. We at MetalSquare specialize in manufacturing and supplying of all types of
                Portable Cabins which can be used as Site office, Security Guard cabin, Portable
                Toilets, Container Cabins, Accommodation Cabins, Shipping Container Office, Storage
                Cabins, E-House, Bunkhouse, Container Homes and other Modular Buildings. Our highly
                skilled staff can meet virtually any reasonable request – and we take pride in the
                high quality of our cabins. From inquiry to delivery, you will receive top quality
                service, and we guarantee that no matter how complex your specification we will
                deliver you the same build priority as a more conventional project. We love
                challenges – and we don’t delay when it comes to delivery. Our products/structures
                are engineered using state of the art equipment and technology, ensuring maximum
                longevity and low total life costs for our clients. We hope that you will find this
                site informative, and we would welcome the opportunity to discuss any inquiry you may
                have.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Secondary Showcase Slider (5 exact archived slides) */}
      <section
        aria-label="What We Manufacture"
        className="relative h-[440px] sm:h-[500px] lg:h-[540px] w-full overflow-hidden bg-[#06163A]"
      >
        {SHOWCASE_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== showcaseIndex}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === showcaseIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0" style={{ backgroundColor: slide.overlay }} />
          </div>
        ))}

        <div className="relative z-20 mx-auto flex h-full max-w-[1140px] items-center justify-center px-6 text-center">
          <div key={activeShowcase.id} className="max-w-3xl ms-slide-up">
            <h2 className="text-[28px] sm:text-[40px] lg:text-[46px] font-medium text-white leading-tight">
              {activeShowcase.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/90">{activeShowcase.description}</p>
            <a
              href={activeShowcase.buttonPath}
              onClick={(e) => navClick(e, activeShowcase.buttonPath)}
              className="mt-7 inline-block bg-[#FF5E14] px-8 py-3 text-sm sm:text-base font-medium text-white transition-colors hover:bg-white hover:text-[#06163A]"
            >
              {activeShowcase.buttonText}
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setShowcaseIndex((i) => (i - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length)
          }
          aria-label="Previous showcase slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center bg-black/30 text-white transition-colors hover:bg-[#FF5E14] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setShowcaseIndex((i) => (i + 1) % SHOWCASE_SLIDES.length)}
          aria-label="Next showcase slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center bg-black/30 text-white transition-colors hover:bg-[#FF5E14] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </section>

      {/* 6. Dream Big / Inspire the World + Let's Grow Together */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-[22px] font-normal text-[#FF5E14]">Dream Big</p>
              <h2 className="mt-1 text-[34px] sm:text-[42px] font-light text-[#06163A]">
                Inspire the World
              </h2>
              <p className="mt-3 text-[15px] text-[#7A7A7A]">
                {SITE_INFO.tagline}
              </p>
              <ul className="mt-8 space-y-4">
                {DREAM_BIG_POINTS.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-[16px] text-[#54595F]">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center bg-[#FF5E14] text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[#F5F6F7] p-8 sm:p-10 border-l-4 border-[#FF5E14]">
              <h2 className="text-[26px] sm:text-[30px] font-medium text-[#06163A]">
                Let&apos;s Grow Together
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#7A7A7A]">
                Join our award-winning team, and enjoy a creative, dynamic and inclusive culture
                focused on one goal.
              </p>
              <a
                href="/our-team/"
                onClick={(e) => navClick(e, '/our-team/')}
                className="mt-6 inline-block bg-[#FF5E14] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#06163A]"
              >
                See Our Team
              </a>
            </div>
          </div>

          {/* 3 Feature Icon Boxes */}
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {FEATURE_BOXES.map((box) => (
              <div
                key={box.id}
                className="border border-gray-200 bg-white p-7 transition-shadow hover:shadow-lg"
              >
                <div className="mb-4">{renderFeatureIcon(box.icon)}</div>
                <h3 className="text-[19px] font-medium uppercase text-[#06163A]">{box.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#7A7A7A]">
                  {box.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DELIVERING INNOVATION / Sustainability Goals (original pic5.jpg bg + #288B16 accent) */}
      <section className="relative py-24 overflow-hidden bg-[#06163A]">
        <img
          src="/assets/images/pic5.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[#020D26]/65" />
        <div className="relative z-10 mx-auto max-w-[1140px] px-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#FF5E14]">
            DELIVERING INNOVATION
          </p>
          <h2 className="mt-2 text-[34px] sm:text-[45px] font-light text-white">
            Sustainability Goals
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[18px] sm:text-[22px] font-light text-white/95">
            We are focused on building a long-term, sustainable business.
          </p>
          <a
            href="/sustainability/"
            onClick={(e) => navClick(e, '/sustainability/')}
            className="mt-8 inline-block bg-[#288B16] px-8 py-3.5 text-sm sm:text-base font-medium text-white transition-colors hover:bg-white hover:text-[#288B16]"
          >
            Our Responsibility
          </a>
        </div>
      </section>

      {/* 8. CASE STUDIES */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="mb-12 text-center">
            <h2 className="text-[34px] sm:text-[45px] font-light uppercase text-[#06163A]">
              CASE STUDIES
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[16px] text-[#7A7A7A]">
              You will find yourself working in a true partnership that results in an incredible
              experience, and an end product that is better than you first imagined.
            </p>
            <div className="mx-auto mt-4 h-1 w-16 bg-[#FF5E14]" />
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="flex flex-col bg-white border border-gray-200 shadow-sm transition-shadow hover:shadow-lg group"
              >
                <a
                  href={cs.path}
                  onClick={(e) => navClick(e, cs.path)}
                  className="block overflow-hidden"
                >
                  <img
                    src={cs.image}
                    alt={cs.alt}
                    className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[19px] font-medium leading-snug text-[#06163A]">
                    <a
                      href={cs.path}
                      onClick={(e) => navClick(e, cs.path)}
                      className="transition-colors hover:text-[#FF5E14]"
                    >
                      {cs.title}
                    </a>
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#7A7A7A]">{cs.excerpt}</p>
                  <a
                    href={cs.path}
                    onClick={(e) => navClick(e, cs.path)}
                    className="mt-4 inline-block text-sm font-medium text-[#FF5E14] transition-colors hover:text-[#06163A]"
                  >
                    Read More »
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="bg-[#06163A] py-20 text-white">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="mb-10 text-center">
            <h2 className="text-[34px] sm:text-[45px] font-light uppercase text-white">
              TESTIMONIALS
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 bg-[#FF5E14]" />
          </div>

          <div className="relative mx-auto max-w-3xl text-center">
            <div key={TESTIMONIALS[testIndex].id} className="min-h-[190px] ms-fade-in">
              <p className="text-[17px] sm:text-[19px] font-light leading-relaxed italic text-white/95">
                {TESTIMONIALS[testIndex].quote}
              </p>
              <div className="mt-6">
                <p className="text-[18px] font-medium text-[#FF5E14]">
                  {TESTIMONIALS[testIndex].name}
                </p>
                {TESTIMONIALS[testIndex].role && (
                  <p className="text-sm text-[#C1CDE5]">{TESTIMONIALS[testIndex].role}</p>
                )}
                {TESTIMONIALS[testIndex].company && (
                  <p className="text-sm font-medium text-white">
                    {TESTIMONIALS[testIndex].company}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setTestIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:border-[#FF5E14] hover:bg-[#FF5E14] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTestIndex(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    className={`h-2.5 w-2.5 rounded-full transition-colors cursor-pointer ${
                      idx === testIndex ? 'bg-[#FF5E14]' : 'bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setTestIndex((i) => (i + 1) % TESTIMONIALS.length)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:border-[#FF5E14] hover:bg-[#FF5E14] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CLIENTS (29 exact recovered client logos in exact original order) */}
      <section className="bg-white py-16 border-b border-gray-100 overflow-hidden">
        <div className="mx-auto max-w-[1140px] px-4 mb-10 text-center">
          <h2 className="text-[34px] sm:text-[45px] font-light uppercase text-[#06163A]">
            CLIENTS
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 bg-[#FF5E14]" />
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="ms-marquee-track items-center gap-10 px-5">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <div
                key={`${logo.src}-${idx}`}
                className="flex h-20 w-36 shrink-0 items-center justify-center border border-gray-100 bg-white p-2"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  className="max-h-14 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWS */}
      <section className="bg-[#F5F6F7] py-20">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="mb-12 text-center">
            <h2 className="text-[34px] sm:text-[45px] font-light uppercase text-[#06163A]">
              NEWS
            </h2>
            <p className="mt-2 text-[#7A7A7A]">News from around the world of industry selected by us.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {NEWS_ARTICLES.map((art) => (
              <article
                key={art.id}
                className="flex flex-col bg-white border border-gray-200 shadow-sm transition-shadow hover:shadow-lg group"
              >
                <a
                  href={art.path}
                  onClick={(e) => navClick(e, art.path)}
                  className="block overflow-hidden"
                >
                  <img
                    src={art.image}
                    alt={art.alt}
                    className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[18px] font-medium leading-snug text-[#06163A]">
                    <a
                      href={art.path}
                      onClick={(e) => navClick(e, art.path)}
                      className="transition-colors hover:text-[#FF5E14]"
                    >
                      {art.title}
                    </a>
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#7A7A7A]">{art.excerpt}</p>
                  <a
                    href={art.path}
                    onClick={(e) => navClick(e, art.path)}
                    className="mt-4 inline-block text-sm font-medium text-[#FF5E14] transition-colors hover:text-[#06163A]"
                  >
                    Read More »
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Pre-Footer 3-Card Contact Strip (exact original icons & text) */}
      <section className="bg-white py-16 border-t border-gray-200">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Card 1 */}
            <div className="flex flex-col items-start border border-gray-200 p-7">
              <img
                src="/assets/images/New-Project-3-1.png"
                alt=""
                aria-hidden="true"
                className="h-12 w-12 object-contain mb-4"
              />
              <h3 className="text-[19px] font-medium text-[#06163A]">
                Keep up to date — Get e-mail updates
              </h3>
              <p className="mt-2 flex-1 text-sm text-[#7A7A7A]">
                Working from home meant we could vary snack and coffee breaks.
              </p>
              <button
                type="button"
                onClick={() => {
                  setNewsletterOpen(true);
                  setNewsletterError('');
                  setNewsletterStatus('idle');
                }}
                className="mt-5 inline-block bg-[#FF5E14] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#06163A] cursor-pointer"
              >
                Sign me up!
              </button>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col items-start border border-gray-200 p-7">
              <img
                src="/assets/images/New-Project-4.png"
                alt=""
                aria-hidden="true"
                className="h-12 w-12 object-contain mb-4"
              />
              <h3 className="text-[19px] font-medium text-[#06163A]">Our offices</h3>
              <p className="mt-2 flex-1 text-sm text-[#7A7A7A]">
                View our locations around the world and find contact details for your nearest
                office.
              </p>
              <a
                href="/contact-us/"
                onClick={(e) => navClick(e, '/contact-us/')}
                className="mt-5 inline-block bg-[#FF5E14] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#06163A]"
              >
                Locate the Nearest Office
              </a>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col items-start border border-gray-200 p-7">
              <img
                src="/assets/images/New-Project-6.png"
                alt=""
                aria-hidden="true"
                className="h-12 w-12 object-contain mb-4"
              />
              <h3 className="text-[19px] font-medium text-[#06163A]">Drop a line</h3>
              <p className="mt-2 flex-1 text-sm text-[#7A7A7A]">
                You may contact us by filling in this form any time you need professional support.
              </p>
              <a
                href="/contact-us/"
                onClick={(e) => navClick(e, '/contact-us/')}
                className="mt-5 inline-block bg-[#FF5E14] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#06163A]"
              >
                Fill Our Form
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Sign-Up Modal (Netlify Forms: newsletter-subscription) */}
      {newsletterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ms-newsletter-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setNewsletterOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020D26]/70 p-4"
        >
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setNewsletterOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 text-[#54595F] hover:text-[#FF5E14] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 id="ms-newsletter-title" className="pr-8 text-xl font-medium text-[#06163A]">
              Keep up to date — Get e-mail updates
            </h2>
            <p className="mt-2 text-sm text-[#7A7A7A]">
              Enter your email address below. Fields marked with <span className="text-[#FF5E14]">*</span> are required.
            </p>
            <form
              name="newsletter-subscription"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-5 space-y-4"
            >
              <input type="hidden" name="form-name" value="newsletter-subscription" />
              <div className="hidden" aria-hidden="true">
                <label htmlFor="ms-nl-bot-field">
                  Don&apos;t fill this out if you&apos;re human:
                  <input
                    id="ms-nl-bot-field"
                    name="bot-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={newsletterBotField}
                    onChange={(e) => setNewsletterBotField(e.target.value)}
                  />
                </label>
              </div>

              <div>
                <label htmlFor="ms-nl-email" className="mb-1 block text-sm font-medium text-[#06163A]">
                  Email Address <span className="text-[#FF5E14]" aria-hidden="true">*</span>
                </label>
                <input
                  id="ms-nl-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-required="true"
                  aria-invalid={Boolean(newsletterError)}
                  aria-describedby={newsletterError ? 'ms-nl-email-err' : undefined}
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setNewsletterError('');
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="you@company.com"
                  className={`w-full border px-4 py-2.5 text-sm text-[#020D26] outline-none focus:border-[#FF5E14] ${
                    newsletterError ? 'border-red-600 bg-red-50/40' : 'border-[#D2D2D2]'
                  }`}
                />
                {newsletterError && (
                  <p id="ms-nl-email-err" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {newsletterError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={newsletterSubmitting}
                aria-busy={newsletterSubmitting}
                className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5E14] py-3 text-sm font-medium uppercase text-white transition-colors hover:bg-[#06163A] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {newsletterSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Sign me up!'
                )}
              </button>
              {newsletterStatus === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2 border border-[#288B16]/40 bg-green-50 p-3.5 text-xs text-[#1c5f0f]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#288B16]" />
                  <p>Thank you for subscribing! Your email address has been registered successfully.</p>
                </div>
              )}
              {newsletterStatus === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2 border border-red-300 bg-red-50 p-3.5 text-xs text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                  <p>Unable to complete your subscription. Please try again.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
