"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, AtSign, Hash, Send } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useLanguage } from "../../components/LanguageProvider";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-background flex flex-col overflow-hidden">
      <Navbar />
      
      {/* Header Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-40 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground mb-6">
            {t("contact.title")}
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 leading-relaxed font-light max-w-2xl mx-auto">
            {t("contact.desc")}
          </p>
        </motion.div>
      </section>

      {/* Bento Box Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full mb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px]">
          
          {/* Card 1: WhatsApp/Phone */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 bg-primary/5 border border-primary/10 rounded-3xl p-8 flex flex-col justify-between hover:bg-primary/10 transition-colors"
          >
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">{t("contact.general")}</p>
              <p className="text-3xl font-bold text-foreground tracking-tight">+62 823 1416 9288</p>
              <p className="text-xl font-medium text-foreground/60 mt-1">+62 812 3456 7891</p>
            </div>
          </motion.div>

          {/* Card 2: Email */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-5 bg-card border border-border rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="w-14 h-14 rounded-full bg-foreground/5 flex items-center justify-center text-foreground mb-4">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-2">{t("contact.email")}</p>
              <p className="text-2xl font-bold text-foreground">hello@nirvana.id</p>
              <p className="text-lg font-medium text-foreground/60 mt-1">support@nirvana.id</p>
            </div>
          </motion.div>

          {/* Card 3: Office Location */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-8 relative rounded-3xl overflow-hidden group border border-border shadow-sm"
          >
            {/* Map Placeholder Image */}
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
              alt="Map Location" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60 dark:opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
            
            <div className="relative h-full p-8 flex flex-col justify-center max-w-md">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">{t("contact.hq")}</p>
              <p className="text-2xl font-bold text-foreground mb-3">Tegal Tech Hub</p>
              <p className="text-foreground/80 leading-relaxed">
                Pemalang, Pulosari<br />
                Ds. Gambuhan RT 09 RW 10<br />
                Jawa Tengah, Indonesia
              </p>
            </div>
          </motion.div>

          {/* Card 4: Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4 bg-card border border-border rounded-3xl p-8 flex flex-col shadow-sm"
          >
            <p className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-8">{t("contact.social")}</p>
            <div className="space-y-6 flex-1 flex flex-col justify-center">
              <div className="flex items-center group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <AtSign className="w-6 h-6" />
                </div>
                <span className="text-xl font-semibold text-foreground">@nirvana_explore</span>
              </div>
              <div className="flex items-center group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Hash className="w-6 h-6" />
                </div>
                <span className="text-xl font-semibold text-foreground">@nirvana_id</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
