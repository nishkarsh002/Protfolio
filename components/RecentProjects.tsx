"use client";

import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { projects } from "@/data";

const freelanceIds = [1, 2];

const ProjectCard = ({
  item,
  index,
}: {
  item: (typeof projects)[0];
  index: number;
}) => {
  const isFreelance = freelanceIds.includes(item.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden bg-[#0d0f1f] border border-white/[0.08] hover:border-purple/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(203,172,249,0.12)] flex flex-col"
    >
      {/* Gradient top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Image area */}
      <div className="relative w-full h-52 overflow-hidden bg-[#13162D] flex-shrink-0">
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10" />

        {/* Background texture */}
        <img
          src="/bg.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        {/* Project image */}
        <img
          src={item.img}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Live site button — slides up on hover */}
        <div className="absolute inset-0 z-20 flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-white/20 transition-colors duration-200"
          >
            <FiExternalLink size={15} />
            View Live Site
          </a>
        </div>

        {/* Freelance badge */}
        {isFreelance && (
          <div className="absolute top-3 left-3 z-20 bg-purple/20 backdrop-blur-sm border border-purple/30 text-purple text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
            Freelance
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-bold text-lg text-white leading-snug line-clamp-1 group-hover:text-purple transition-colors duration-300">
          {item.title}
        </h3>

        <p className="text-white-100 text-sm leading-relaxed line-clamp-3 flex-1">
          {item.des}
        </p>

        {/* Footer row */}
        <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] mt-auto">
          {/* Tech icons */}
          <div className="flex items-center">
            {item.iconLists.map((icon, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border border-white/10 bg-[#0d0f1f] flex items-center justify-center"
                style={{ transform: `translateX(-${i * 8}px)` }}
              >
                <img src={icon} alt="" className="w-4 h-4 object-contain" />
              </div>
            ))}
          </div>

          {/* Arrow link */}
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-purple text-sm font-medium hover:gap-2.5 transition-all duration-200"
          >
            Live Site
            <FiExternalLink size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const RecentProjects = () => {
  return (
    <section className="py-20" id="project">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <p className="uppercase tracking-widest text-xs text-blue-100 mb-3">
          My Work
        </p>
        <h2 className="heading">
          A small selection of{" "}
          <span className="text-purple">recent projects</span>
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 max-w-5xl mx-auto px-4">
        {projects.map((item, index) => (
          <ProjectCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
