import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    title: 'Expert Engineering Team',
    description: 'Our developers are industry veterans who write clean, scalable, and maintainable code.',
  },
  {
    title: 'Transparent Process',
    description: 'No black boxes. You get full visibility into our workflow, progress, and timelines.',
  },
  {
    title: 'On-Time Delivery',
    description: 'We respect your deadlines. Our agile methodology ensures predictable and timely releases.',
  },
  {
    title: 'Long-Term Partnership',
    description: 'We don’t just build and leave. We support, scale, and evolve your product as you grow.',
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
      <div className="absolute -right-1/4 top-1/4 w-[500px] h-[500px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground leading-tight"
            >
              Why Partner With <span className="text-primary">TCONGS</span> Infotech?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
            >
              We treat your business like our own. Our commitment to quality, transparency, and results makes us the trusted choice for modern enterprises.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background/50 p-8 rounded-2xl border border-white/5"
              >
                <CheckCircle2 className="text-primary mb-4" size={28} />
                <h3 className="text-xl font-heading font-bold mb-3 text-foreground">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}