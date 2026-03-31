import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface ToolCardProps {
  id?: string;
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
}

export default function ToolCard({ title, description, icon: Icon, link }: ToolCardProps) {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 25px rgba(220, 38, 38, 0.3)",
        borderColor: "rgba(220, 38, 38, 0.8)"
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl transition-all duration-300 group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 blur-3xl rounded-full -mr-12 -mt-12 group-hover:bg-red-600/10 transition-colors" />
      
      <div className="mb-4 text-red-600 group-hover:text-red-500 transition-colors relative z-10">
        <Icon size={36} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold mb-2 text-white group-hover:text-red-500 transition-colors relative z-10">
        {title}
      </h3>
      <p className="text-zinc-400 text-sm mb-6 leading-relaxed relative z-10">
        {description}
      </p>
      <Link
        to={link}
        className="inline-block w-full text-center py-3 px-4 bg-zinc-800 text-white font-bold rounded-xl hover:bg-red-600 transition-all duration-300 relative z-10"
      >
        Launch Tool
      </Link>
    </motion.div>
  );
}
