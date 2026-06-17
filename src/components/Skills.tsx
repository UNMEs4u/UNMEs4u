import { motion } from "motion/react";
import { Cpu, HelpCircle } from "lucide-react";
import * as Icons from "lucide-react";
import { skillCategories } from "../data";

interface SkillsProps {
  language: "id" | "en";
}

export default function Skills({ language }: SkillsProps) {
  const renderIcon = (iconName: string) => {
    // Dynamic import mapping from lucide-react safely
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-4 h-4 text-indigo-500 shrink-0" />;
    }
    return <HelpCircle className="w-4 h-4 text-slate-400 shrink-0" />;
  };

  return (
    <section
      id="skills"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900">
            <Cpu className="w-3.5 h-3.5" />
            <span>{language === "id" ? "Kompeteansi Utama" : "Core Capabilities"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {language === "id" ? "Keahlian & Kompetensi" : "Skills & Competencies"}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === "id"
              ? "Kombinasi kompetensi keilmuan akademis Sistem Informasi, keahlian teknis komputer, serta keterampilan sosial yang matang."
              : "A robust blend of academic Information Systems disciplines, technical computation modules, and refined interpersonal soft skills."}
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200/60 dark:border-slate-700/60 pb-3 mb-6 flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-indigo-600 dark:bg-indigo-500 rounded-r" />
                  {language === "id" ? category.category.id : category.category.en}
                </h3>

                {/* Individual Skill Rows */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2 text-slate-800 dark:text-slate-200">
                          {renderIcon(skill.icon)}
                          <span className="font-semibold text-xs sm:text-sm">{skill.name}</span>
                        </div>
                        <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Customized Slider Track Bar */}
                      <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 dark:from-indigo-400 dark:to-indigo-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer detail */}
              <div className="mt-8 pt-4 border-t border-slate-200/40 dark:border-slate-700/40 text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">
                {language === "id" ? "Terverifikasi Akademik" : "Academic Verification"}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
