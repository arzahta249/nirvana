"use client";

import { motion } from "framer-motion";
import { TreePine, Map, Castle, Utensils } from "lucide-react";

const categories = [
  {
    title: "Desa Wisata",
    description: "Authentic local village experiences",
    icon: TreePine,
    color: "bg-emerald-100 dark:bg-emerald-900/40",
    textColor: "text-emerald-700 dark:text-emerald-300",
    colSpan: "col-span-1 md:col-span-2",
    rowSpan: "row-span-1 md:row-span-2",
    img: "/desa wisata/nglanggeren/sunset-embung-nglanggeran-1.jpg"
  },
  {
    title: "Exowisata",
    description: "Untouched exotic natural wonders",
    icon: Map,
    color: "bg-blue-100 dark:bg-blue-900/40",
    textColor: "text-blue-700 dark:text-blue-300",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
  {
    title: "Wisata Budaya",
    description: "Rich cultural heritage and history",
    icon: Castle,
    color: "bg-purple-100 dark:bg-purple-900/40",
    textColor: "text-purple-700 dark:text-purple-300",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
  {
    title: "Wisata Kuliner",
    description: "Exquisite local delicacies",
    icon: Utensils,
    color: "bg-orange-100 dark:bg-orange-900/40",
    textColor: "text-orange-700 dark:text-orange-300",
    colSpan: "col-span-1 md:col-span-2",
    rowSpan: "row-span-1",
  },
];

export default function CategoryNav() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">Explore Categories</h2>
        <h3 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
          Find Your Perfect Escape
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[180px]">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              whileHover={{ scale: 0.98, y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300 ${category.colSpan} ${category.rowSpan} ${category.color} flex flex-col justify-between p-8 border border-border/50`}
            >
              {/* Background Image for large card */}
              {category.img && (
                <div className="absolute inset-0 z-0">
                  <img src={category.img} alt={category.title} className="w-full h-full object-cover opacity-20 dark:opacity-40 group-hover:opacity-30 transition-opacity duration-500" />
                </div>
              )}

              <div className="relative z-10 flex justify-between items-start">
                <div className={`p-4 rounded-2xl bg-white/50 dark:bg-black/20 backdrop-blur-md ${category.textColor}`}>
                  <Icon className="w-8 h-8" />
                </div>
                {/* Micro interaction indicator */}
                <div className="w-10 h-10 rounded-full bg-white/30 dark:bg-black/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                  <span className={category.textColor}>→</span>
                </div>
              </div>
              
              <div className="relative z-10 mt-auto">
                <h4 className={`text-2xl font-bold mb-2 ${category.textColor}`}>{category.title}</h4>
                <p className={`text-sm font-medium opacity-80 ${category.textColor}`}>{category.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
