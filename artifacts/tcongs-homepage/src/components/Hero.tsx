import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FaReact, FaNodeJs, FaAws, FaRobot } from 'react-icons/fa';
import { SiMongodb } from 'react-icons/si';

function AnimatedCounter({ target, suffix, delay = 0 }: { target: number; suffix: string; delay?: number }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (started.current) return;
      started.current = true;
      const duration = 2000;
      const startTime = Date.now();
      const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * target));
        if (progress >= 1) {
          setCount(target);
          clearInterval(timer);
        }
      }, 16);
      return () => clearInterval(timer);
    }, delay);
    return () => clearTimeout(timeout);
  }, [target, delay]);

  return <>{count}{suffix}</>;
}

const techBadges = [
  { icon: FaReact, label: 'React', color: '#61DAFB', pos: 'top-3 -right-10', floatDelay: 0 },
  { icon: SiMongodb, label: 'MongoDB', color: '#47A248', pos: 'top-[28%] -left-10', floatDelay: 0.7 },
  { icon: FaNodeJs, label: 'Node.js', color: '#68A063', pos: 'bottom-[28%] -right-10', floatDelay: 1.2 },
  { icon: FaAws, label: 'AWS', color: '#FF9900', pos: 'bottom-3 left-[20%]', floatDelay: 0.4 },
  { icon: FaRobot, label: 'AI / ML', color: '#a78bfa', pos: 'top-[55%] -right-10 -translate-y-1/2', floatDelay: 1.8 },
];

const statsData = [
  { target: 100, suffix: '+', label: 'Projects Delivered', delay: 400 },
  { target: 5, suffix: '+', label: 'Years Experience', delay: 600 },
  { target: 95, suffix: '%', label: 'Client Satisfaction', delay: 800 },
];

const metricsBar = [
  { label: 'Projects', value: 100, display: '100+' },
  { label: 'Satisfaction', value: 95, display: '95%' },
  { label: 'On-Time', value: 100, display: '100%' },
];

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/3 left-[15%] w-[650px] h-[650px] bg-primary/12 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-[10%] w-[500px] h-[500px] bg-accent/8 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">

          {/* ── Left: Content ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-medium mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Premium Software Development
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-[4.25rem] font-heading font-bold tracking-tight text-foreground leading-[1.05] mb-6"
            >
              Smart Digital
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/90 to-accent">
                Solutions
              </span>{' '}
              For
              <br />
              Modern Business
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground mb-10 max-w-[480px] leading-relaxed"
            >
              We engineer custom software, web apps, and mobile products that drive measurable business growth. Precision engineering meets elegant design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-14"
            >
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 active:translate-y-0"
              >
                Start Your Project
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="/#portfolio"
                className="group inline-flex items-center justify-center gap-2 bg-transparent text-foreground border border-white/15 px-8 py-4 rounded-lg text-base font-semibold hover:bg-white/[0.04] hover:border-white/25 transition-all duration-200"
              >
                View Our Work
                <ExternalLink size={15} className="text-muted-foreground group-hover:text-foreground transition-colors" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.07]"
            >
              {statsData.map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl sm:text-4xl font-heading font-bold text-foreground tabular-nums">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} delay={stat.delay} />
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-tight">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Tech Visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-[460px] py-10 px-10">
              {/* Floating tech badges */}
              {techBadges.map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
                  transition={{
                    opacity: { delay: 0.8 + i * 0.15, duration: 0.4 },
                    scale: { delay: 0.8 + i * 0.15, duration: 0.4 },
                    y: { duration: 3.2 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: badge.floatDelay },
                  }}
                  className={`absolute z-20 flex items-center gap-2 bg-[#111113] border border-white/12 rounded-full px-3 py-1.5 shadow-xl shadow-black/40 ${badge.pos}`}
                >
                  <badge.icon size={13} style={{ color: badge.color }} />
                  <span className="text-[11px] font-medium text-foreground/80">{badge.label}</span>
                </motion.div>
              ))}

              {/* Main editor card */}
              <div className="relative z-10 bg-[#0c0c0e] border border-white/[0.09] rounded-2xl overflow-hidden shadow-2xl shadow-black/60">
                {/* Window chrome */}
                <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/[0.06] bg-white/[0.015]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono ml-1 opacity-60">dashboard.tsx</span>
                </div>

                {/* Code snippet */}
                <div className="px-6 pt-5 pb-4 font-mono text-[13px] leading-7 select-none">
                  <div className="text-[#4a5568]">{'// TCONGS Infotech — client metrics'}</div>
                  <div className="mt-1.5">
                    <span className="text-[#c792ea]">const </span>
                    <span className="text-[#82aaff]">performance</span>
                    <span className="text-white/40"> = {'{'}</span>
                  </div>
                  <div className="pl-5 space-y-0.5">
                    <div>
                      <span className="text-[#f07178]">projects</span>
                      <span className="text-white/40">: </span>
                      <span className="text-[#c3e88d]">100</span>
                      <span className="text-white/30">,  </span>
                      <span className="text-[#4a5568]">{'// delivered ✓'}</span>
                    </div>
                    <div>
                      <span className="text-[#f07178]">satisfaction</span>
                      <span className="text-white/40">: </span>
                      <span className="text-[#c3e88d]">95</span>
                      <span className="text-white/30">,  </span>
                      <span className="text-[#4a5568]">{'// % rating'}</span>
                    </div>
                    <div>
                      <span className="text-[#f07178]">delivery</span>
                      <span className="text-white/40">: </span>
                      <span className="text-[#89ddff]">"on-time"</span>
                      <span className="text-white/30">  </span>
                      <span className="text-[#4a5568]">{'// always'}</span>
                    </div>
                  </div>
                  <div className="text-white/40">{'}'}</div>
                </div>

                {/* Metric bars */}
                <div className="px-6 pb-5 pt-3 border-t border-white/[0.05] space-y-3.5">
                  {metricsBar.map((m, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-[11px] text-muted-foreground w-[76px] shrink-0 font-mono">{m.label}</span>
                      <div className="flex-1 h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${m.value}%` }}
                          transition={{ duration: 1.4, delay: 0.9 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        />
                      </div>
                      <span className="text-[11px] font-mono text-primary w-10 text-right">{m.display}</span>
                    </div>
                  ))}
                </div>

                {/* Status bar */}
                <div className="px-6 py-3 border-t border-white/[0.05] bg-white/[0.01] flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                  </span>
                  <span className="text-[11px] text-muted-foreground font-mono">All systems operational</span>
                  <span className="ml-auto text-[11px] text-muted-foreground/40 font-mono">v2.4.1</span>
                </div>
              </div>

              {/* Card glow */}
              <div className="absolute inset-0 bg-primary/8 blur-[80px] rounded-full -z-10 scale-90 top-10" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
