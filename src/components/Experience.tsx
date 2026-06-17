import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, ArrowUpRight, ShieldCheck, MailOpen } from "lucide-react";
import { experienceData } from "../data";

interface ExperienceProps {
  language: "id" | "en";
}

export default function Experience({ language }: ExperienceProps) {
  const [activeTab, setActiveTab] = useState<string>(experienceData[0].id);

  const activeExp = experienceData.find((exp) => exp.id === activeTab) || experienceData[0];

  return (
    <section
      id="experience"
      className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
            <span>{language === "id" ? "Kepemimpinan & Organisasi" : "Leadership & Organization"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {language === "id" ? "Pengalaman Organisasi" : "Organizational Experience"}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === "id"
              ? "Keterlibatan aktif saya dalam kepengurusan OSIS SMA Negeri Umbulsari selama dua periode kepemimpinan yang progresif."
              : "My active engagement within the Student Council (OSIS) of SMA Negeri Umbulsari across two progressive leadership terms."}
          </p>
        </div>

        {/* Custom Tabbed Organization Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto mt-10">
          
          {/* Left Column Tabs Panel */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 pl-2 mb-2">
              {language === "id" ? "Pilih Periode Kepengurusan:" : "Select Leadership Term:"}
            </h3>

            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 scrollbar-none">
              {experienceData.map((exp) => {
                const isActive = exp.id === activeTab;
                return (
                  <button
                    key={exp.id}
                    onClick={() => setActiveTab(exp.id)}
                    className={`flex-1 lg:flex-none text-left px-5 py-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-between gap-3 shrink-0 border duration-250 cursor-pointer ${
                      isActive
                        ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs border-indigo-100 dark:border-indigo-900"
                        : "bg-white/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-800 hover:bg-white/80 dark:hover:bg-slate-800/80"
                    }`}
                  >
                    <div>
                      <span className="block font-bold">
                        {exp.id === "osis-2"
                          ? language === "id"
                            ? "Periode 2: Sekretaris OSIS"
                            : "Term 2: General Secretary"
                          : language === "id"
                          ? "Periode 1: SEKBID 5"
                          : "Term 1: SEKBID 5 Chief"}
                      </span>
                      <span className="block text-xs font-mono opacity-80 mt-0.5">
                        {exp.period}
                      </span>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 transition-transform hidden lg:block ${
                      isActive ? "text-indigo-500 translate-x-0.5 -translate-y-0.5" : "text-slate-400"
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Quick Informative Highlight Info Box */}
            <div className="hidden lg:block bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-950/50 rounded-2xl p-5 mt-4 text-left">
              <Award className="w-5 h-5 text-indigo-500 mb-3" />
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                {language === "id" ? "Korelasi Sistem Informasi" : "Information Systems Synergy"}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2 text-justify">
                {language === "id"
                  ? "Keterlibatan administratif sebagai Sekretaris OSIS membantu saya melatih pemodelan proses bisnis, klasifikasi data kearsipan, serta manajemen alur kerja (workflow) organisasi di dunia nyata."
                  : "Serving as General Secretary cultivated my workflow automation skills, system modeling, corporate reporting, and large data classification, aligning perfectly with Information Systems tenets."}
              </p>
            </div>
          </div>

          {/* Right Column Details Display Screen */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
            {/* Background design accents */}
            <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/5 to-transparent rounded-bl-full pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Meta details (Role Title, Org, Term) */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400">
                      {activeExp.period}
                    </span>
                    <span className="inline-flex items-center text-xs font-semibold text-slate-400">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      {activeExp.location}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-950 dark:text-white leading-tight">
                    {language === "id" ? activeExp.role.id : activeExp.role.en}
                  </h3>

                  <p className="font-semibold text-slate-700 dark:text-slate-300">
                    {activeExp.organization}
                  </p>
                </div>

                {/* Section bullet item loops */}
                <div className="space-y-4 pt-1">
                  <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">
                    {language === "id" ? "Tanggung Jawab & Kontribusi Utama:" : "Key Responsibilities & Achievements:"}
                  </h4>

                  <div className="grid grid-cols-1 gap-4">
                    {(language === "id" ? activeExp.achievements.id : activeExp.achievements.en).map(
                      (item, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-3.5 p-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800/40 text-left"
                        >
                          <div className="p-1 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-500 shrink-0 mt-0.5">
                            {activeTab === "osis-2" ? (
                              <MailOpen className="w-4 h-4" />
                            ) : (
                              <ShieldCheck className="w-4 h-4" />
                            )}
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                            {item}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
