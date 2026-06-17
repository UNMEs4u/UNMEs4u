import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Calendar, Copy, Check, ArrowRight, Server, Database, GraduationCap } from "lucide-react";
import { personalData } from "../data";

interface HeroProps {
  language: "id" | "en";
}

export default function Hero({ language }: HeroProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const contactItems = [
    {
      icon: Mail,
      val: personalData.email,
      label: "Email",
      type: "email"
    },
    {
      icon: Phone,
      val: personalData.phone,
      label: language === "id" ? "No. HP" : "Phone",
      type: "phone"
    }
  ];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // The generated image path from image_generation tool:
  const avatarPath = "/src/assets/images/professional_avatar_1781687652339.jpg";

  return (
    <section
      id="profile"
      className="relative min-h-screen pt-24 pb-16 flex items-center bg-radial from-slate-50/50 via-white to-slate-100/30 dark:from-slate-950/20 dark:via-slate-900 dark:to-slate-950/40 bg-grid-pattern transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/90 dark:via-slate-900/40 dark:to-slate-900 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Summary Info column */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1 text-center lg:text-left">
            {/* Status Batch */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span className="text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-widest flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                {language === "id" ? "Sistem Informasi UM Jember" : "UM Jember Information Systems"}
              </span>
            </motion.div>

            {/* Profile Title & Name */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 dark:text-white tracking-tight"
              >
                {personalData.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-300 flex items-center justify-center lg:justify-start gap-2"
              >
                <span>{language === "id" ? personalData.major.id : personalData.major.en}</span>
              </motion.p>
            </div>

            {/* Structured Biography */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed text-sm sm:text-base font-normal text-justify"
            >
              {language === "id" ? personalData.bio.id : personalData.bio.en}
            </motion.p>

            {/* Personal Context Box (Birth details, Address) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-100 dark:border-slate-800 rounded-xl"
            >
              <div className="flex items-start space-x-3 text-left">
                <Calendar className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] font-mono uppercase text-slate-400 tracking-wider">
                    {language === "id" ? "Tempat, Tanggal Lahir" : "Date of Birth"}
                  </h4>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    {language === "id" ? personalData.birthInfo.id : personalData.birthInfo.en}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-left">
                <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] font-mono uppercase text-slate-400 tracking-wider">
                    {language === "id" ? "Alamat Domisili" : "Address"}
                  </h4>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 line-clamp-2">
                    {personalData.address}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons & Contact Shortcuts */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-2"
            >
              <button
                onClick={() => handleScrollTo("experience")}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 bg-slate-900 dark:bg-white dark:text-slate-950 text-white font-semibold text-sm rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-md group cursor-pointer"
              >
                <span>{language === "id" ? "Lihat Pengalaman & OSIS" : "Explore Experience"}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => handleScrollTo("contact")}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 border border-slate-200 text-slate-950 dark:text-white font-semibold text-sm rounded-xl transition-all shadow-xs cursor-pointer"
              >
                <span>{language === "id" ? "Hubungi Saya" : "Get In Touch"}</span>
              </button>
            </motion.div>

            {/* Contact Quick Clipboard Copy */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 border-t border-slate-100 dark:border-slate-800/80"
            >
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest mr-2 block w-full lg:w-auto mb-2 lg:mb-0">
                {language === "id" ? "Salin Kontak:" : "Copy Contact:"}
              </span>
              
              {contactItems.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedText === item.type;
                return (
                  <button
                    key={item.type}
                    onClick={() => copyToClipboard(item.val, item.type)}
                    className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-100/50 dark:hover:bg-slate-850 transition-colors shadow-2xs group cursor-pointer"
                    title={`Click to copy ${item.label}`}
                  >
                    <Icon className="w-3.5 h-3.5 opacity-70 group-hover:text-indigo-500" />
                    <span className="font-medium">{item.val}</span>
                    <span className="ml-1 pl-1.5 border-l border-slate-200 dark:border-slate-700">
                      {isCopied ? (
                        <Check className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-400 group-hover:text-slate-600" />
                      )}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Avatar and Dynamic Stats Panel column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl p-3 bg-gradient-to-tr from-slate-200 via-white to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 shadow-xl border border-slate-100 dark:border-slate-800"
            >
              {/* Decorative Tech Rings */}
              <div className="absolute inset-4 rounded-2xl border-2 border-dashed border-indigo-500/10 pointer-events-none" />
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-slate-900 dark:bg-white rounded-full flex items-center justify-center shadow-md animate-bounce duration-1000 hidden sm:flex">
                <Database className="w-5 h-5 text-white dark:text-slate-950" />
              </div>
              <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center shadow-md hidden sm:flex">
                <Server className="w-5 h-5 text-white" />
              </div>

              {/* Real profile image container */}
              <div className="w-full h-full rounded-2xl overflow-hidden relative group bg-slate-900">
                <img
                  src={avatarPath}
                  alt={personalData.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Information Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-bold text-white text-lg leading-tight">{personalData.name}</p>
                  <p className="text-xs text-slate-300 mt-1 uppercase tracking-wider font-mono">
                    {language === "id" ? "Sistem Informasi S1" : "Information Systems S1"}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Micro Grid Stats Card under the image */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4 w-full max-w-sm lg:max-w-md mt-8 px-2"
            >
              {personalData.stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center shadow-2xs hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
                >
                  <span className="block text-2xl font-black text-indigo-600 dark:text-indigo-400">
                    {stat.value}
                  </span>
                  <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                    {language === "id" ? stat.label.id : stat.label.en}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
