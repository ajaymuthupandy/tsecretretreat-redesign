"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const whatsapp = "https://api.whatsapp.com/send?phone=6281338682100";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Programs", "#programs"],
  ["Testimonials", "#testimonials"],
  ["Journal", "#journal"],
  ["Contact", "#contact"],
];

const services = [
  {
    name: "Purification",
    image: "/images/purification.webp",
    alt: "Balinese purification ritual at a holy water temple",
    description:
      "Cleanse negative energies and prepare body, mind and spirit for deeper practice.",
  },
  {
    name: "Yoga",
    image: "/images/yoga.webp",
    alt: "A mindful yoga practice",
    description:
      "Unite breath and movement through mindful practice that restores balance, strength and awareness.",
  },
  {
    name: "Deep Meditation",
    image: "/images/meditation.webp",
    alt: "Alessandro guiding deep meditation in Bali",
    description:
      "Guide the flow of prana, settle the mind and reconnect with a steady inner awareness.",
  },
  {
    name: "Melukat",
    image: "/images/melukat.webp",
    alt: "Traditional Melukat water purification",
    description:
      "Release emotional and energetic blockages through sacred Balinese holy water and prayer.",
  },
  {
    name: "Tridatu",
    image: "/images/journal-melukat.webp",
    alt: "A Balinese spiritual blessing ceremony",
    description:
      "A spiritual journey combining purification, meditation, yoga and guided cultural experiences in Bali.",
  },
];

const programs = [
  {
    title: "Consultation",
    duration: "30 minutes",
    description: "Understand your needs and choose the most supportive path.",
  },
  {
    title: "Guided Meditation",
    duration: "45 minutes",
    description: "Total relaxation for body and mind with personal guidance.",
  },
  {
    title: "Hypnotic Therapy",
    duration: "2–3 hours",
    description: "A focused therapy session to release negative emotions.",
  },
  {
    title: "Private Meditation",
    duration: "45 minutes",
    description: "A private session personalized around your intention.",
  },
  {
    title: "Group Meditation",
    duration: "45 minutes · Minimum 2 people",
    description: "A shared guided practice for friends, couples or small groups.",
  },
  {
    title: "Consultation + Meditation",
    duration: "80 minutes",
    description: "A private consultation followed by guided meditation.",
  },
];

const testimonials = [
  {
    quote:
      "This therapy really helped me to heal. I am much calmer, at peace, and more honest with myself.",
    name: "Maura Azizah",
  },
  {
    quote:
      "My progress is very good. I am much calmer in living my life and increasingly accept myself with happiness.",
    name: "Priscilla Dwi",
  },
  {
    quote:
      "After several sessions with Alessandro in Bali, I found the strength to face life with serenity.",
    name: "Manuel Calamani",
  },
];

