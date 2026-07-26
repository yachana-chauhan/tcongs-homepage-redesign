import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-heading font-bold mb-6 text-foreground tracking-tight"
        >
          Ready to Build Something <span className="text-primary">Exceptional?</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          Let's discuss how our engineering team can help accelerate your business growth.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/#contact" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md text-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95">
            Start Your Project
            <ArrowRight size={20} />
          </Link>
          <a href="mailto:contact@tcongs.com" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 text-foreground border border-white/10 px-8 py-4 rounded-md text-lg font-semibold hover:bg-white/10 transition-all">
            <Mail size={20} />
            Contact Sales
          </a>
        </motion.div>
      </div>
    </section>
  );
}