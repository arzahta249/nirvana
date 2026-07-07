"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Discover Nirvana",
    subtitle: "Your gateway to Indonesia's most breathtaking experiences.",
    image: "/5slide/slide_nirvana.png",
  },
  {
    id: 2,
    title: "Desa Wisata",
    subtitle: "Immerse yourself in authentic village life and local traditions.",
    image: "/desa wisata/borobudur/Candi-Borobudur-1.jpg",
  },
  {
    id: 3,
    title: "Ekowisata",
    subtitle: "Explore untouched natural wonders and exotic landscapes.",
    image: "/exowisata/pecaron/6358ffd133ad3.jpeg",
  },
  {
    id: 4,
    title: "Wisata Budaya",
    subtitle: "Experience the rich heritage and cultural majesty of Indonesia.",
    image: "/desa wisata/borobudur/2-1024x576.jpg",
  },
  {
    id: 5,
    title: "Wisata Kuliner",
    subtitle: "Taste the exquisite and diverse flavors of local cuisine.",
    image: "/wisata kuliner/garang asem kudus/31625_garang-asem.webp",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants: Variants = {
    hiddenRight: {
      x: "100%",
      opacity: 0,
    },
    hiddenLeft: {
      x: "-100%",
      opacity: 0,
    },
    visible: {
      x: "0",
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.4,
      },
    },
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1 === slides.length ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 < 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-slate-900 mt-20">
      <AnimatePresence initial={false} custom={direction}>
        {slides.map((slide, index) => {
          if (index !== current) return null;
          return (
            <motion.div
              key={slide.id}
              custom={direction}
              variants={slideVariants}
              initial={direction > 0 ? "hiddenRight" : "hiddenLeft"}
              animate="visible"
              exit="exit"
              className="absolute inset-0"
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
                {/* Gradient overlay for sophisticated look */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="max-w-4xl"
                >
                  <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto drop-shadow">
                    {slide.subtitle}
                  </p>
                  <button className="px-8 py-4 bg-primary text-slate-900 font-bold rounded-full hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(135,206,235,0.4)]">
                    Explore Now
                  </button>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-12 flex justify-center items-center space-x-6 z-10">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-md transition-all hover:scale-110 border border-white/20"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Indicators */}
        <div className="flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > current ? 1 : -1);
                setCurrent(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${index === current ? "w-8 bg-primary" : "w-2 bg-white/50"
                }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-md transition-all hover:scale-110 border border-white/20"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
