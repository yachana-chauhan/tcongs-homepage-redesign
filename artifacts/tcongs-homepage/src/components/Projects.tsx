import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'MedSync Health Platform',
    category: 'HealthTech',
    description: 'A HIPAA-compliant telehealth platform connecting 50,000+ patients with healthcare providers through real-time scheduling and video consultations.',
    tags: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    gradient: 'from-blue-600/20 via-blue-500/5',
    accentBorder: 'group-hover:border-blue-500/30',
    tagColor: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  },
  {
    title: 'Nexus Commerce Suite',
    category: 'E-Commerce',
    description: 'A high-performance e-commerce platform processing $2M+ in monthly transactions with real-time inventory management and ML-driven recommendations.',
    tags: ['Next.js', 'MongoDB', 'Redis', 'Stripe'],
    gradient: 'from-primary/20 via-primary/5',
    accentBorder: 'group-hover:border-primary/30',
    tagColor: 'bg-primary/10 text-primary border-primary/20',
  },
  {
    title: 'DataFlow Analytics',
    category: 'SaaS Dashboard',
    description: 'An enterprise analytics dashboard delivering real-time insights across 200+ data sources with custom reporting, role-based access, and automated alerts.',
    tags: ['React', 'Python', 'AWS', 'Elasticsearch'],
    gradient: 'from-violet-600/20 via-violet-500/5',
    accentBorder: 'group-hover:border-violet-500/30',
    tagColor: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
  },
];

export default function Projects() {
  return (
    <section id="portfolio" className="py-28 md:py-36 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-[0.18em] text-primary/80 font-medium mb-5"
          >
            Our Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-5 text-foreground"
          >
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg text-muted-foreground"
          >
            A selection of products we've engineered for clients across industries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              whileHover={{ y: -6 }}
              className={`group relative rounded-2xl bg-white/[0.025] border border-white/[0.07] ${project.accentBorder} transition-all duration-300 overflow-hidden cursor-default flex flex-col`}
            >
              {/* Gradient header band */}
              <div className={`h-36 bg-gradient-to-br ${project.gradient} to-transparent flex items-end px-7 pb-5 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.04),transparent_60%)]" />
                <span className="relative z-10 text-[11px] uppercase tracking-[0.16em] font-medium text-white/50 border border-white/10 rounded-full px-3 py-1">
                  {project.category}
                </span>

                {/* Hover arrow */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={14} className="text-foreground/70" />
                </div>
              </div>

              <div className="flex flex-col flex-1 p-7 pt-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-md border ${project.tagColor}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
