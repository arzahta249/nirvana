"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Featured from "../components/Featured";
import Footer from "../components/Footer";
import { motion, AnimatePresence, wrap } from "framer-motion";
import { ChevronLeft, ChevronRight, TreePine, Map, Castle, Utensils } from "lucide-react";
import { useLanguage } from "../components/LanguageProvider";
import Link from "next/link";

const getHeroSlides = (t: any) => [
  {
    id: 1,
    title: t("hero.title1"),
    subtitle: t("hero.subtitle1"),
    image: "/5slide/slide_nirvana.png",
  },
  {
    id: 2,
    title: t("cat.desa"),
    subtitle: t("hero.subtitle2"),
    image: "/desa wisata/nglanggeren/sunset-embung-nglanggeran-1.jpg",
  },
  {
    id: 3,
    title: t("cat.exo"),
    subtitle: t("hero.subtitle3"),
    image: "/exowisata/pecaron/6358ffd133ad3.jpeg",
  },
  {
    id: 4,
    title: t("cat.budaya"),
    subtitle: t("hero.subtitle4"),
    image: "/wisata budaya/karaton jogja/Keraton Yogyakarta (1).jfif",
  },
  {
    id: 5,
    title: t("cat.kuliner"),
    subtitle: t("hero.subtitle5"),
    image: "/wisata kuliner/garang asem kudus/31625_garang-asem.webp",
  },
];

const sliderVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

// --- Category Data ---
const getCategories = (t: any) => [
  {
    id: "desa-wisata",
    title: t("cat.desa"),
    subtitle: t("hero.subtitle2"),
    icon: TreePine,
    color: "bg-card hover:bg-primary/5 border-border",
    textColor: "text-foreground group-hover:text-primary transition-colors",
    colSpan: "col-span-1 md:col-span-1",
    rowSpan: "row-span-1 md:row-span-2",
    images: [
      "/desa wisata/dieng/telaga-warna-dieng.jpg",
      "/desa wisata/nglanggeren/sunset-embung-nglanggeran-1.jpg",
      "/desa wisata/wonotirto/maxresdefault.jpg"
    ]
  },
  {
    id: "exowisata",
    title: t("cat.exo"),
    subtitle: t("hero.subtitle3"),
    icon: Map,
    color: "bg-card hover:bg-primary/5 border-border",
    textColor: "text-foreground group-hover:text-primary transition-colors",
    colSpan: "col-span-1 md:col-span-1",
    rowSpan: "row-span-1 md:row-span-1",
    images: [
      "/exowisata/karimunjawa/Karimun Jawa National Park, Jepara, Central Java, Indonesia_.jfif",
      "/exowisata/telaga warna dieng/Telaga Warna Dieng Plateau.jfif",
      "/exowisata/mengganti/Pantai Menganti Kebumen.jfif"
    ]
  },
  {
    id: "wisata-budaya",
    title: t("cat.budaya"),
    subtitle: t("hero.subtitle4"),
    icon: Castle,
    color: "bg-card hover:bg-primary/5 border-border",
    textColor: "text-foreground group-hover:text-primary transition-colors",
    colSpan: "col-span-1 md:col-span-1",
    rowSpan: "row-span-1 md:row-span-1",
    images: [
      "/wisata budaya/candi borobudur/Candi Borobudur Magelang Jawa Tengah.jfif",
      "/wisata budaya/karaton jogja/Keraton Yogyakarta (1).jfif",
      "/wisata budaya/kota lama semarang/Kota Lama Semarang Herritage.jfif"
    ]
  },
  {
    id: "wisata-kuliner",
    title: t("cat.kuliner"),
    subtitle: t("hero.subtitle5"),
    icon: Utensils,
    color: "bg-card hover:bg-primary/5 border-border",
    textColor: "text-foreground group-hover:text-primary transition-colors",
    colSpan: "col-span-1 md:col-span-2",
    rowSpan: "row-span-1 md:row-span-1",
    images: [
      "/wisata kuliner/lumpia semarang/Lumpia-Gang-Lombok--Kuliner-Legendaris-Kota-Semarang-news20220722-lumpia.jpg",
      "/wisata kuliner/gudeg ayam solo/Nasi-Gudeg-Adem-Ayem-Solo-adem-ayem-IG.jpg",
      "/wisata kuliner/sate buntel solo/wisatajiwa-wordpress-com.jpg"
    ]
  }
];

const CategoryCard = ({ category }: { category: any }) => {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % category.images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [category.images.length]);

  const Icon = category.icon;

  return (
    <Link href={`/kategori/${category.id}`} className={`relative group rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300 ${category.colSpan} ${category.rowSpan} ${category.color} flex flex-col justify-between p-6 md:p-8 border`}>
      {/* Auto Slider Images */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentImg}
            src={category.images[currentImg]}
            alt={category.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover object-center group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
          />
        </AnimatePresence>
      </div>

      {/* UI Overlay */}
      <div className="relative z-10 flex justify-between items-start">
        <div className={`w-14 h-14 rounded-2xl bg-background/90 backdrop-blur-md flex items-center justify-center shadow-sm border border-border/50`}>
          <Icon className={`w-7 h-7 text-primary`} />
        </div>
      </div>
      
      <div className="relative z-10 mt-auto pt-8">
        <h4 className={`text-2xl md:text-3xl font-extrabold mb-2 ${category.textColor}`}>{category.title}</h4>
        <p className={`text-sm md:text-base font-medium opacity-80 ${category.textColor}`}>{category.subtitle}</p>
      </div>
    </Link>
  );
};

export default function Home() {
  const { t } = useLanguage();
  const heroSlides = getHeroSlides(t);
  const categories = getCategories(t);

  // Hero Slider State
  const [[page, direction], setPage] = useState([0, 0]);
  const imageIndex = wrap(0, heroSlides.length, page);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* 1. Hero Section (Ultra-Smooth Manual Slider) */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-slate-900 mt-20">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={sliderVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              if (swipe < -10000 || offset.x < -100) {
                paginate(1);
              } else if (swipe > 10000 || offset.x > 100) {
                paginate(-1);
              }
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <img
                src={heroSlides[imageIndex].image}
                alt={heroSlides[imageIndex].title}
                className="h-full w-full object-cover object-center"
                draggable={false}
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="max-w-4xl"
              >
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg">
                  {heroSlides[imageIndex].title}
                </h1>
                <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto drop-shadow">
                  {heroSlides[imageIndex].subtitle}
                </p>
                <button className="pointer-events-auto px-8 py-4 bg-primary text-slate-900 font-bold rounded-full hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(135,206,235,0.4)]">
                  Explore Now
                </button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-12 flex justify-center items-center space-x-6 z-20">
          <button
            onClick={() => paginate(-1)}
            className="p-3 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-md transition-all hover:scale-110 border border-white/20"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Indicators */}
          <div className="flex space-x-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const newDirection = index > imageIndex ? 1 : -1;
                  setPage([page + (index - imageIndex), newDirection]);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === imageIndex ? "w-8 bg-primary" : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="p-3 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-md transition-all hover:scale-110 border border-white/20"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </section>

      {/* 2. Category Navigation Section (Specific Bento Grid + Auto-Slider) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">Explore Categories</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Find Your Perfect Escape
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 3. Featured Recommendations & Footer */}
      <Featured />
      <Footer />
    </main>
  );
}
