"use client";

import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import { useLanguage } from "../components/LanguageProvider";
import { getCategoriesData } from "../lib/mockData";
import Link from "next/link";

export default function Featured() {
  const { t } = useLanguage();
  const categoriesData = getCategoriesData(t);
  
  // Dynamically map from categoriesData instead of hardcoded strings
  const recommendations = [
    {
      id: "dw-2",
      slug: "desa-wisata",
      category: t("cat.desa"),
      title: categoriesData["desa-wisata"].destinations.find(d => d.id === "dw-2")?.name || "Desa Wisata Wonotirto",
      location: categoriesData["desa-wisata"].destinations.find(d => d.id === "dw-2")?.location || "Temanggung, Jawa Tengah",
      rating: "4.9",
      image: "/desa wisata/wonotirto/117835189_3200531030014666_6295743492162441042_n.jpg",
      description: categoriesData["desa-wisata"].destinations.find(d => d.id === "dw-2")?.description || "Pesona alam pegunungan dan keasrian tradisi kaki Gunung Sumbing.",
    },
    {
      id: "ew-2",
      slug: "exowisata",
      category: t("cat.exo"),
      title: categoriesData["exowisata"].destinations.find(d => d.id === "ew-2")?.name || "Pantai Pecaron",
      location: categoriesData["exowisata"].destinations.find(d => d.id === "ew-2")?.location || "Kebumen, Jawa Tengah",
      rating: "4.8",
      image: "/exowisata/pecaron/Pantai Pecaron, Kebumen.jfif",
      description: categoriesData["exowisata"].destinations.find(d => d.id === "ew-2")?.description || "Surga tersembunyi berpasir putih dengan deburan ombak laut selatan yang menenangkan jiwa.",
    },
    {
      id: "wb-5",
      slug: "wisata-budaya",
      category: t("cat.budaya"),
      title: categoriesData["wisata-budaya"].destinations.find(d => d.id === "wb-5")?.name || "Candi Borobudur",
      location: categoriesData["wisata-budaya"].destinations.find(d => d.id === "wb-5")?.location || "Magelang, Jawa Tengah",
      rating: "5.0",
      image: "/desa wisata/borobudur/Candi-Borobudur-1.jpg",
      description: categoriesData["wisata-budaya"].destinations.find(d => d.id === "wb-5")?.description || "Situs warisan dunia UNESCO dengan kemegahan arsitektur Buddha kuno terbesar di dunia.",
    },
    {
      id: "wk-4",
      slug: "wisata-kuliner",
      category: t("cat.kuliner"),
      title: categoriesData["wisata-kuliner"].destinations.find(d => d.id === "wk-4")?.name || "Garang Asem",
      location: categoriesData["wisata-kuliner"].destinations.find(d => d.id === "wk-4")?.location || "Kudus, Jawa Tengah",
      rating: "4.8",
      image: "/wisata kuliner/garang asem kudus/31625_garang-asem.webp",
      description: categoriesData["wisata-kuliner"].destinations.find(d => d.id === "wk-4")?.description || "Ledakan kesegaran ayam kampung kukus berpadu sari asam belimbing wuluh dan pedasnya cabai rawit.",
    },
  ];

  return (
    <section className="py-24 bg-card px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">{t("feat.top")}</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight" dangerouslySetInnerHTML={{__html: t("feat.title")}}></h3>
          </div>
          <Link href="/kategori/all">
            <button className="mt-6 md:mt-0 px-6 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors duration-300">
              {t("feat.viewAll")}
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {recommendations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group flex flex-col sm:flex-row bg-background rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-border transition-all duration-300 ${
                index % 2 !== 0 ? "lg:translate-y-12" : ""
              }`}
            >
              <div className="relative w-full sm:w-2/5 h-64 sm:h-auto overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 dark:bg-black/80 backdrop-blur-sm text-xs font-bold rounded-full text-foreground">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-center w-full sm:w-3/5">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-2xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                    <a href={`/kategori/${item.slug}/${item.id}`}>{item.title}</a>
                  </h4>
                  <div className="flex items-center space-x-1 bg-primary/10 px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm font-bold text-primary">{item.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-foreground/60 mb-6">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">{item.location}</span>
                </div>

                <p className="text-foreground/70 text-sm leading-relaxed mb-6 line-clamp-3">
                  {item.description}
                </p>

                <div className="mt-auto">
                  <a href={`/kategori/${item.slug}/${item.id}`} className="text-sm font-bold text-foreground hover:text-primary transition-colors flex items-center">
                    {t("feat.discover")}
                    <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
