import { motion } from 'framer-motion';
import { RiComputerLine, RiSmartphoneLine, RiCodeSSlashLine, RiPenNibLine, RiServerLine, RiRocketLine } from 'react-icons/ri';

const services = [
  {
    icon: RiComputerLine,
    title: 'Web Development',
    description: 'High-performance, scalable web applications built with modern frameworks and robust architectures that stand the test of time.',
    accent: 'from-blue-500/15 to-transparent',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
  },
  {
    icon: RiSmartphoneLine,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile experiences that engage users, drive retention, and perform flawlessly on every device.',
    accent: 'from-primary/15 to-transparent',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    icon: RiCodeSSlashLine,
    title: 'Custom Software',
    description: 'Tailor-made enterprise software engineered to solve your unique and complex operational challenges at any scale.',
    accent: 'from-violet-500/15 to-transparent',
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-400',
  },
  {
    icon: RiPenNibLine,
    title: 'UI / UX Design',
    description: 'Intuitive, premium interfaces that seamlessly blend precision aesthetics with functional clarity to delight real users.',
    accent: 'from-pink-500/15 to-transparent',
    iconBg: 'bg-pink-500/10',
    iconColor: 'text-pink-400',
  },
  {
    icon: RiServerLine,
    title: 'Cloud & DevOps',
    description: 'Secure, resilient cloud infrastructure and deployment pipelines that guarantee uptime and developer velocity.',
    accent: 'from-accent/15 to-transparent',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
  },
  {
    icon: RiRocketLine,
    title: 'Digital Transformation',
    description: 'Strategic consulting and technology integration to modernize your legacy systems and unlock new revenue streams.',
    accent: 'from-teal-500/15 to-transparent',
    iconBg: 'bg-teal-500/10',
    iconColor: 'text-teal-400',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-36 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-[0.18em] text-primary/80 font-medium mb-5"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-5 text-foreground"
          >
            Digital Solutions &amp; Development Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            End-to-end engineering excellence across the full technology stack — from idea to launch and beyond.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative p-8 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-white/[0.14] transition-all duration-300 overflow-hidden cursor-default"
              >
                {/* Hover accent gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${svc.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none`} />

                {/* Top-right number */}
                <span className="absolute top-5 right-6 text-[3.5rem] font-heading font-black text-white/[0.025] group-hover:text-white/[0.04] transition-colors leading-none select-none pointer-events-none">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className={`relative z-10 w-12 h-12 rounded-xl ${svc.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} className={svc.iconColor} />
                </div>

                <h3 className="relative z-10 text-xl font-heading font-bold mb-3 text-foreground group-hover:text-white transition-colors">
                  {svc.title}
                </h3>

                <p className="relative z-10 text-muted-foreground leading-relaxed text-[0.9375rem]">
                  {svc.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
