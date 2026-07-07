"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DestinationGalleryProps {
  images: string[];
}

export default function DestinationGallery({ images }: DestinationGalleryProps) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);
  
  const imagesPerPage = 4;
  const totalPages = Math.ceil(images.length / imagesPerPage);

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? "100%" : "-100%",
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setPage((prevPage) => {
      let nextPage = prevPage + newDirection;
      if (nextPage >= totalPages) nextPage = 0;
      if (nextPage < 0) nextPage = totalPages - 1;
      return nextPage;
    });
  };

  const currentImages = images.slice(
    page * imagesPerPage,
    (page + 1) * imagesPerPage
  );

  // Pad array if less than 4 on the last page for consistent layout
  const paddedImages = [...currentImages];
  while (paddedImages.length < 4 && images.length >= 4) {
    paddedImages.push(images[paddedImages.length % images.length]);
  }

  return (
    <div className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden group">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-3 md:gap-4 p-2 md:p-0"
        >
          {paddedImages.map((src, index) => {
            // Apply bento-grid layout rules
            let spanClasses = "";
            if (index === 0) {
              spanClasses = "col-span-2 row-span-2";
            } else if (index === 1) {
              spanClasses = "col-span-2 md:col-span-2 row-span-1";
            } else {
              spanClasses = "col-span-1 row-span-1";
            }

            return (
              <div key={`${page}-${index}`} className={`${spanClasses} relative overflow-hidden rounded-2xl`}>
                <img
                  src={src}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      {totalPages > 1 && (
        <div className="absolute inset-x-0 bottom-6 flex justify-between px-6 items-center pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => paginate(-1)}
            className="p-3 rounded-full bg-white/80 dark:bg-black/80 text-foreground backdrop-blur-md shadow-lg pointer-events-auto hover:bg-primary hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex space-x-2 pointer-events-auto bg-white/50 dark:bg-black/50 backdrop-blur-md px-3 py-2 rounded-full">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === page ? "bg-primary w-6" : "bg-foreground/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="p-3 rounded-full bg-white/80 dark:bg-black/80 text-foreground backdrop-blur-md shadow-lg pointer-events-auto hover:bg-primary hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
