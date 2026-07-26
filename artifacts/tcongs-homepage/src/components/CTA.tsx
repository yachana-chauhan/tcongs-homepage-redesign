import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-28 md:py-36 relative overflow-hidden">
      {/* Full gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/8 pointer-events-none" />

      {/* Glowing orbs */}
      <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-96 h-96 bg-primary/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute right-[20%] top-1/2 -translate-y-1/2 w-80 h-80 bg-accent/12 blur-[90px] rounded-full pointer-events-none" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-medium uppercase tracking-[0.14em]">
            Let's Build Together
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 text-foreground tracking-tight leading-[1.05]"
        >
          Ready to Build Something{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Exceptional?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed"
        >
          Let's discuss how our engineering team can accelerate your business. Your next product starts with a conversation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/#contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-lg text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 active:translate-y-0"
          >
            Start Your Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="mailto:contact@tcongsinfotech.com"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] text-foreground border border-white/[0.12] px-10 py-4 rounded-lg text-base font-semibold hover:bg-white/[0.08] hover:border-white/[0.2] transition-all duration-200"
          >
            <Mail size={18} />
            Send Us a Message
          </a>
        </motion.div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-xs text-muted-foreground/50"
        >
          No commitment required. We'll respond within 24 hours.
        </motion.p>
      </div>
    </section>
  );
}
