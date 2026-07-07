"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import DestinationGallery from "./DestinationGallery";
import { getCategoriesData } from "../lib/mockData";
import { useLanguage } from "./LanguageProvider";
import { notFound } from "next/navigation";

interface CategoryClientViewProps {
  slug: string;
}

export default function CategoryClientView({ slug }: CategoryClientViewProps) {
  const { t } = useLanguage();
  
  const data = useMemo(() => {
    const categoriesData = getCategoriesData(t);
    return categoriesData[slug];
  }, [slug, t]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = slug === "all" ? 12 : 4;
  
  if (!data) {
    return null;
  }
  
  // Calculate total pages
  const totalPages = Math.ceil(data.destinations.length / itemsPerPage);
  
  // Get current destinations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDestinations = data.destinations.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Smooth scroll back to top of list
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  return (
    <>
      {/* Integrated Category Hero Photo */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mt-12 mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden group h-[400px] md:h-[500px] shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col items-center justify-center text-center">
          
          <img src={data.destinations[0]?.images[0]} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={data.title} />
          
          {/* Subtle dark overlay for text readability without any blur, keeping image sharp */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500" />
          
          <div className="relative z-10 px-4 md:px-8 max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-6 drop-shadow-lg">
              {data.title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 leading-relaxed font-medium drop-shadow-md">
              {data.description}
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Destinations List */}
      <section className={`pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full min-h-[800px] ${slug !== "all" ? "space-y-32" : ""}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className={slug === "all" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-32"}
          >
            {currentDestinations.map((destination, index) => {
              // True index across pagination
              const actualIndex = indexOfFirstItem + index;
              
              if (slug === "all") {
                return (
                  <motion.a
                    key={destination.id}
                    href={`/kategori/${data.slug}/${destination.id}`}
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 12) * 0.1, type: "spring", stiffness: 100 }}
                    className="group relative rounded-3xl overflow-hidden aspect-[3/4] block shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] transition-all duration-500"
                  >
                    <img 
                      src={destination.images[0]} 
                      alt={destination.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    
                    {/* Modern subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 opacity-70 group-hover:opacity-50 transition-opacity duration-500" />
                    
                    {/* Top Right Floating Arrow */}
                    <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 delay-100">
                      <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white p-3 rounded-full shadow-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </div>
                    </div>
                    
                    {/* Glassmorphism Content Block */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col justify-end">
                      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="flex items-center text-white/80 mb-2 space-x-1 opacity-80 group-hover:opacity-100 transition-opacity">
                          <MapPin className="w-4 h-4 text-primary drop-shadow-md" />
                          <span className="text-xs font-bold tracking-widest uppercase drop-shadow-md">{destination.location}</span>
                        </div>
                        <h3 className="text-2xl font-extrabold text-white leading-tight drop-shadow-lg">
                          {destination.name}
                        </h3>
                        
                        {/* Elegant reveal for the button */}
                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                          <div className="overflow-hidden">
                            <div className="pt-4 flex items-center text-primary font-bold text-sm tracking-wide">
                              <span>Selengkapnya</span>
                              <div className="ml-3 w-12 h-[2px] bg-primary relative overflow-hidden rounded-full">
                                <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 delay-300" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.a>
                );
              }

              return (
                <motion.div 
                  key={destination.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className={`flex flex-col ${actualIndex % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
                >
                  {/* Context/Profile */}
                  <div className="w-full lg:w-1/3 flex flex-col justify-center">
                    <div className="mb-4">
                      <span className="text-sm font-bold tracking-widest uppercase text-primary mb-2 block">
                        Destination 0{actualIndex + 1}
                      </span>
                      <h2 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight mb-4">
                        {destination.name}
                      </h2>
                      <div className="flex items-center text-foreground/60 mb-6 font-medium">
                        <MapPin className="w-5 h-5 mr-2 text-primary" />
                        {destination.location}
                      </div>
                    </div>
                    <p className="text-lg text-foreground/70 leading-relaxed mb-8">
                      {destination.description}
                    </p>
                    <a 
                      href={`/kategori/${data.slug}/${destination.id}`}
                      className="self-start px-8 py-3 rounded-full bg-foreground text-background font-bold hover:bg-primary hover:text-white transition-all transform hover:scale-105 inline-block"
                    >
                      Explore Details
                    </a>
                  </div>

                  {/* Inline Image Gallery */}
                  <div className="w-full lg:w-2/3">
                    <DestinationGallery images={destination.images} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Client-Side Pagination Controls */}
        {totalPages > 1 && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center items-center space-x-4 pt-12 border-t border-border/50"
          >
            <button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`p-2 rounded-full transition-colors ${
                currentPage === 1 
                  ? 'text-foreground/30 cursor-not-allowed' 
                  : 'text-foreground hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-10 h-10 rounded-full font-bold text-sm transition-all ${
                    currentPage === page
                      ? 'bg-primary text-white shadow-lg scale-110'
                      : 'bg-foreground/5 text-foreground hover:bg-primary/20'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-full transition-colors ${
                currentPage === totalPages 
                  ? 'text-foreground/30 cursor-not-allowed' 
                  : 'text-foreground hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </section>
    </>
  );
}
