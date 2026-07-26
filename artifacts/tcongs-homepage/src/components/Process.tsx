import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discover',
    description: 'We dive deep into your business goals, user needs, and technical requirements to define a precise scope and roadmap.',
  },
  {
    num: '02',
    title: 'Design',
    description: 'Our UX/UI experts craft intuitive, premium interfaces that balance aesthetic precision with real-world usability.',
  },
  {
    num: '03',
    title: 'Build',
    description: 'Agile sprints, clean architecture, and rigorous testing — built to scale and easy for your team to maintain.',
  },
  {
    num: '04',
    title: 'Launch',
    description: 'Smooth deployment, post-launch monitoring, and continuous iterative improvements as your product evolves.',
  },
];

export default function Process() {
  return (
    <section className="py-28 md:py-36 bg-white/[0.01] border-y border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-[0.18em] text-primary/80 font-medium mb-5"
          >
            Our Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-5 text-foreground"
          >
            How We Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg text-muted-foreground"
          >
            A proven, transparent methodology engineered to minimize risk and maximize results — every time.
          </motion.p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-[3.25rem] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent pointer-events-none" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative p-8 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-primary/20 transition-all duration-300 overflow-hidden"
            >
              {/* Large background number */}
              <div className="absolute -top-3 -right-2 text-[5.5rem] font-heading font-black text-white/[0.025] group-hover:text-primary/[0.07] transition-colors leading-none select-none pointer-events-none">
                {step.num}
              </div>

              {/* Step indicator dot */}
              <div className="relative z-10 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                  <span className="text-xs font-mono font-bold text-primary">{step.num}</span>
                </div>
              </div>

              <h3 className="relative z-10 text-xl font-heading font-bold mb-3 text-foreground">
                {step.title}
              </h3>
              <p className="relative z-10 text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
