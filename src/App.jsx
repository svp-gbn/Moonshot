import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
  Droplets,
  Sprout,
  Atom,
  Leaf,
  Wind,
  ArrowRight,
  ArrowDown,
  Globe2,
  Sun,
  CircleDot,
} from 'lucide-react';

/* ---------- Reusable motion helpers ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Reveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ---------- Nav ---------- */
const Nav = () => (
  <header className="fixed top-0 inset-x-0 z-50">
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <div className="mt-5 flex items-center justify-between rounded-full border border-moss-700/10 bg-sand-50/70 backdrop-blur-md px-5 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-moss-500 text-sand-50">
            <span className="absolute inset-0 rounded-full bg-moss-400 animate-pulse-slow opacity-60" />
            <Sprout className="relative h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="font-display text-[15px] tracking-tight text-moss-700">
            Living Soil <span className="text-moss-400">Systems</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-9 text-[13px] text-moss-700/80">
          <a href="#crisis" className="hover:text-moss-700 transition">The Crisis</a>
          <a href="#solution" className="hover:text-moss-700 transition">Technology</a>
          <a href="#process" className="hover:text-moss-700 transition">Process</a>
          <a href="#impact" className="hover:text-moss-700 transition">Impact</a>
        </nav>
        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-moss-700 px-4 py-2 text-[13px] text-sand-50 hover:bg-moss-600 transition"
        >
          Pilot a project <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  </header>
);

