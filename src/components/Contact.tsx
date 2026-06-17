import React, { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Compass, Send, CheckCircle2, Copy, Check, MessageSquare, Trash2, Calendar, Smile } from "lucide-react";
import { personalData, educationData } from "../data";
import { ContactMessage } from "../types";

interface ContactProps {
  language: "id" | "en";
}

export default function Contact({ language }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [success, setSuccess] = useState(false);

  // Initial dummy messages for visitor feedback to make guest book look rich
  const defaultGreetings: ContactMessage[] = [
    {
      id: "greet-1",
      name: "Dosen Wali UM Jember",
      email: "wali@unmuhjember.ac.id",
      subject: "Apresiasi Portofolio",
      message: "Luar biasa Higha! Portofolio profesional yang sangat merepresentasikan nilai-nilai Program Studi Sistem Informasi. Sukses selalu studinya di Universitas Muhammadiyah Jember!",
      timestamp: "17 Jun 2026 09:30"
    },
    {
      id: "greet-2",
      name: "Rian Pratama (Alumni SMAN Umbulsari)",
      email: "rian@alumni.com",
      subject: "Salam Sukses",
      message: "Salut dengan sepak terjang mantan Sekretaris OSIS kita! Semangat terus kuliah Sistem Informasinya di Angkatan 2025 Bro Higha Giza!",
      timestamp: "16 Jun 2026 14:15"
    }
  ];

  useEffect(() => {
    const saved = localStorage.getItem("higha_portfolio_messages");
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        setMessages(defaultGreetings);
      }
    } else {
      setMessages(defaultGreetings);
      localStorage.setItem("higha_portfolio_messages", JSON.stringify(defaultGreetings));
    }
  }, []);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const newMsg: ContactMessage = {
      id: Date.now().toString(),
      name,
      email,
      subject: subject.trim() || (language === "id" ? "Pesan Umum" : "General Message"),
      message,
      timestamp: new Date().toLocaleDateString(language === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    const updated = [newMsg, ...messages];
    setMessages(updated);
    localStorage.setItem("higha_portfolio_messages", JSON.stringify(updated));

    // Clear form
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");

    // Trigger success feedback
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
  };

  const handleDeleteMessage = (id: string) => {
    const filtered = messages.filter((msg) => msg.id !== id);
    setMessages(filtered);
    localStorage.setItem("higha_portfolio_messages", JSON.stringify(filtered));
  };

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/60 transition-colors duration-300 bg-grid-pattern"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900">
            <Mail className="w-3.5 h-3.5" />
            <span>{language === "id" ? "Integrasi Kontak & Hubungan" : "Connect & Contact"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {language === "id" ? "Hubungi Saya & Guestbook" : "Contact Me & Guestbook"}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === "id"
              ? "Diskusikan kolaborasi penugasan akademik, proyek sistem informasi, atau kirimkan salam hangat di Guestbook."
              : "Let's discuss academic projects, information system collaborations, or simply leave a greeting in the Guestbook."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Column 1: Contact Methods / Direct address info */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-xl font-bold text-slate-950 dark:text-white text-left pl-1">
              {language === "id" ? "Informasi Kontak Utama" : "Direct Contacts"}
            </h3>

            <div className="space-y-4">
              {/* Address card */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 flex items-start space-x-4 text-left group">
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    {language === "id" ? "Alamat Domisili" : "Home Address"}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed text-justify">
                    {personalData.address}
                  </p>
                  <button
                    onClick={() => handleCopy(personalData.address, "addr")}
                    className="inline-flex items-center space-x-1 text-xs text-indigo-500 hover:text-indigo-600 mt-2 font-semibold group cursor-pointer"
                  >
                    {copiedKey === "addr" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{language === "id" ? "Tersalin!" : "Copied!"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{language === "id" ? "Salin Alamat" : "Copy Address"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Email Address card */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 flex items-start space-x-4 text-left">
                <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    {language === "id" ? "Surat Elektronik (Email)" : "Email Address"}
                  </h4>
                  <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200">
                    {personalData.email}
                  </p>
                  <div className="flex items-center space-x-3 mt-2">
                    <a
                      href={`mailto:${personalData.email}`}
                      className="inline-flex items-center space-x-1 text-xs text-indigo-500 hover:text-indigo-600 font-semibold"
                    >
                      <span>{language === "id" ? "Kirim Email" : "Direct Mail"}</span>
                    </a>
                    <span className="text-slate-300 dark:text-slate-700">|</span>
                    <button
                      onClick={() => handleCopy(personalData.email, "mail")}
                      className="inline-flex items-center space-x-1 text-xs text-indigo-500 hover:text-indigo-600 font-semibold cursor-pointer"
                    >
                      {copiedKey === "mail" ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedKey === "mail" ? (language === "id" ? "Tersalin!" : "Copied!") : (language === "id" ? "Salin" : "Copy")}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Telephone card */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 flex items-start space-x-4 text-left">
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    {language === "id" ? "Nomor Telepon & WhatsApp" : "Phone & WhatsApp"}
                  </h4>
                  <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200">
                    {personalData.phone}
                  </p>
                  <div className="flex items-center space-x-3 mt-2">
                    <a
                      href={`https://wa.me/62${personalData.phone.substring(1)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs text-indigo-500 hover:text-indigo-600 font-semibold"
                    >
                      <span>WhatsApp Chat</span>
                    </a>
                    <span className="text-slate-300 dark:text-slate-700">|</span>
                    <button
                      onClick={() => handleCopy(personalData.phone, "phone")}
                      className="inline-flex items-center space-x-1 text-xs text-indigo-500 hover:text-indigo-600 font-semibold cursor-pointer"
                    >
                      {copiedKey === "phone" ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedKey === "phone" ? (language === "id" ? "Tersalin!" : "Copied!") : (language === "id" ? "Salin" : "Copy")}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Geographic/Map Coordinates simulation card */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-md text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-bl-full" />
              <Compass className="w-8 h-8 text-indigo-400 mb-3" />
              <p className="text-xs font-mono text-indigo-300 uppercase tracking-widest font-bold">
                {language === "id" ? "Koordinat Regional" : "Geographic Coordinates"}
              </p>
              <h4 className="text-lg font-extrabold mt-1">Umbulsari, Jember</h4>
              <p className="text-xs text-slate-400 leading-relaxed mt-1 text-justify">
                {language === "id"
                  ? "Dusun Kandang Rejo, Kecamatan Umbulsari, Kabupaten Jember, Jawa Timur, Indonesia."
                  : "Dusun Kandang Rejo, Umbulsari Subdistrict, Jember Regency, East Java, Indonesia."}
              </p>
            </div>
          </div>

          {/* Column 2: Send Message details */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <h3 className="text-xl font-bold text-slate-950 dark:text-white pl-1">
              {language === "id" ? "Formulir Buku Tamu" : "Interactive Guestbook"}
            </h3>

            {/* Input Form itself */}
            <form onSubmit={handleSendMessage} className="space-y-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {language === "id" ? "Nama Pengirim" : "Your Name"} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={language === "id" ? "Nama lengkap Anda" : "Your full name"}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {language === "id" ? "Alamat Surat (Email)" : "Your Email"} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {language === "id" ? "Subjek Pesan" : "Subject"}
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={language === "id" ? "Maksud atau perihal pesan" : "What is this about?"}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {language === "id" ? "Isi Pesan Utama" : "Message Contents"} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={language === "id" ? "Tulis pesan atau ucapan hangat Anda di sini..." : "Write your greeting or message here..."}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-bold text-sm rounded-xl transition-all shadow-md group cursor-pointer"
              >
                <span>{language === "id" ? "Kirim Ke Buku Tamu" : "Submit Guestbook Greeting"}</span>
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {/* Toast alert banner */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-start space-x-3 text-emerald-800 dark:text-emerald-300 mt-4 mb-2"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-500" />
                    <div>
                      <p className="font-bold text-sm">
                        {language === "id" ? "Pesan Berhasil Terkirim!" : "Message Sent Successfully!"}
                      </p>
                      <p className="text-xs opacity-90 mt-0.5">
                        {language === "id"
                          ? "Terima kasih banyak, pesan Anda telah berhasil disimpan dan dipajang di bawah."
                          : "Thank you, your greeting has been stored and successfully displayed below."}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>

            {/* Display list of left messages (Buku Tamu list) */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center space-x-2 pl-1 mb-6 text-slate-950 dark:text-white font-bold">
                <MessageSquare className="w-5 h-5 text-indigo-500" />
                <span>
                  {language === "id" ? `Komentar & Ucapan Tamu (${messages.length})` : `Guest Greetings (${messages.length})`}
                </span>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <div className="text-center py-8 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-2xl">
                    <Smile className="w-8 h-8 text-slate-350 mx-auto mb-2" />
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {language === "id" ? "Belum ada pesan tamu. Jadilah yang pertama!" : "No greetings yet. Be the first to leave one!"}
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 rounded-xl bg-slate-50 dark:bg-slate-850/80 border border-slate-100 dark:border-slate-800 text-left flex justify-between gap-4 group"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="font-bold text-slate-850 dark:text-slate-100 text-sm">
                            {msg.name}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 bg-slate-150 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                            {msg.timestamp}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                          RE: {msg.subject}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed text-left text-justify">
                          {msg.message}
                        </p>
                      </div>

                      {/* Delete icon - so visitors can clear their entries as a clean playground tool */}
                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800 self-start cursor-pointer"
                        title="Delete greeting"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
