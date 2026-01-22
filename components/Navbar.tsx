'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const menuItems = [
  { name: 'Beranda', href: '#home' },
  { name: 'Tentang', href: '#about' },
  { name: 'Manfaat', href: '#benefits' },
  { name: 'Testimoni', href: '#testimonials' },
  { name: 'Daftar', href: '#register' },
];

const socialLinks = [
  { name: 'Instagram', href: '#' },
  { name: 'Twitter', href: '#' },
  { name: 'WhatsApp', href: '#' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8"
      >
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl md:text-3xl font-bold tracking-tighter cursor-pointer"
          >
            SIMULTAN
          </motion.div>

          <motion.button
            onClick={toggleMenu}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-12 h-12 flex items-center justify-center rounded-full bg-simultan-600/20 backdrop-blur-sm hover:bg-simultan-600/30 transition-colors"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white block transition-all"
              />
              <motion.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-white block transition-all"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white block transition-all"
              />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy-950 flex items-center justify-center"
          >
            <div className="container mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                {/* Navigation Links */}
                <div className="space-y-4">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                      <a
                        href={item.href}
                        onClick={toggleMenu}
                        className="block text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter menu-link group"
                      >
                        <motion.span
                          className="inline-block"
                          whileHover={{ x: 20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {item.name}
                        </motion.span>
                      </a>
                    </motion.div>
                  ))}
                </div>

                {/* Social & Contact */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <h3 className="text-sm uppercase tracking-wider opacity-50">Follow Us</h3>
                    {socialLinks.map((link) => (
                      <motion.a
                        key={link.name}
                        href={link.href}
                        whileHover={{ x: 10 }}
                        className="block text-2xl md:text-3xl font-medium tracking-tight hover:text-simultan-400 transition-colors"
                      >
                        {link.name}
                      </motion.a>
                    ))}
                  </div>

                  <div className="mt-12 space-y-4">
                    <h3 className="text-sm uppercase tracking-wider opacity-50">Hubungi Kami</h3>
                    <p className="text-xl md:text-2xl">halo@simultan.id</p>
                    <p className="text-xl md:text-2xl">+62 812 3456 7890</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
