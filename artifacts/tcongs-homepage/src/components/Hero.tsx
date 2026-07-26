import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Abstract Glowing Orb Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/3 w-[600px] h-[600px] bg-accent/15 blur-[120px] rounded-full pointer-events-none opacity-40" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-8">
              Premium Software Development
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-8"
          >
            Smart Digital Solutions For <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Modern Businesses</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            We build custom software, web apps, and mobile applications that drive real business growth. Expert engineering meets precise design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/#contact" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md text-base font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95">
              Start Your Project
              <ArrowRight size={18} />
            </Link>
            <Link href="/#portfolio" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 text-foreground border border-white/10 px-8 py-4 rounded-md text-base font-semibold hover:bg-white/10 transition-all">
              View Our Work
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}