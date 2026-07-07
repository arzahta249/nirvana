"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useLanguage } from "../../components/LanguageProvider";

export default function AboutPage() {
  const { t } = useLanguage();

  const teamMembers = [
    {
      name: "MOCHAMAD ALIFI ARZAHTA",
      role: "Mahasiswa",
      institute: "Universitas Pancasakti Tegal",
      study: "Teknik Informatika",
      address: "Pemalang, Pulosari, ds gambuhan rt 09 rw 10",
      phone: "082314169288",
      email: "marzaaligi@gmail.com",
      image: "/arza.jpeg"
    },
    {
      name: "NUR MUHAMMAD ARYA NATA",
      role: "Mahasiswa",
      institute: "Universitas Pancasakti Tegal",
      study: "Teknik Informatika",
      address: "Cikeusal kidul, Rt 01, Rw 02, Kec. Ketanggungan, Kab. Brebes",
      phone: "082138380109",
      email: "muhammadaryanurulfata@gmail.com",
      image: "arya.jpeg"
    },
    {
      name: "INDRA HERMAWAN",
      role: "Mahasiswa",
      institute: "Universitas Pancasakti Tegal",
      study: "Teknik Informatika",
      address: "Dukuhwaru, Rt 02, Rw 01, Kec. Dukuhwaru, Kab. Tegal",
      phone: "0895379181595",
      email: "indrahermawan1175@gmail.com",
      image: "/indra.jpeg"
    }
  ];

  return (
    <main className="min-h-screen bg-background flex flex-col overflow-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-40 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground mb-8">
            {t("about.title")}
          </h1>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-light mb-6">
              {t("about.desc1")}
            </p>
            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed font-light">
              {t("about.desc2")}
            </p>
          </div>
        </motion.div>
      </section>

      {/* The Team Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {t("about.team")}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-card border border-border/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-primary font-medium tracking-wide">{member.role}</p>
                </div>
              </div>
              
              <div className="p-8 space-y-5 bg-background">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground uppercase tracking-wider">{t("about.education")}</p>
                  <p className="text-foreground/80">{member.institute}</p>
                  <p className="text-foreground/60 text-sm">{member.study}</p>
                </div>
                
                <hr className="border-border/50" />

                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 mr-3 mt-0.5 text-primary shrink-0" />
                    <span className="text-foreground/80 text-sm leading-relaxed">{member.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-3 text-primary shrink-0" />
                    <span className="text-foreground/80 text-sm">{member.phone}</span>
                  </div>
                  <div className="flex items-center overflow-hidden">
                    <Mail className="w-5 h-5 mr-3 text-primary shrink-0" />
                    <span className="text-foreground/80 text-sm truncate">{member.email}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
