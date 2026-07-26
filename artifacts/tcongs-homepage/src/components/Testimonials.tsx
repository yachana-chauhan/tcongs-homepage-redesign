import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "TCONGS transformed our legacy systems into a modern, lightning-fast platform. Their engineering depth is unmatched.",
    author: "Sarah Jenkins",
    role: "CTO, TechFlow Solutions",
  },
  {
    quote: "They delivered our mobile app weeks ahead of schedule. The code quality and UX polish are exceptional.",
    author: "Michael Chang",
    role: "Founder, Elevate App",
  },
  {
    quote: "A true partner. They didn't just build what we asked for—they helped us refine the product vision.",
    author: "Elena Rodriguez",
    role: "VP Product, Nexus Health",
  }
];

export default function Testimonials() {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground"
          >
            Client Success
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-background/50 border border-white/5 hover:-translate-y-1 transition-transform"
            >
              <div className="flex gap-1 mb-6 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-lg text-foreground/90 mb-8 leading-relaxed font-medium">"{testimonial.quote}"</p>
              <div>
                <p className="font-heading font-bold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}