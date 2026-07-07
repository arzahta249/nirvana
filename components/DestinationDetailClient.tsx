"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, AtSign, Mail } from "lucide-react";
import { useMemo } from "react";
import { getCategoriesData } from "../lib/mockData";
import { getDestinationDetailsData } from "../lib/destinationDetails";
import { useLanguage } from "./LanguageProvider";
import Breadcrumbs from "./Breadcrumbs";

interface DestinationDetailClientProps {
  slug: string;
  id: string;
}

export default function DestinationDetailClient({ slug, id }: DestinationDetailClientProps) {
  const { t } = useLanguage();

  const mergedDestination = useMemo(() => {
    const categories = getCategoriesData(t);
    const details = getDestinationDetailsData(t);
    
    const category = categories[slug];
    if (!category) return null;
    
    const baseDestination = category.destinations.find((d) => d.id === id);
    if (!baseDestination) return null;
    
    const detailedData = details[id];
    if (!detailedData) return null;
    
    return {
      ...baseDestination,
      ...detailedData,
      categoryTitle: category.title
    };
  }, [t, slug, id]);

  if (!mergedDestination) return null;

  return (
    <>
      <Breadcrumbs 
        categorySlug={slug} 
        categoryTitle={mergedDestination.categoryTitle} 
        destinationName={mergedDestination.name} 
      />
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-24 mt-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden mb-12 shadow-2xl"
        >
          <img 
            src={mergedDestination.images[0]} 
            alt={mergedDestination.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-4 drop-shadow-lg">
                {mergedDestination.name}
              </h1>
              <div className="flex items-center text-primary-foreground font-semibold text-xl drop-shadow-md">
                <MapPin className="w-6 h-6 mr-2 text-primary" />
                <span className="text-white">{mergedDestination.location}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Editorial Context */}
        <div className="max-w-4xl mx-auto space-y-6 text-xl text-foreground/80 leading-relaxed font-light">
          {mergedDestination.detailedDescription.map((paragraph, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </section>

      {/* Guided Tour Section (Alternating Zig-Zag) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-32 space-y-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {t("detail.closer")} {mergedDestination.name}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <div className="space-y-32">
          {mergedDestination.guidedTour.map((stop, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div 
                key={index} 
                className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
              >
                {/* Image sliding in */}
                <motion.div 
                  initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                    <img 
                      src={stop.image} 
                      alt={stop.title} 
                      className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </motion.div>

                {/* Text fading/sliding in */}
                <motion.div 
                  initial={{ opacity: 0, x: isReversed ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="w-full lg:w-1/2"
                >
                  <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                    Detail Lengkap
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    {stop.title}
                  </h3>
                  <p className="text-lg text-foreground/70 leading-relaxed">
                    {stop.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Multimedia Experience */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
            {mergedDestination.id.startsWith("wk-") ? "Saksikan Kenikmatannya Wisata Kuliner" : t("detail.watch")}
          </h2>
          <p className="text-foreground/60">
            {mergedDestination.id.startsWith("wk-") 
              ? `Rasakan kenikmatan ${mergedDestination.name} melalui tayangan ini.`
              : t("detail.watchDesc").replace("{name}", mergedDestination.name)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black"
        >
          <iframe 
            src={mergedDestination.youtubeEmbedUrl} 
            title={`Video about ${mergedDestination.name}`}
            className="absolute top-0 left-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </motion.div>
      </section>

      {/* The Ecosystem Connection / Sub-Attractions */}
      {mergedDestination.id.startsWith("dw-") && (
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            {t("detail.explorePotential")}
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            {t("detail.exploreDesc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* Card 1: Exowisata */}
          <motion.a 
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group block relative overflow-hidden rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src="/exowisata/telaga sunyi/Telaga Sunyi Purwokerto.jfif" 
                alt="Curug Tersembunyi" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-emerald-500/90 text-white text-xs font-bold rounded-full backdrop-blur-md shadow-sm">
                {t("cat.exo")}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{t("detail.pot.exo.title") || "Curug Tersembunyi"}</h3>
              <p className="text-sm text-foreground/70 line-clamp-2 leading-relaxed">{t("detail.pot.exo.desc") || "Eksplorasi air terjun alami dengan suasana asri yang menyejukkan hati dan menjauhkan dari hiruk pikuk."}</p>
            </div>
          </motion.a>

          {/* Card 2: Wisata Budaya */}
          <motion.a 
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group block relative overflow-hidden rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src="/desa wisata/dieng/candi arjuna.jpg" 
                alt="Festival Tari Tradisional" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-indigo-500/90 text-white text-xs font-bold rounded-full backdrop-blur-md shadow-sm">
                {t("cat.budaya")}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{t("detail.pot.bud.title") || "Festival Tari Tradisional"}</h3>
              <p className="text-sm text-foreground/70 line-clamp-2 leading-relaxed">{t("detail.pot.bud.desc") || "Saksikan pementasan seni tari lokal yang penuh makna dan cerita warisan leluhur yang dijaga turun temurun."}</p>
            </div>
          </motion.a>

          {/* Card 3: Wisata Kuliner */}
          <motion.a 
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group block relative overflow-hidden rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src="/wisata kuliner/nasi gandul pati/Nasi-gandul.webp" 
                alt="Hidangan Khas Desa" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-orange-500/90 text-white text-xs font-bold rounded-full backdrop-blur-md shadow-sm">
                {t("cat.kuliner")}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{t("detail.pot.kul.title") || "Hidangan Khas Desa"}</h3>
              <p className="text-sm text-foreground/70 line-clamp-2 leading-relaxed">{t("detail.pot.kul.desc") || "Nikmati sajian masakan otentik dengan rempah pilihan hasil bumi lokal yang menggugah selera."}</p>
            </div>
          </motion.a>
        </div>
      </section>
      )}

      {/* Local Manager Contact Card (Strict Plain Text Formatting) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full mb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="bg-primary/5 border border-primary/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 backdrop-blur-sm"
        >
          <div className="w-full md:w-1/2">
            <h3 className="text-2xl font-bold text-foreground mb-2">{t("detail.manager")}</h3>
            <p className="text-foreground/70 text-lg mb-6 md:mb-0 leading-relaxed">
              {t("detail.managerDesc").replace("{name}", mergedDestination.manager.name)}
            </p>
          </div>
          
          <div className="flex flex-col gap-4 w-full md:w-auto text-foreground/80 font-medium">
            <div className="flex items-center">
              <Phone className="w-5 h-5 mr-3 text-primary" />
              <span>{mergedDestination.manager.phone}</span>
            </div>
            <div className="flex items-center">
              <AtSign className="w-5 h-5 mr-3 text-primary" />
              <span>{mergedDestination.manager.instagram}</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-5 h-5 mr-3 text-primary" />
              <span>{mergedDestination.manager.email}</span>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
