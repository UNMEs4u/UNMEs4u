import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, ArrowUpRight, Database, Layers, Cpu, Code2, ShieldCheck } from "lucide-react";
import { academicProjects } from "../data";

interface ProjectsProps {
  language: "id" | "en";
}

export default function Projects({ language }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "System Design", "Database Engineering", "UI/UX & Frontend"];

  const filteredProjects = activeFilter === "All"
    ? academicProjects
    : academicProjects.filter(p => p.category === activeFilter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Database Engineering":
        return <Database className="w-5 h-5 text-emerald-500" />;
      case "System Design":
        return <Cpu className="w-5 h-5 text-indigo-500" />;
      case "UI/UX & Frontend":
        return <Layers className="w-5 h-5 text-rose-500" />;
      default:
        return <Code2 className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <section
      id="projects"
      className="py-20 bg-slate-55 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            <FolderGit2 className="w-3.5 h-3.5 text-indigo-500" />
            <span>{language === "id" ? "Karya & Desain Sistem" : "Academic Portfolio"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {language === "id" ? "Proyek & Eksplorasi Sistem" : "Academic & System Projects"}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === "id"
              ? "Implementasi praktis teori perkuliahan Sistem Informasi dan penyelesaian masalah administratif organisasi."
              : "Practical academic projects modeling real-world organizational flows, system architectures, and database relations."}
          </p>
        </div>

        {/* Categories Tab Pill Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-2xl mx-auto">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                }`}
              >
                {cat === "All" ? (language === "id" ? "Semua" : "All") : cat}
              </button>
            );
          })}
        </div>

        {/* Projects Cards Grid Container */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, pIdx) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: pIdx * 0.05 }}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group overflow-hidden relative"
              >
                {/* Visual grid highlight in hover */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-500/20 group-hover:bg-indigo-500 transition-colors" />

                <div className="space-y-4">
                  {/* Category icon header */}
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800/50">
                      {getCategoryIcon(p.category)}
                    </div>
                    
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 bg-slate-50 dark:bg-cyan-950/20 px-2 py-1 rounded">
                      {p.category}
                    </span>
                  </div>

                  {/* Portfolio title */}
                  <div className="space-y-1.5 text-left">
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-1">
                      <span>{p.title}</span>
                    </h3>
                    
                    {p.role && (
                      <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        Role: {p.role}
                      </p>
                    )}
                  </div>

                  {/* Portfolio description */}
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed text-justify">
                    {language === "id" ? p.description.id : p.description.en}
                  </p>
                </div>

                {/* Tags lists */}
                <div className="space-y-4 mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Simulation Academic Verification Tag */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      {language === "id" ? "Terverifikasi Akademik" : "Academic Verified"}
                    </span>
                    <span className="font-bold">UM JEMBER</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
