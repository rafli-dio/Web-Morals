'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Mengontrol efek scroll pada navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Jalankan sekali saat mount untuk inisialisasi state jika user me-refresh di tengah halaman
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // IntersectionObserver untuk melacak bagian aktif saat scroll
  useEffect(() => {
    const sections = ['home', 'about', 'music', 'gigs'];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { 
          rootMargin: '-80px 0px -50% 0px', // Kompensasi navbar atas
          threshold: 0.1 
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs && obs.el) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  // Tutup menu mobile ketika navigasi rute berubah
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', path: '#home' },
    { name: 'Biography', path: '#about' },
    { name: 'Discography', path: '#music' },
  ];

  // SVG Ikon Sosial Media Premium
  const socialLinks = [
    {
      name: 'Spotify',
      url: 'https://open.spotify.com/artist/6dWrMtVag5SHRVzPtFAx4q?si=-LTnsDiTQ4eTnkMflZwf-A',
      hoverColor: 'hover:text-[#1DB954] hover:drop-shadow-[0_0_8px_rgba(29,185,84,0.6)]',
      icon: (
        <svg className="w-5 h- fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.894-.982-.336.076-.67-.135-.746-.472-.076-.336.135-.67.472-.746 3.847-.878 7.144-.505 9.82 1.135.295.18.387.565.208.86zm1.224-2.723c-.226.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.08-1.182-.413.125-.85-.107-.975-.52-.125-.413.107-.85.52-.975 3.678-1.117 8.243-.574 11.35 1.335.367.226.487.707.26 1.074zm.106-2.833C14.392 8.71 8.423 8.51 4.983 9.553a.852.852 0 0 1-1.013-.623.852.852 0 0 1 .623-1.013c3.95-1.198 10.53-.966 14.61 1.456a.853.853 0 0 1-.883 1.512z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/morals.in.me/',
      hoverColor: 'hover:text-[#E1306C] hover:drop-shadow-[0_0_8px_rgba(225,48,108,0.6)]',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
        </svg>
      )
    },
    {
      name: 'YouTube',
      url: 'https://youtu.be/2UuN4h1gJMA?si=7BR3W6hsvL8wtllR',
      hoverColor: 'hover:text-[#FF0000] hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.6)]',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    }
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-out ${
          isScrolled
            ? 'py-2 bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'py-4 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl h-[60px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between w-full h-full">
            
            {/* ── 1. KIRI: LOGO ── */}
            <div className="flex-shrink-0 h-full flex items-center">
              <Link href="/" className="flex items-center group relative">
                <Image
                  src="/images/logo-morals.png"
                  alt="Morals Band Logo"
                  width={160}
                  height={53}
                  className={`h-auto object-contain transition-all duration-500 group-hover:scale-105 ${
                    isScrolled 
                      ? 'w-[80px] md:w-[100px] lg:w-[120px]' 
                      : 'w-[100px] md:w-[130px] lg:w-[150px]'
                  }`}
                  priority
                />
                <div className="absolute -inset-2 bg-brand/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              </Link>
            </div>
            
            {/* ── 2. KANAN: GABUNGAN MENU NAVIGASI & SOCIAL ICONS ── */}
            {/* gap-6 atau lg:gap-12 mengatur jarak antara teks Discography dan Ikon Spotify */}
            <div className="hidden md:flex items-center gap-6 lg:gap-10">
              
              {/* Nav Links */}
              <div className="flex items-center space-x-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.path.replace('#', '');
                  return (
                    <Link
                      key={link.name}
                      href={link.path}
                      className={`group relative px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                        isActive 
                          ? 'text-white font-bold' 
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <span className="relative z-10">{link.name}</span>
                      <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-brand transform scale-x-0 origin-center transition-transform duration-300 ease-out rounded-full group-hover:scale-x-100" />
                      {isActive && (
                        <>
                          <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-brand rounded-full shadow-[0_0_8px_#813c6c]" />
                          <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-brand rounded-full shadow-[0_0_12px_#813c6c] animate-pulse" />
                        </>
                      )}
                    </Link>
                  );
                })}
              </div>
              
              {/* Social Icons & Button (Hanya muncul di Desktop Besar) */}
              <div className="hidden lg:flex items-center space-x-6">
                <div className="flex items-center space-x-4 text-gray-400">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`transition-all duration-300 hover:scale-110 ${social.hoverColor}`}
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
                
                <Link 
                  href="https://open.spotify.com/artist/6dWrMtVag5SHRVzPtFAx4q?si=-LTnsDiTQ4eTnkMflZwf-A" 
                  className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-bold uppercase tracking-wider text-white rounded-full group bg-gradient-to-br from-brand to-purple-600 group-hover:from-brand group-hover:to-purple-600 hover:text-white dark:text-white focus:ring-2 focus:outline-none focus:ring-brand/50 transition-all duration-300 shadow-[0_4px_15px_rgba(129,60,108,0.3)] hover:shadow-[0_4px_25px_rgba(129,60,108,0.6)]"
                >
                  <span className="relative px-5 py-2.5 transition-all ease-in duration-300 bg-black rounded-full group-hover:bg-opacity-0 font-bold">
                    LISTEN NOW
                  </span>
                </Link>
              </div>

            </div>

            {/* ── 3. MOBILE MENU TOGGLE (Hanya muncul di HP) ── */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="relative w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white focus:outline-none bg-white/5 hover:bg-white/10 rounded-full transition-all duration-300"
                aria-label="Toggle Menu"
              >
                <div className="w-5 h-4 flex flex-col justify-between relative overflow-hidden">
                  <span
                    className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 transform origin-left ${
                      isMobileMenuOpen ? 'rotate-[42deg] translate-x-[1px]' : ''
                    }`}
                  />
                  <span
                    className={`w-5 h-0.5 bg-current rounded-full transition-all duration-200 ${
                      isMobileMenuOpen ? 'opacity-0 -translate-x-full' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 transform origin-left ${
                      isMobileMenuOpen ? '-rotate-[42deg] translate-x-[1px]' : ''
                    }`}
                  />
                </div>
              </button>
            </div>
            
          </div>
        </div>
      </nav>

      {/* MOBILE MENU DRAWER OVERLAY */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop blur */}
        <div 
          className="absolute inset-0 bg-black/90 backdrop-blur-2xl transition-opacity duration-500"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Drawer Content */}
        <div
          className={`absolute top-0 left-0 right-0 max-h-[85vh] bg-gradient-to-b from-black to-neutral-950 border-b border-white/10 px-8 pt-28 pb-10 flex flex-col justify-between shadow-2xl transition-all duration-500 ease-out transform ${
            isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
          }`}
        >
          {/* Navigation Links inside Drawer */}
          <div className="flex flex-col space-y-4">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.path.replace('#', '');
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  style={{ 
                    transitionDelay: `${index * 75}ms`,
                    transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isMobileMenuOpen ? 1 : 0
                  }}
                  className={`text-xl font-bold uppercase tracking-widest transition-all duration-500 py-2 border-b border-white/5 flex items-center justify-between ${
                    isActive ? 'text-brand' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <span className="w-2.5 h-2.5 bg-brand rounded-full shadow-[0_0_10px_#813c6c] animate-pulse" />
                  ) : (
                    <svg className="w-4 h-4 text-gray-600 transition-transform duration-300 hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Socials & CTA in Drawer */}
          <div 
            style={{ 
              transitionDelay: `${navLinks.length * 75}ms`,
              transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
              opacity: isMobileMenuOpen ? 1 : 0
            }}
            className="flex flex-col space-y-6 mt-12 transition-all duration-500"
          >
            {/* Social Media */}
            <div className="flex items-center justify-center space-x-6 text-gray-400">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 p-2.5 bg-white/5 rounded-full hover:scale-110 active:scale-95"
                  aria-label={social.name}
                >
                  <span className={social.hoverColor}>{social.icon}</span>
                </a>
              ))}
            </div>
            
            {/* CTA */}
            <Link 
              href="/music"
              className="w-full text-center relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-bold uppercase tracking-wider text-white rounded-full group bg-gradient-to-r from-brand to-purple-600 shadow-[0_4px_15px_rgba(129,60,108,0.3)]"
            >
              <span className="w-full px-5 py-3 transition-all ease-in duration-300 bg-neutral-950 rounded-full group-hover:bg-opacity-0 font-bold">
                LISTEN NOW
              </span>
            </Link>
          </div>
          
        </div>
      </div>
    </>
  );
}