/* ---------- Hero ---------- */
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const greenWidth = useTransform(scrollYProgress, [0, 1], ['50%', '85%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] pt-32 pb-20 overflow-hidden">
      {/* Split background */}
      <div className="absolute inset-0 -z-10">
        {/* sand */}
        <div className="absolute inset-0 bg-gradient-to-br from-sand-50 via-sand-100 to-sand-200" />
        {/* green sweep */}
        <motion.div
          style={{ width: greenWidth }}
          className="absolute inset-y-0 right-0 bg-gradient-to-bl from-moss-700 via-moss-500 to-moss-300"
        >
          <div className="absolute inset-0 dot-grid opacity-20 mix-blend-overlay" />
        </motion.div>
        {/* horizon glow */}
        <div className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-moss-400/40 to-transparent" />
        {/* sun */}
        <motion.div
          style={{ y }}
          className="absolute right-[10%] top-[18%] h-44 w-44 rounded-full bg-gradient-to-br from-sand-100 to-sand-300 blur-2xl opacity-80"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div style={{ opacity }} className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-moss-700/15 bg-sand-50/60 backdrop-blur px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-moss-700">
                <CircleDot className="h-3 w-3 text-moss-400" /> Bioengineered Soil · Est. 2024
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-6 font-display text-[44px] leading-[1.02] sm:text-6xl lg:text-[78px] tracking-[-0.025em] text-balance text-moss-900">
                Instead of bringing soil to the desert, <em className="not-italic gradient-text">we grow soil inside the desert.</em>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-7 max-w-xl text-lg text-moss-700/80 leading-relaxed">
                Turning desert sand into fertile soil using bioengineered materials.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#solution"
                  className="group inline-flex items-center gap-2 rounded-full bg-moss-700 px-6 py-3.5 text-[14px] text-sand-50 hover:bg-moss-600 transition shadow-[0_8px_30px_-10px_rgba(31,58,24,0.5)]"
                >
                  Discover the Technology
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a
                  href="#process"
                  className="inline-flex items-center gap-2 rounded-full border border-moss-700/20 px-6 py-3.5 text-[14px] text-moss-700 hover:bg-sand-50/60 transition"
                >
                  See how it works
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: layered illustration */}
          <div className="lg:col-span-5 relative h-[420px] sm:h-[520px]">
            <HeroIllustration />
          </div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-moss-700/60"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};

const HeroIllustration = () => (
  <div className="relative h-full w-full">
    {/* concentric rings */}
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <div className="relative h-[420px] w-[420px] max-w-full max-h-full">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute inset-0 m-auto rounded-full border border-moss-200/40"
            style={{
              width: `${100 - i * 18}%`,
              height: `${100 - i * 18}%`,
              top: 0, left: 0, right: 0, bottom: 0,
            }}
          />
        ))}
        {/* core orb */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[28%] rounded-full bg-gradient-to-br from-moss-200 via-hydro-200 to-moss-400 shadow-[inset_0_0_60px_rgba(31,58,24,0.3),0_30px_80px_-20px_rgba(31,58,24,0.45)]"
        >
          <div className="absolute inset-0 rounded-full opacity-50 mix-blend-overlay"
            style={{
              backgroundImage:
                'radial-gradient(circle at 30% 30%, #FBF7F1 0%, transparent 35%), radial-gradient(circle at 70% 60%, #1F3A18 0%, transparent 40%)',
            }}
          />
        </motion.div>

        {/* orbiting particles */}
        {[
          { icon: Droplets, angle: 20, color: 'text-hydro-400', label: 'H₂O' },
          { icon: Atom, angle: 140, color: 'text-moss-500', label: 'N₂' },
          { icon: Leaf, angle: 250, color: 'text-moss-700', label: 'C' },
        ].map(({ icon: Icon, angle, color, label }, idx) => (
          <motion.div
            key={idx}
            animate={{ rotate: [angle, angle + 360] }}
            transition={{ duration: 28 + idx * 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0"
            style={{ transformOrigin: 'center' }}
          >
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2"
              style={{ transform: `translate(-50%, -50%) translateY(-180px)` }}
            >
              <motion.div
                animate={{ rotate: -angle, y: [0, -8, 0] }}
                transition={{ rotate: { duration: 28 + idx * 4, repeat: Infinity, ease: 'linear' }, y: { duration: 4, repeat: Infinity } }}
                className={`flex items-center gap-2 rounded-full bg-sand-50 border border-moss-700/10 px-3 py-1.5 shadow-md ${color}`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="text-[10px] tracking-wider text-moss-700">{label}</span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </div>
);

/* ---------- Crisis ---------- */
const Crisis = () => (
  <section id="crisis" className="relative bg-earth-900 text-sand-100 py-32 overflow-hidden">
    <div className="absolute inset-0 grain" />
    <div className="absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, transparent 0 80px, rgba(220,194,152,0.4) 80px 81px)',
      }}
    />
    <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
      <Reveal>
        <span className="text-[11px] uppercase tracking-[0.3em] text-sand-300/70">01 — The Reality</span>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight text-balance leading-[1.05] max-w-4xl">
          The <span className="text-sand-300">Crisis</span> beneath our feet.
        </h2>
      </Reveal>

      <div className="mt-20 grid lg:grid-cols-12 gap-12 items-start">
        <Reveal delay={2} className="lg:col-span-5">
          <p className="text-lg lg:text-xl text-sand-200/85 leading-relaxed">
            Over <span className="text-sand-50 font-medium">30% of Earth's land</span> is degraded.
            Desertification is spreading rapidly. Traditional farming drains our water, depends on
            soil that deserts don't have, and is vulnerable to a changing climate.
          </p>
          <p className="mt-6 text-sand-300/70 leading-relaxed">
            We are trying to grow food on land that is getting worse every year.
          </p>
        </Reveal>

        <div className="lg:col-span-7 grid sm:grid-cols-3 gap-px bg-sand-300/15 border border-sand-300/15 rounded-2xl overflow-hidden">
          {[
            { stat: '30%', label: 'of land degraded globally' },
            { stat: '12M', label: 'hectares lost annually' },
            { stat: '70%', label: 'freshwater used in agriculture' },
          ].map((item, i) => (
            <Reveal key={i} delay={i + 2}>
              <div className="bg-earth-900 px-6 py-10 h-full">
                <div className="font-display text-5xl text-sand-100">{item.stat}</div>
                <div className="mt-3 text-sm text-sand-300/70">{item.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Solution ---------- */
const Solution = () => {
  const features = [
    {
      icon: Droplets,
      title: 'Water-Retaining Gel',
      body: 'Holds moisture and anchors to sand, preventing immediate evaporation.',
      tone: 'hydro',
    },
    {
      icon: Atom,
      title: 'Bio-Active Microbes',
      body: 'Fixes nitrogen from the atmosphere and captures carbon directly from the air.',
      tone: 'moss',
    },
    {
      icon: Sprout,
      title: 'Nutrient Starters',
      body: 'A precise package of minerals that kickstarts a self-sustaining ecosystem.',
      tone: 'sand',
    },
  ];

  return (
    <section id="solution" className="relative py-32 bg-sand-50 overflow-hidden">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-moss-200/40 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-hydro-200/40 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.3em] text-moss-500">02 — Our Solution</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl tracking-[-0.02em] leading-[1.04] text-moss-900 text-balance">
                A single spray. <span className="gradient-text">A living system.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={2} className="lg:col-span-5">
            <p className="text-moss-700/80 leading-relaxed text-lg">
              We develop a sprayable, bioactive <em className="text-moss-700 not-italic">Soil Starter Gel</em> that
              works directly on sand. It requires minimal infrastructure and uses natural
              biological processes to turn barren ground into a thriving ecosystem.
            </p>
          </Reveal>
        </div>

        {/* Features grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <Reveal key={i} delay={i}>
              <FeatureCard {...f} />
            </Reveal>
          ))}
        </div>

        {/* product showcase strip */}
        <Reveal delay={4}>
          <div className="mt-20 relative rounded-3xl bg-gradient-to-br from-moss-700 to-moss-900 p-10 lg:p-14 overflow-hidden">
            <div className="absolute inset-0 grain opacity-30" />
            <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-moss-400/25 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-[11px] uppercase tracking-[0.3em] text-moss-200/70">The Product</span>
                <h3 className="mt-4 font-display text-4xl lg:text-5xl text-sand-50 leading-[1.05]">
                  Soil Starter Gel™ — a biology kit, in a bottle.
                </h3>
                <p className="mt-5 text-moss-100/75 max-w-lg">
                  Concentrated, shelf-stable, and shipped dry. Activate on-site with local water and
                  spray across hectares. The microbes do the rest.
                </p>
              </div>
              <div className="relative h-72 flex items-center justify-center">
                <ProductOrb />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, body, tone }) => {
  const tones = {
    hydro: 'from-hydro-100 to-hydro-200 text-hydro-500',
    moss: 'from-moss-100 to-moss-200 text-moss-500',
    sand: 'from-sand-100 to-sand-200 text-sand-500',
  };
  return (
    <div className="group relative rounded-2xl bg-white/60 backdrop-blur border border-moss-700/8 p-7 hover:border-moss-700/20 transition">
      <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tones[tone]}`}>
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <h3 className="mt-6 font-display text-2xl text-moss-900">{title}</h3>
      <p className="mt-3 text-moss-700/75 leading-relaxed text-[15px]">{body}</p>
      <div className="mt-6 h-px bg-gradient-to-r from-moss-700/15 to-transparent" />
    </div>
  );
};

const ProductOrb = () => (
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    className="relative h-56 w-56"
  >
    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-hydro-200 via-moss-300 to-moss-500 blur-xl opacity-60" />
    <div className="relative h-full w-full rounded-full bg-gradient-to-br from-hydro-200 via-moss-300 to-moss-600 shadow-[inset_-20px_-20px_60px_rgba(0,0,0,0.3),inset_20px_20px_60px_rgba(255,255,255,0.2)]">
      <div className="absolute top-8 left-12 h-10 w-16 rounded-full bg-sand-50/60 blur-md" />
      <div className="absolute inset-0 rounded-full border border-sand-50/20" />
    </div>
  </motion.div>
);

/* ---------- Process ---------- */
const Process = () => {
  const steps = [
    {
      n: '01',
      icon: Wind,
      title: 'Bind the Sand',
      body: 'Biofilms glue loose grains together, creating structure so water doesn\'t instantly disappear.',
    },
    {
      n: '02',
      icon: Atom,
      title: 'Capture Nitrogen',
      body: 'Special bacteria convert nitrogen gas from the air into usable plant nutrients.',
    },
    {
      n: '03',
      icon: Sun,
      title: 'Pull Carbon',
      body: 'Photosynthetic microbes turn atmospheric CO₂ into organic matter — the first layer of "fake soil."',
    },
    {
      n: '04',
      icon: Leaf,
      title: 'Build Organic Matter',
      body: 'Microbes decompose to form humus, creating real soil structure.',
    },
    {
      n: '05',
      icon: Droplets,
      title: 'Hold Water',
      body: 'Our hydrogel acts like a sponge, absorbing and slowly releasing water critical for desert survival.',
    },
  ];

  return (
    <section id="process" className="relative py-32 bg-gradient-to-b from-sand-50 to-sand-100 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-moss-500">03 — How It Works</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl tracking-[-0.02em] leading-[1.04] text-moss-900 text-balance">
              Five steps from <span className="gradient-text">sand to soil.</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 text-moss-700/75 text-lg max-w-xl">
              Each phase unlocks the next — a self-reinforcing cascade that mimics millennia of
              natural soil formation, compressed into a season.
            </p>
          </Reveal>
        </div>

        {/* Vertical timeline */}
        <div className="mt-24 relative">
          {/* spine */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-moss-300 to-transparent lg:-translate-x-px" />

          <div className="space-y-16 lg:space-y-28">
            {steps.map((step, i) => (
              <ProcessStep key={i} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessStep = ({ step, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const isLeft = index % 2 === 0;
  const Icon = step.icon;

  return (
    <div ref={ref} className="relative grid lg:grid-cols-2 gap-8 items-center">
      {/* node */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2, ease: 'backOut' }}
        className="absolute left-6 lg:left-1/2 top-8 -translate-x-1/2 z-10"
      >
        <div className="relative h-4 w-4 rounded-full bg-moss-500 ring-8 ring-sand-50">
          <div className="absolute inset-0 rounded-full bg-moss-400 animate-ping opacity-50" />
        </div>
      </motion.div>

      {/* card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`pl-16 lg:pl-0 ${isLeft ? 'lg:pr-16 lg:text-right' : 'lg:col-start-2 lg:pl-16'}`}
      >
        <div className="inline-flex items-center gap-3">
          <span className="font-display text-sm text-moss-400 tracking-[0.2em]">STEP {step.n}</span>
        </div>
        <h3 className="mt-3 font-display text-3xl sm:text-4xl text-moss-900 leading-tight">
          {step.title}
        </h3>
        <p className="mt-4 text-moss-700/75 leading-relaxed max-w-md lg:inline-block">
          {step.body}
        </p>
      </motion.div>

      {/* visual side */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.15 }}
        className={`hidden lg:block ${isLeft ? 'lg:col-start-2 lg:pl-16' : 'lg:col-start-1 lg:row-start-1 lg:pr-16'}`}
      >
        <div className="aspect-[4/3] max-w-sm rounded-2xl border border-moss-700/10 bg-white/50 backdrop-blur p-8 relative overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-30" />
          <div className="relative h-full flex flex-col justify-between">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-moss-100 text-moss-500">
              <Icon className="h-5 w-5" />
            </div>
            <div className="font-display text-7xl text-moss-200 leading-none">{step.n}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* ---------- Impact ---------- */
const Impact = () => {
  const benefits = [
    'Fights desertification',
    'Increases food security',
    'Reduces water waste',
    'Captures CO₂',
  ];
  return (
    <section id="impact" className="relative py-32 bg-earth-900 text-sand-100 overflow-hidden">
      <div className="absolute inset-0 grain" />
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-moss-500/15 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-hydro-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.3em] text-moss-200/70">04 — Impact</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl tracking-[-0.02em] leading-[1.04] text-balance">
                Scalable <span className="gradient-text">Restoration.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-7 text-sand-200/80 text-lg leading-relaxed max-w-lg">
                Designed for governments, large agricultural companies, and climate initiatives.
                Whether it's a small urban green roof or massive desert reclamation projects —
                we build soil from scratch.
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-12 grid grid-cols-2 gap-3 max-w-md">
                {benefits.map((b, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-full border border-sand-300/15 bg-sand-300/[0.04] px-4 py-3 text-sm text-sand-200"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-moss-300" />
                    {b}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Globe / scale visual */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <Reveal delay={2}>
              <ScaleVisual />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

const ScaleVisual = () => (
  <div className="relative h-[420px] w-[420px] max-w-full">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-0 rounded-full border border-sand-300/15"
    />
    <motion.div
      animate={{ rotate: -360 }}
      transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-8 rounded-full border border-sand-300/10"
    />
    <div className="absolute inset-16 rounded-full border border-sand-300/10" />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-44 w-44 rounded-full bg-gradient-to-br from-moss-400 via-moss-600 to-earth-900 shadow-[0_30px_80px_-10px_rgba(63,110,47,0.5)]">
        <div className="absolute inset-0 rounded-full opacity-60 mix-blend-overlay"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, #DCC298 0%, transparent 25%), radial-gradient(circle at 70% 70%, #84B16A 0%, transparent 30%)',
          }}
        />
        <Globe2 className="absolute inset-0 m-auto h-10 w-10 text-sand-50/70" strokeWidth={1.2} />
      </div>
    </div>
    {/* labels */}
    {[
      { label: 'Sahara Pilot', x: '85%', y: '20%' },
      { label: 'Gobi Field Site', x: '10%', y: '40%' },
      { label: 'Atacama Trial', x: '70%', y: '85%' },
    ].map((p, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4 + i * 0.15 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 text-[11px] tracking-wider uppercase text-sand-200/70"
        style={{ left: p.x, top: p.y }}
      >
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-moss-300 animate-pulse" />
          {p.label}
        </div>
      </motion.div>
    ))}
  </div>
);

/* ---------- Vision / Footer ---------- */
const Footer = () => (
  <footer id="contact" className="relative bg-sand-50 pt-32 pb-12 overflow-hidden">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-moss-300 to-transparent" />
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <Reveal>
        <span className="text-[11px] uppercase tracking-[0.3em] text-moss-500">Our Vision</span>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-7xl tracking-[-0.02em] leading-[1.05] text-moss-900 text-balance max-w-5xl">
          “To transform the world's most barren land into{' '}
          <span className="gradient-text">sustainable, living ecosystems</span>{' '}
          using biology and innovation.”
        </h2>
      </Reveal>

      <div className="mt-24 grid md:grid-cols-12 gap-10 items-end pb-10 border-b border-moss-700/10">
        <div className="md:col-span-5">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-moss-500 text-sand-50">
              <Sprout className="h-4 w-4" />
            </span>
            <span className="font-display text-lg text-moss-700">
              Living Soil Systems
            </span>
          </a>
          <p className="mt-4 text-sm text-moss-700/70 max-w-xs leading-relaxed">
            Bioengineered soil for a regenerating planet.
          </p>
        </div>

        <div className="md:col-span-7 grid grid-cols-3 gap-6">
          {[
            { title: 'Contact', items: ['hello@livingsoil.systems', 'Press inquiries'] },
            { title: 'Research Partnerships', items: ['Universities', 'Climate labs'] },
            { title: 'Pilot Projects', items: ['Government RFPs', 'AgTech enterprise'] },
          ].map((col, i) => (
            <div key={i}>
              <div className="text-[11px] uppercase tracking-[0.2em] text-moss-500">{col.title}</div>
              <ul className="mt-4 space-y-2 text-sm text-moss-700/80">
                {col.items.map((it, j) => (
                  <li key={j}>
                    <a href="#" className="hover:text-moss-700 transition">{it}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-moss-700/60">
        <div>© {new Date().getFullYear()} Living Soil Systems. Growing soil, restoring earth.</div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-moss-700">Privacy</a>
          <a href="#" className="hover:text-moss-700">Terms</a>
          <a href="#" className="hover:text-moss-700">Sustainability Report</a>
        </div>
      </div>
    </div>
  </footer>
);

/* ---------- App ---------- */
export default function App() {
  return (
    <div className="relative min-h-screen bg-sand-50 text-moss-900 selection:bg-moss-300">
      <Nav />
      <main>
        <Hero />
        <Crisis />
        <Solution />
        <Process />
        <Impact />
      </main>
      <Footer />
    </div>
  );
}
