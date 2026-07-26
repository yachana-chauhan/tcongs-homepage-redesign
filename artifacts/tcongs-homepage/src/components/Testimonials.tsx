import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "TCONGS transformed our legacy systems into a modern, lightning-fast platform. Their engineering depth and communication through the entire project was unmatched.",
    author: 'Sarah Jenkins',
    role: 'CTO',
    company: 'TechFlow Solutions',
    initials: 'SJ',
    avatarColor: 'from-blue-500 to-blue-700',
  },
  {
    quote: "They delivered our mobile app weeks ahead of schedule. The code quality, UX polish, and attention to edge cases was exceptional — exactly what we needed.",
    author: 'Michael Chang',
    role: 'Founder',
    company: 'Elevate App',
    initials: 'MC',
    avatarColor: 'from-primary to-accent',
  },
  {
    quote: "A true product partner. They didn't just build what we asked for — they challenged our assumptions and helped us ship a significantly better product.",
    author: 'Elena Rodriguez',
    role: 'VP Product',
    company: 'Nexus Health',
    initials: 'ER',
    avatarColor: 'from-violet-500 to-violet-700',
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 md:py-36 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-[0.18em] text-primary/80 font-medium mb-5"
          >
            Client Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-5 text-foreground"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg text-muted-foreground"
          >
            Hear directly from the people we've partnered with to build something exceptional.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-white/[0.13] transition-all duration-300 flex flex-col cursor-default"
            >
              {/* Giant quote mark */}
              <div className="text-7xl font-heading font-black text-primary/[0.12] leading-none mb-4 select-none group-hover:text-primary/[0.18] transition-colors">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-accent fill-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/85 leading-relaxed mb-8 flex-1 text-[0.9375rem]">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-white/[0.06]">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center shrink-0`}>
                  <span className="text-xs font-bold text-white">{t.initials}</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