const articles = [
  {
    title: "Deep Relaxation for the Mind & Body",
    image: "/images/journal-relaxation.webp",
    summary: "A guided meditation practice for releasing stress and mental exhaustion.",
    content: [
      "Guided meditation gives the mind a clear place to rest. Gentle direction helps you release tension without forcing the experience.",
      "A regular practice can create space for steadier breathing, emotional clarity and a more relaxed body.",
    ],
  },
  {
    title: "Discover Inner Peace: Meditation Training in Bali",
    image: "/images/journal-meditation.webp",
    summary: "Learn meditation within Bali’s deeply rooted spiritual traditions.",
    content: [
      "Bali offers a meaningful setting for meditation, with living spiritual traditions and a natural rhythm that encourages reflection.",
      "Personal training helps you build a practice that feels approachable, consistent and connected to your own intention.",
    ],
  },
  {
    title: "A Balinese Ritual to Restore Spiritual Well-being",
    image: "/images/journal-melukat.webp",
    summary: "Understand the purpose and meaning of the Melukat water ritual.",
    content: [
      "Melukat is a sacred Balinese purification ritual using holy water and prayer to cleanse emotional and energetic blockages.",
      "The ceremony offers an intentional moment to release negativity, restore clarity and reconnect with your spiritual foundation.",
    ],
  },
];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={direction === "left" ? "icon icon-left" : "icon"}
    >
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="icon">
      <path d="M6 18 18 6M8 6h10v10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="icon">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="icon">
      <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ContactIcon({ type }: { type: "phone" | "mail" | "pin" }) {
  const paths = {
    phone: "M7 3H4.5A1.5 1.5 0 0 0 3 4.6C3.4 13.4 10.6 20.6 19.4 21a1.5 1.5 0 0 0 1.6-1.5V17l-4-1-1.2 2a15.2 15.2 0 0 1-9.8-9.8L8 7 7 3Z",
    mail: "M3 5h18v14H3V5Zm1 1 8 7 8-7",
    pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-8 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="icon">
      <path d={paths[type]} stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`reveal-flow ${className}`}
      initial={reduced ? false : { opacity: 0, transform: "translateY(28px) scale(0.985)" }}
      whileInView={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ScrollJourney() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });
  const smoothTransform = useMotionTemplate`scaleX(${smoothProgress})`;
  const directTransform = useMotionTemplate`scaleX(${scrollYProgress})`;
  return (
    <motion.div
      className="scroll-journey"
      aria-hidden="true"
      style={{ transform: reduced ? directTransform : smoothTransform }}
    />
  );
}

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 24 });
  const scale = useSpring(rawScale, { stiffness: 180, damping: 24 });
  const transform = useMotionTemplate`perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rawX.set(y * -6);
    rawY.set(x * 6);
    rawScale.set(1.015);
  }

  function resetTilt() {
    rawX.set(0);
    rawY.set(0);
    rawScale.set(1);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transform: reduced ? "none" : transform }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Tsecretretreat home">
          <Image src="/images/logo.png" alt="Tsecretretreat" width={394} height={82} priority />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
        <ScrollJourney />
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, transform: "translateY(-12px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-12px)" }}
            transition={{ duration: 0.25 }}
          >
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
                <Arrow />
              </a>
            ))}
            <a href={whatsapp} target="_blank" rel="noreferrer" className="button button-gold">
              Begin a conversation <ArrowUpRight />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a href="#home" className="footer-brand" aria-label="Back to home">
          <Image src="/images/footer-mark.png" alt="" width={70} height={83} />
          <span>Tsecretretreat</span>
        </a>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.slice(1, 7).map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="footer-contact">
          <a href="tel:+623612102000">(0361) 2102000</a>
          <a href="mailto:aatmaretreat@gmail.com">aatmaretreat@gmail.com</a>
          <a href={whatsapp} target="_blank" rel="noreferrer">
            WhatsApp <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Gianyar, Bali</span>
        <span>© 2026 Tsecretretreat. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [activeService, setActiveService] = useState(0);
  const [serviceColumns, setServiceColumns] = useState(3);
  const [servicePinned, setServicePinned] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeArticle, setActiveArticle] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const servicesSectionRef = useRef<HTMLElement>(null);
  const serviceTrackRef = useRef<HTMLDivElement>(null);
  const serviceTriggerRef = useRef<ScrollTrigger | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const haloRotate = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const imageTransform = useMotionTemplate`translateY(${imageY}px) scale(${imageScale})`;
  const haloTransform = useMotionTemplate`rotate(${haloRotate}deg)`;

  useEffect(() => {
    const updateColumns = () => {
      const columns = window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3;
      setServiceColumns(columns);
      setActiveService((current) => Math.min(current, services.length - columns));
    };
    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  useEffect(() => {
    const section = servicesSectionRef.current;
    const track = serviceTrackRef.current;
    if (!section || !track) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 1100px) and (prefers-reduced-motion: no-preference)", () => {
      setServicePinned(true);
      let cancelled = false;
      const getDistance = () => Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth ?? 0));
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 80px",
          end: () => `+=${getDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.25,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.round(self.progress * (services.length - 3));
            setActiveService((current) => (current === next ? current : next));
          },
        },
      });
      serviceTriggerRef.current = tween.scrollTrigger ?? null;
      const refresh = () => {
        if (!cancelled) ScrollTrigger.refresh();
      };
      document.fonts.ready.then(refresh);
      window.addEventListener("load", refresh);
      refresh();

      return () => {
        cancelled = true;
        window.removeEventListener("load", refresh);
        serviceTriggerRef.current = null;
        setServicePinned(false);
        setActiveService(0);
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => media.revert();
  }, []);

  useEffect(() => {
    if (activeArticle === null) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus();
    };
  }, [activeArticle]);

  const maxServiceIndex = services.length - serviceColumns;
  const serviceX = `calc(-${activeService * (100 / serviceColumns)}% - ${activeService * (16 / serviceColumns)}px)`;

  function goToService(index: number) {
    const trigger = serviceTriggerRef.current;
    if (servicePinned && trigger) {
      setActiveService(index);
      const progress = maxServiceIndex === 0 ? 0 : index / maxServiceIndex;
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * progress,
        behavior: reduced ? "auto" : "smooth",
      });
      return;
    }
    setActiveService(index);
  }

  function moveService(direction: number) {
    const target = direction > 0
      ? activeService >= maxServiceIndex ? 0 : activeService + 1
      : activeService <= 0 ? maxServiceIndex : activeService - 1;
    goToService(target);
  }

  function moveTestimonial(direction: number) {
    setActiveTestimonial((current) =>
      (current + direction + testimonials.length) % testimonials.length,
    );
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <section ref={heroRef} id="home" className="frame hero-section">
          <div className="section-inner hero-layout">
            <motion.div
              className="hero-copy"
              initial={reduced ? false : { opacity: 0, transform: "translateY(24px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1>
                Where intuition meets <em>inner peace.</em>
              </h1>
              <p>
                Personal meditation, emotional healing and energy mastery in a holistic Bali sanctuary.
              </p>
              <div className="hero-actions">
                <a href="#services" className="button button-gold">
                  Explore our practices <Arrow />
                </a>
                <a href="#contact" className="text-link">
                  Begin your journey <ArrowUpRight />
                </a>
              </div>
              <div className="hero-practices" aria-label="Available practices">
                <span>Meditation</span>
                <span>Emotional healing</span>
                <span>Energy mastery</span>
              </div>
            </motion.div>
            <div className="hero-visual">
              <motion.div
                className="hero-halo"
                style={{ transform: reduced ? "none" : haloTransform }}
                aria-hidden="true"
              />
              <TiltCard className="hero-tilt">
                <motion.div
                  className="hero-photo-motion"
                  style={{ transform: reduced ? "none" : imageTransform }}
                >
                  <div className="hero-photo-frame">
                    <Image
                      src="/images/purification.webp"
                      alt="Balinese holy water purification ritual"
                      fill
                      priority
                      sizes="(max-width: 767px) 180vw, 85vw"
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              </TiltCard>
              <div className="hero-seal" aria-hidden="true">
                <Image src="/images/footer-mark.png" alt="" width={74} height={74} />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="frame about-section">
          <div className="section-inner about-layout">
            <Reveal className="about-copy">
              <h2>A sanctuary for your whole being.</h2>
              <p>
                Tsecretretreat guides you toward inner peace, emotional clarity and energetic transformation through personalized experiences in Bali.
              </p>
              <div className="offering-list">
                <span>Meditation guidance</span>
                <span>Emotional healing</span>
                <span>Intuition activation</span>
                <span>Energy mastery</span>
                <span>Spiritual rituals</span>
                <span>Yoga & breathwork</span>
              </div>
            </Reveal>
            <Reveal className="about-mosaic" delay={0.08}>
              <div className="about-main-image">
                <Image
                  src="/images/about.png"
                  alt="Meditation and purification experiences at Tsecretretreat"
                  fill
                  sizes="(max-width: 767px) 90vw, 52vw"
                  className="object-contain"
                />
              </div>
              <div className="about-secondary-image">
                <Image
                  src="/images/meditation.webp"
                  alt="Deep meditation guidance"
                  fill
                  sizes="(max-width: 767px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="about-brand-tile">
                <Image src="/images/footer-mark.png" alt="" width={130} height={130} />
                <p>Nurture body, mind and spirit.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section ref={servicesSectionRef} id="services" className="frame services-section">
          <div className="section-inner services-layout">
            <Reveal className="service-slider-heading">
              <h2>Choose the practice that meets you.</h2>
              <div className="slider-controls">
                <button type="button" aria-label="Previous services" onClick={() => moveService(-1)}>
                  <Arrow direction="left" />
                </button>
                <div className="slider-dots" aria-label="Choose a service slide">
                  {services.slice(0, maxServiceIndex + 1).map((service, index) => (
                    <button
                      type="button"
                      key={service.name}
                      className={index === activeService ? "active" : ""}
                      aria-label={`Go to service slide ${index + 1}`}
                      aria-pressed={index === activeService}
                      onClick={() => goToService(index)}
                    />
                  ))}
                </div>
                <button type="button" aria-label="Next services" onClick={() => moveService(1)}>
                  <Arrow />
                </button>
              </div>
            </Reveal>
            <Reveal className="service-slider" delay={0.08}>
              <motion.div
                ref={serviceTrackRef}
                className="service-track"
                role="region"
                aria-roledescription="carousel"
                aria-label="Our services"
                drag={servicePinned ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.06}
                animate={servicePinned ? undefined : { x: serviceX }}
                transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) moveService(1);
                  if (info.offset.x > 70) moveService(-1);
                }}
              >
                {services.map((service) => (
                  <article className="service-slide" key={service.name}>
                    <div className="service-slide-image">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 767px) 100vw, 45vw"
                        className="object-cover"
                       
                      />
                    </div>
                    <div className="service-slide-copy">
                      <h3>{service.name}</h3>
                      <p>{service.description}</p>
                      <a href="#contact" className="text-link">
                        Choose this practice <ArrowUpRight />
                      </a>
                    </div>
                  </article>
                ))}
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section id="programs" className="frame programs-section">
          <div className="section-inner programs-layout">
            <Reveal className="programs-heading">
              <h2>Personal sessions, shaped around you.</h2>
            </Reveal>
            <div className="program-grid">
              {programs.map((program, index) => (
                <Reveal key={program.title} delay={Math.min(index * 0.035, 0.15)}>
                  <a href="#contact" className="program-card">
                    <div>
                      <h3>{program.title}</h3>
                      <span>{program.duration}</span>
                    </div>
                    <p>{program.description}</p>
                    <span className="program-arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="frame testimonials-section">
          <div className="section-inner testimonial-slider-layout">
            <Reveal className="testimonial-slider-heading">
              <h2>Experiences shared with an open heart.</h2>
              <div className="slider-controls">
                <button type="button" aria-label="Previous testimonial" onClick={() => moveTestimonial(-1)}>
                  <Arrow direction="left" />
                </button>
                <div className="slider-dots" aria-label="Choose a testimonial">
                  {testimonials.map((testimonial, index) => (
                    <button
                      type="button"
                      key={testimonial.name}
                      className={index === activeTestimonial ? "active" : ""}
                      aria-label={`Show testimonial from ${testimonial.name}`}
                      aria-pressed={index === activeTestimonial}
                      onClick={() => setActiveTestimonial(index)}
                    />
                  ))}
                </div>
                <button type="button" aria-label="Next testimonial" onClick={() => moveTestimonial(1)}>
                  <Arrow />
                </button>
              </div>
            </Reveal>
            <Reveal className="testimonial-slider" delay={0.08}>
              <motion.div
                className="testimonial-track"
                role="region"
                aria-roledescription="carousel"
                aria-label="Guest testimonials"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.06}
                animate={{ x: `-${activeTestimonial * 100}%` }}
                transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) moveTestimonial(1);
                  if (info.offset.x > 70) moveTestimonial(-1);
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <figure
                    className="testimonial-slide"
                    key={testimonial.name}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${testimonials.length}`}
                  >
                    <div className="testimonial-slide-image">
                      <Image
                        src={[
                          "/images/journal-relaxation.webp",
                          "/images/journal-meditation.webp",
                          "/images/journal-melukat.webp",
                        ][index]}
                        alt=""
                        fill
                        sizes="(max-width: 767px) 100vw, 75vw"
                        className="object-cover"
                       
                      />
                    </div>
                    <div className="testimonial-slide-copy">
                      <blockquote>“{testimonial.quote}”</blockquote>
                      <figcaption>
                        <Image
                          src={`/images/profile-${index + 1}.png`}
                          alt=""
                          width={64}
                          height={64}
                        />
                        <span>{testimonial.name}</span>
                      </figcaption>
                    </div>
                  </figure>
                ))}
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section id="journal" className="frame journal-section">
          <div className="section-inner journal-layout">
            <Reveal>
              <h2>Notes for your inward journey.</h2>
            </Reveal>
            <div className="journal-grid">
              {articles.map((article, index) => (
                <Reveal key={article.title} delay={index * 0.05}>
                  <button type="button" className="journal-card" onClick={() => setActiveArticle(index)}>
                    <span className="journal-image">
                      <Image
                        src={article.image}
                        alt=""
                        fill
                        sizes="(max-width: 767px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </span>
                    <span className="journal-card-copy">
                      <h3>{article.title}</h3>
                      <p>{article.summary}</p>
                      <span className="text-link">
                        Read reflection <ArrowUpRight />
                      </span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-frame">
          <div className="contact-intro">
            <div>
              <h2>Ready to reconnect with your inner peace?</h2>
              <p>Let that step begin here.</p>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="button button-dark">
                Join via WhatsApp <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="contact-details">
            <a href="tel:+623612102000">
              <ContactIcon type="phone" />
              <span>(0361) 2102000</span>
            </a>
            <a href="mailto:aatmaretreat@gmail.com">
              <ContactIcon type="mail" />
              <span>aatmaretreat@gmail.com</span>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Jl.+Padatkarya+GSM+Kauh+No.12,+Pering,+Blahbatuh,+Gianyar,+Bali+80581"
              target="_blank"
              rel="noreferrer"
            >
              <ContactIcon type="pin" />
              <span>Jl. Padatkarya GSM Kauh No.12, Pering, Blahbatuh, Gianyar, Bali 80581</span>
            </a>
          </div>
          <div className="contact-image">
            <Image
              src="/images/journal-melukat.webp"
              alt="A traditional Balinese blessing"
              fill
              sizes="(max-width: 767px) 160vw, 75vw"
              className="object-cover"
            />
          </div>
        </section>
      </main>
      <Footer />

      <AnimatePresence>
        {activeArticle !== null && (
          <motion.div
            className="dialog-backdrop"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveArticle(null);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="article-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="article-title"
              initial={{ opacity: 0, transform: "translateY(18px) scale(0.98)" }}
              animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
              exit={{ opacity: 0, transform: "translateY(12px) scale(0.98)" }}
              transition={{ duration: 0.28 }}
            >
              <button
                ref={closeButtonRef}
                type="button"
                className="dialog-close"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
              >
                <CloseIcon />
              </button>
              <h2 id="article-title">{articles[activeArticle].title}</h2>
              {articles[activeArticle].content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <a href="#contact" className="button button-dark" onClick={() => setActiveArticle(null)}>
                Explore a session <Arrow />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
