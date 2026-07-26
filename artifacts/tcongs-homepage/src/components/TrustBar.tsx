import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaAws, FaPython } from 'react-icons/fa';
import { SiMongodb, SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress, SiDocker } from 'react-icons/si';

const technologies = [
  { icon: FaReact, label: 'React', color: '#61DAFB' },
  { icon: FaNodeJs, label: 'Node.js', color: '#68A063' },
  { icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
  { icon: SiNextdotjs, label: 'Next.js', color: '#e2e8f0' },
  { icon: SiMongodb, label: 'MongoDB', color: '#47A248' },
  { icon: SiExpress, label: 'Express', color: '#c0c0c0' },
  { icon: FaAws, label: 'AWS', color: '#FF9900' },
  { icon: SiTailwindcss, label: 'Tailwind CSS', color: '#06B6D4' },
  { icon: SiDocker, label: 'Docker', color: '#2496ED' },
  { icon: FaPython, label: 'Python', color: '#3776AB' },
];

export default function TrustBar() {
  return (
    <section className="py-20 border-y border-white/[0.05] bg-white/[0.008] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-[0.18em] text-muted-foreground/60 font-medium mb-12"
        >
          Technologies We Work With
        </motion.p>

        <div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-10 gap-y-8 gap-x-4">
          {technologies.map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex flex-col items-center gap-2.5 group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center transition-all duration-300 group-hover:border-white/15 group-hover:bg-white/[0.06] group-hover:scale-110">
                <tech.icon size={22} style={{ color: tech.color }} className="opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="text-[10px] text-muted-foreground/50 group-hover:text-muted-foreground/80 transition-colors font-medium text-center leading-tight">
                {tech.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
