'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Preloader from '@/components/Preloader';
import SequenceScroll from '@/components/SequenceScroll';
import TextReveal from '@/components/TextReveal';
import CountUp from '@/components/CountUp';
import TestimonialSlider from '@/components/TestimonialSlider';
import MagneticButton from '@/components/MagneticButton';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      <SmoothScroll>
        <main className="bg-navy-950 text-slate-50">
          <Navbar />
          
          {/* Hero Section - Scrollytelling */}
          <section id="home">
            <SequenceScroll onLoadComplete={() => {}} />
          </section>

          {/* Main Content - Overlaps hero with negative margin */}
          <div className="-mt-[100vh] relative z-10">
            
            {/* About Section with Text Reveal */}
            <section id="about" className="min-h-screen bg-navy-950 flex items-center justify-center px-6 md:px-12 py-24">
              <div className="container mx-auto max-w-6xl">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="space-y-8"
                >
                  <h2 className="text-sm uppercase tracking-widest opacity-50 mb-12">Tentang SIMULTAN</h2>
                  <TextReveal
                    text="SIMULTAN adalah platform simulasi ujian masuk perguruan tinggi negeri yang dirancang untuk memberikan pengalaman ujian paling realistis. Dengan ribuan soal berkualitas, sistem penilaian akurat, dan analisis mendalam, kami membantu siswa mempersiapkan diri secara maksimal menghadapi UTBK dan ujian mandiri PTN."
                    className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tighter leading-tight"
                  />
                </motion.div>
              </div>
            </section>

            {/* Benefits Section - Bento Grid */}
            <section id="benefits" className="min-h-screen bg-navy-950 px-6 md:px-12 py-24">
              <div className="container mx-auto max-w-7xl">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-sm uppercase tracking-widest opacity-50 mb-12"
                >
                  Manfaat SIMULTAN
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Large Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="md:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-simultan-900 to-simultan-950 p-8 md:p-12 h-[500px] md:h-full cursor-pointer border border-simultan-800/30"
                  >
                    <div className="relative z-10 h-full flex flex-col justify-between">
                      <div>
                        <div className="w-16 h-16 rounded-2xl bg-simultan-500/10 flex items-center justify-center mb-6">
                          <svg className="w-8 h-8 text-simultan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
                          Simulasi<br />Realistis
                        </h3>
                        <p className="text-lg opacity-80 max-w-md">
                          Rasakan suasana ujian yang sesungguhnya dengan timer, interface, dan tingkat kesulitan yang sama dengan UTBK
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm uppercase tracking-wider group-hover:gap-4 transition-all">
                        <span>Pelajari Lebih Lanjut</span>
                        <motion.span
                          animate={{ x: [0, 5, 0] }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                          →
                        </motion.span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=800&fit=crop')] bg-cover bg-center opacity-5 group-hover:scale-110 group-hover:opacity-10 transition-all duration-700" />
                  </motion.div>

                  {/* Small Cards */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="group relative overflow-hidden rounded-3xl bg-navy-900/50 backdrop-blur border border-simultan-800/20 p-8 h-64 cursor-pointer hover:bg-navy-900/70 hover:border-simultan-700/40 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tighter mb-2">Analisis Mendalam</h3>
                    <p className="text-sm opacity-70">Laporan detail untuk setiap tryout</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="group relative overflow-hidden rounded-3xl bg-navy-900/50 backdrop-blur border border-simultan-800/20 p-8 h-64 cursor-pointer hover:bg-navy-900/70 hover:border-simultan-700/40 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-simultan-500/10 flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-simultan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tighter mb-2">Bank Soal Lengkap</h3>
                    <p className="text-sm opacity-70">Ribuan soal dari tahun-tahun sebelumnya</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="group relative overflow-hidden rounded-3xl bg-navy-900/50 backdrop-blur border border-simultan-800/20 p-8 h-64 cursor-pointer hover:bg-navy-900/70 hover:border-simultan-700/40 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tighter mb-2">Ranking Nasional</h3>
                    <p className="text-sm opacity-70">Bandingkan kemampuanmu dengan peserta lain</p>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Stats Section */}
            <section className="min-h-screen bg-gradient-to-b from-navy-950 to-simultan-950 flex items-center justify-center px-6 md:px-12 py-24">
              <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                  >
                    <h3 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 bg-gradient-to-r from-simultan-400 to-simultan-600 bg-clip-text text-transparent">
                      <CountUp end={50000} suffix="+" />
                    </h3>
                    <p className="text-xl opacity-70">Peserta Aktif</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                      <CountUp end={85} suffix="%" />
                    </h3>
                    <p className="text-xl opacity-70">Tingkat Keberhasilan</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <h3 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 bg-gradient-to-r from-simultan-400 to-simultan-600 bg-clip-text text-transparent">
                      <CountUp end={200} suffix="+" />
                    </h3>
                    <p className="text-xl opacity-70">Try Out Tersedia</p>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Testimonial Section */}
            <section id="testimonials">
              <TestimonialSlider />
            </section>

            {/* CTA Section */}
            <section id="register" className="min-h-screen relative overflow-hidden flex items-center justify-center px-6 md:px-12 py-24">
              {/* Animated Background */}
              <div className="absolute inset-0 z-0 bg-navy-950">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute top-1/4 left-1/4 w-96 h-96 bg-simultan-500/10 rounded-full blur-3xl"
                />
                <motion.div
                  animate={{
                    scale: [1.2, 1, 1.2],
                    rotate: [90, 0, 90],
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl"
                />
              </div>

              <div className="relative z-10 text-center max-w-4xl">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="space-y-8"
                >
                  <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight">
                    Siap Wujudkan<br />Impian Kuliah?
                  </h2>
                  <p className="text-xl md:text-2xl opacity-70 max-w-2xl mx-auto">
                    Bergabunglah dengan ribuan siswa yang telah berhasil lolos ke PTN impian mereka melalui SIMULTAN
                  </p>
                  <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <MagneticButton className="px-12 py-6 bg-gradient-to-r from-simultan-600 to-simultan-500 hover:from-simultan-700 hover:to-simultan-600 text-white rounded-full text-lg font-semibold transition-all shadow-2xl shadow-simultan-500/50">
                      Daftar Sekarang
                    </MagneticButton>
                    <button className="px-12 py-6 bg-navy-800/50 hover:bg-navy-700/50 backdrop-blur text-white rounded-full text-lg font-semibold transition-all border border-simultan-500/30">
                      Pelajari Lebih Lanjut
                    </button>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Footer */}
            <footer className="bg-navy-950 border-t border-simultan-800/20 px-6 md:px-12 py-16">
              <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                  <div>
                    <h3 className="text-3xl font-bold tracking-tighter mb-6">SIMULTAN</h3>
                    <p className="opacity-70">Simulasi Ujian Masuk Perguruan Tinggi Negeri terpercaya sejak 2020</p>
                  </div>

                  <div>
                    <h4 className="text-sm uppercase tracking-wider opacity-50 mb-4">Navigasi</h4>
                    <ul className="space-y-2">
                      <li><a href="#home" className="hover:text-simultan-400 transition-colors">Beranda</a></li>
                      <li><a href="#about" className="hover:text-simultan-400 transition-colors">Tentang</a></li>
                      <li><a href="#benefits" className="hover:text-simultan-400 transition-colors">Manfaat</a></li>
                      <li><a href="#testimonials" className="hover:text-simultan-400 transition-colors">Testimoni</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm uppercase tracking-wider opacity-50 mb-4">Kontak</h4>
                    <ul className="space-y-2">
                      <li className="opacity-70">halo@simultan.id</li>
                      <li className="opacity-70">+62 812 3456 7890</li>
                      <li className="opacity-70">Jakarta, Indonesia</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm uppercase tracking-wider opacity-50 mb-4">Ikuti Kami</h4>
                    <ul className="space-y-2">
                      <li><a href="#" className="hover:text-simultan-400 transition-colors">Instagram</a></li>
                      <li><a href="#" className="hover:text-simultan-400 transition-colors">Twitter</a></li>
                      <li><a href="#" className="hover:text-simultan-400 transition-colors">WhatsApp</a></li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-sm opacity-50">© 2026 SIMULTAN. All rights reserved.</p>
                  <div className="flex gap-6 text-sm opacity-50">
                    <a href="#" className="hover:opacity-100 transition-opacity">Kebijakan Privasi</a>
                    <a href="#" className="hover:opacity-100 transition-opacity">Syarat & Ketentuan</a>
                    <a href="#" className="hover:opacity-100 transition-opacity">FAQ</a>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </main>
      </SmoothScroll>
    </>
  );
}
