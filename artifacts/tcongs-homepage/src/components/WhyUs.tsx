import { motion } from 'framer-motion';
import { Shield, TrendingUp, Zap, Users } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Enterprise Reliability',
    description: 'Battle-tested architectures with 99.9% uptime standards. We build systems that businesses and their users can depend on — every hour of every day.',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    glow: 'from-green-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Built to Scale',
    description: 'Infrastructure that grows with your ambition. Whether you have 100 users or 10 million, our architecture is designed to scale seamlessly.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    glow: 'from-blue-500/10',
  },
  {
    icon: Zap,
    title: 'Peak Performance',
    description: 'Sub-100ms API responses, optimized build pipelines, and obsessive attention to runtime efficiency. Speed is a feature we build from day one.',
    color: 'text-accent',
    bg: 'bg-accent/10',
    glow: 'from-accent/10',
  },
  {
    icon: Users,
    title: 'Dedicated Partnership',
    description: "We don't disappear after launch. Ongoing support, iterative improvements, and a long-term commitment to your product's success.",
    color: 'text-violet-400',
    bg: 'bg-violet-400/10',
    glow: 'from-violet-500/10',
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-28 md:py-36 relative overflow-hidden">
      <div className="absolute -right-32 top-1/4 w-[500px] h-[500px] bg-accent/6 blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute -left-32 bottom-1/4 w-[400px] h-[400px] bg-primary/6 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left text column */}
          <div className="lg:sticky lg:top-32">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs uppercase tracking-[0.18em] text-primary/80 font-medium mb-5"
            >
              Why TCONGS
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground leading-tight"
            >
              Why Partner With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                TCONGS
              </span>{' '}
              Infotech?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground leading-relaxed mb-8"
            >
              We treat your business like our own. Our commitment to quality, transparency, and results makes us the trusted technology partner for modern enterprises.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex items-center gap-3 text-sm text-muted-foreground"
            >
              <div className="w-8 h-px bg-primary/50" />
              <span>Trusted by businesses across 15+ industries</span>
            </motion.div>
          </div>

          {/* Right feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="group relative p-7 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-white/[0.13] transition-all duration-300 overflow-hidden cursor-default"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feat.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

                  <div className={`relative z-10 w-11 h-11 rounded-xl ${feat.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} className={feat.color} />
                  </div>
                  <h3 className="relative z-10 text-lg font-heading font-bold mb-3 text-foreground">
                    {feat.title}
                  </h3>
                  <p className="relative z-10 text-muted-foreground text-sm leading-relaxed">
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
