import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle, Sparkles } from 'lucide-react';
import emailjs from '@emailjs/browser';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import { contactInfo } from '../data/mockData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Data dari EmailJS
    const serviceId = 'service_8z8zggi';
    const templateId = 'template_hosat2p';
    const publicKey = 'JWS-i-HN4US9ZduHC';

    // Data yang akan dikirim ke template EmailJS
    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    // Kirim email dengan EmailJS
    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log('Email berhasil terkirim!', response.status, response.text);
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({ name: '', email: '', message: '' });
        }, 4000);
      })
      .catch((error) => {
        console.error('Gagal mengirim email:', error);
        alert('Gagal mengirim pesan, silakan coba lagi!');
      });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="kontak" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[40%] right-[-10%] w-[35rem] h-[35rem] bg-orange-500/5 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35rem] h-[35rem] bg-emerald-500/5 rounded-full blur-[100px] -z-10 animate-pulse-slow-delayed" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          tag="Hubungi Kami"
          title="Mari Berdiskusi & Berkolaborasi"
          subtitle="Ada pertanyaan, saran kerja sama, atau ingin bergabung menjadi bagian dari kami? Jangan ragu untuk mengirim pesan."
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-12">
          {/* Left Column: Contact info & Maps embed */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            {/* Info Cards */}
            <div className="flex flex-col gap-4">
              {/* Alamat */}
              <div className="flex gap-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0 shadow-md">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-sora">Sekretariat</h4>
                  <p className="text-sm md:text-base text-slate-300 font-poppins leading-relaxed mt-1">
                    {contactInfo.address}
                  </p>
                </div>
              </div>

              {/* Telepon */}
              <div className="flex gap-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 shadow-md">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-sora">Telepon</h4>
                  <p className="text-sm md:text-base text-slate-300 font-poppins mt-1">
                    {contactInfo.phone}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 shadow-md">
                  <Mail size={18} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-sora">Email Resmi</h4>
                  <div>
                    <p className="text-xs text-slate-500 font-poppins">Umum</p>
                    <p className="text-sm md:text-base text-slate-300 font-poppins">
                      {contactInfo.emails[0]}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-poppins">Kolaborasi & Sponsorship</p>
                    <p className="text-sm md:text-base text-slate-300 font-poppins">
                      {contactInfo.emails[1]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Container with glow border */}
            <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/20 p-2 shadow-2xl overflow-hidden aspect-[4/3] w-full">
              <iframe
                title="Lokasi Karang Taruna"
                src={contactInfo.mapEmbedUrl}
                className="w-full h-full rounded-2xl border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Modern Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-[2.5rem] border border-slate-800/85 bg-slate-900/40 p-8 md:p-10 backdrop-blur-md shadow-2xl text-left"
            >
              {/* Success message overlay popup */}
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-md p-6 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.8, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0.8 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 shadow-lg shadow-emerald-500/10"
                    >
                      <CheckCircle size={32} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white font-sora tracking-tight leading-tight">
                      Pesan Terkirim Sukses!
                    </h3>
                    <p className="text-slate-400 font-poppins text-sm md:text-base mt-2 max-w-md">
                      Terima kasih atas antusiasme Anda. Humas Ikatan Remaja RT.03 akan segera menindaklanjuti pesan Anda dalam waktu 1x24 jam.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
                <Sparkles size={12} className="animate-pulse" />
                Kirim Kritik & Saran
              </div>

              <h3 className="text-2xl font-bold text-white font-sora tracking-tight leading-tight mb-8">
                Formulir Kontak Kreatif
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Name field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-bold text-slate-400 font-sora uppercase tracking-wider">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Contoh: Muhammad Rendi"
                    className="px-5 py-3.5 rounded-xl border border-slate-800 bg-slate-950/50 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15 transition-all text-sm md:text-base font-poppins"
                  />
                </div>

                {/* Email field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-bold text-slate-400 font-sora uppercase tracking-wider">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Contoh: rendi@gmail.com"
                    className="px-5 py-3.5 rounded-xl border border-slate-800 bg-slate-950/50 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15 transition-all text-sm md:text-base font-poppins"
                  />
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-bold text-slate-400 font-sora uppercase tracking-wider">
                    Pesan Anda
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Tuliskan gagasan, pertanyaan, atau keluhan warga di sini..."
                    className="px-5 py-3.5 rounded-xl border border-slate-800 bg-slate-950/50 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15 transition-all text-sm md:text-base font-poppins resize-none"
                  />
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-4 justify-center"
                  icon={<Send size={16} />}
                >
                  Kirim Pesan Sekarang
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
