'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

const testimonials = [
  {
    quote: "SIMULTAN benar-benar membantu saya mempersiapkan mental dan strategi menghadapi UTBK. Hasilnya? Lolos di PTN impian!",
    author: "Aditya Pratama",
    role: "Mahasiswa UI 2025",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    quote: "Sistem simulasi yang realistis membuat saya terbiasa dengan tekanan waktu dan suasana ujian sesungguhnya.",
    author: "Siti Nurhaliza",
    role: "Mahasiswa ITB 2025",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    quote: "Pembahasan soal yang detail dan materi yang komprehensif sangat membantu saya memahami konsep yang sulit.",
    author: "Rahman Hidayat",
    role: "Mahasiswa UGM 2025",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-simultan-950">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="container mx-auto px-6 md:px-12 max-w-5xl text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-12"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mx-auto mb-8 border-4 border-simultan-500/30">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].author}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.blockquote
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tighter mb-8 leading-tight"
            >
              "{testimonials[current].quote}"
            </motion.blockquote>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <p className="text-xl md:text-2xl font-medium mb-2">
                {testimonials[current].author}
              </p>
              <p className="text-lg md:text-xl opacity-50">
                {testimonials[current].role}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current ? 'w-12 bg-simultan-500' : 'w-8 bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
