import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discover',
    description: 'We dive deep into your business goals, target audience, and technical requirements.'
  },
  {
    num: '02',
    title: 'Design',
    description: 'Our UX/UI experts craft intuitive, premium interfaces that map to user needs.'
  },
  {
    num: '03',
    title: 'Build',
    description: 'Agile development with clean code, scalable architecture, and rigorous testing.'
  },
  {
    num: '04',
    title: 'Launch',
    description: 'Smooth deployment, post-launch support, and continuous iterative improvements.'
  }
];

export default function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground"
          >
            How We Work
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            A proven, transparent methodology designed to minimize risk and maximize results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] overflow-hidden group hover:border-white/10 transition-colors"
            >
              <div className="text-[6rem] font-heading font-black text-white/[0.03] absolute -top-4 -right-4 group-hover:text-primary/[0.05] transition-colors leading-none pointer-events-none">
                {step.num}
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4 text-foreground relative z-10">{step.title}</h3>
              <p className="text-muted-foreground relative z-10">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}