import { motion } from 'framer-motion';
import { Monitor, Smartphone, Code2, PenTool, Cloud, Layers } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Web Development',
    description: 'High-performance, scalable web applications built with modern frameworks and robust architectures.'
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile experiences that engage users and drive retention.'
  },
  {
    icon: Code2,
    title: 'Custom Software',
    description: 'Tailor-made enterprise software solutions designed to solve your unique complex business challenges.'
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    description: 'Crafting intuitive, premium interfaces that seamlessly blend aesthetics with functional precision.'
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Secure, resilient cloud infrastructure and deployment pipelines for absolute reliability.'
  },
  {
    icon: Layers,
    title: 'Digital Transformation',
    description: 'Strategic consulting and technology integration to modernize your legacy business systems.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground"
          >
            Digital Solutions &<br className="hidden md:block"/> Development Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            We deliver end-to-end engineering excellence across the entire technology stack.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 md:p-10 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.05] hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                  <Icon size={28} />
                </div>
                
                <h3 className="text-2xl font-heading font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed text-base">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}