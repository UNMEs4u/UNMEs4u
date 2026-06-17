import { motion } from "motion/react";
import { GraduationCap, MapPin, Calendar, Compass, BookOpen, Star } from "lucide-react";
import { educationData } from "../data";

interface EducationProps {
  language: "id" | "en";
}

export default function Education({ language }: EducationProps) {
  return (
    <section
      id="education"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{language === "id" ? "Akademik & Studi" : "Academic Journey"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {language === "id" ? "Riwayat Pendidikan" : "Education History"}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === "id"
              ? "Perjalanan edukasi saya dari masa dasar di Bali hingga menempuh studi sarjana Sistem Informasi di Jember."
              : "My educational timeline tracing from primary school foundations in Bali to Bachelor of Information Systems in Jember."}
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central path line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-1/2 hidden sm:block" />
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800 sm:hidden" />

          <div className="space-y-12 relative">
            {educationData.map((edu, idx) => {
              const isEven = idx % 2 === 0;
              const isCurrent = edu.id === "univ"; // flag current status

              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`flex flex-col sm:flex-row relative items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node Point badge */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-20">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center border-4 shadow-sm transition-transform hover:scale-110 ${
                        isCurrent
                          ? "bg-indigo-600 border-indigo-100 dark:border-indigo-900 text-white"
                          : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {isCurrent ? (
                        <Star className="w-5 h-5 animate-pulse" />
                      ) : (
                        <GraduationCap className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  {/* Content Box panel */}
                  <div className="w-full sm:w-1/2 pl-14 sm:pl-0 sm:px-8">
                    <div
                      className={`p-6 rounded-2xl bg-white dark:bg-slate-850 border transition-all hover:shadow-md ${
                        isCurrent
                          ? "border-indigo-100 dark:border-indigo-900 ring-2 ring-indigo-500/5 dark:ring-indigo-400/5 bg-radial from-white via-white to-indigo-50/10 dark:to-indigo-950/5"
                          : "border-slate-100 dark:border-slate-800/80"
                      }`}
                    >
                      {/* Location & Period Badge */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          <Calendar className="w-3 h-3 text-slate-400 mr-0.5" />
                          {edu.period}
                        </span>
                        
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          <MapPin className="w-3 h-3 text-slate-400 mr-0.5" />
                          {edu.location}
                        </span>

                        {isCurrent && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm text-[10px] font-bold uppercase bg-teal-500 text-white animate-pulse">
                            {language === "id" ? "Aktif" : "Active"}
                          </span>
                        )}
                      </div>

                      {/* Major/Degree and Institution details */}
                      <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white leading-tight">
                        {language === "id" ? edu.degree.id : edu.degree.en}
                      </h3>
                      
                      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
                        {language === "id" ? edu.institution.id : edu.institution.en}
                      </p>

                      {/* Core accomplishments/learning items of that level */}
                      <ul className="mt-4 space-y-2.5">
                        {(language === "id" ? edu.details.id : edu.details.en).map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed text-justify"
                          >
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 shrink-0 mt-2 mr-2" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>

                  {/* Empty spacer block for standard full layout alignment */}
                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Narrative Personal Spark quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 max-w-2xl mx-auto text-center"
        >
          <Compass className="w-6 h-6 text-indigo-500 mx-auto mb-3" />
          <p className="text-xs sm:text-sm font-medium italic text-slate-600 dark:text-slate-400 leading-relaxed">
            {language === "id"
              ? `"Pendidikan formal adalah fondasi intelektual saya, di mana saya melatih rasa ingin tahu, disiplin, dan etos kerja yang kuat. Transisi dari masa sekolah di Denpasar ke Jember melatih ketangkasan adaptasi saya dalam berbagai iklim kultural."`
              : `"Formal education is my intellectual foundation, nurturing curiosity, discipline, and a strong work ethic. Transitioning my school years from Denpasar to Jember has honed my adaptability across different cultural settings."`}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
