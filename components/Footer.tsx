'use client';

const socialLinks = [
  {
    name: 'Spotify',
    url: 'https://open.spotify.com',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.894-.982-.336.076-.67-.135-.746-.472-.076-.336.135-.67.472-.746 3.847-.878 7.144-.505 9.82 1.135.295.18.387.565.208.86zm1.224-2.723c-.226.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.08-1.182-.413.125-.85-.107-.975-.52-.125-.413.107-.85.52-.975 3.678-1.117 8.243-.574 11.35 1.335.367.226.487.707.26 1.074zm.106-2.833C14.392 8.71 8.423 8.51 4.983 9.553a.852.852 0 0 1-1.013-.623.852.852 0 0 1 .623-1.013c3.95-1.198 10.53-.966 14.61 1.456a.853.853 0 0 1-.883 1.512z"/>
      </svg>
    ),
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Biography', href: '#about' },
  { label: 'Discography', href: '#music' },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative w-full bg-[#050505] border-t border-white/5 overflow-hidden snap-start snap-always"
    >
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-brand/6 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 md:px-10 py-10 md:py-12">

        {/* ── Top row: Logo + Nav + Social ── */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 md:gap-0 mb-8 md:mb-10">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <h2
              className="text-3xl sm:text-4xl font-black uppercase tracking-[-0.02em] select-none"
              style={{
                backgroundImage: 'linear-gradient(110deg, #ffffff 0%, #f0abcb 40%, #813c6c 75%, #5b1a3f 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 14px rgba(129,60,108,0.45))',
              }}
            >
              MORALS
            </h2>
            <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-gray-600">
              Alternative · Rock · Surakarta
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col items-center md:items-start gap-2">
            <span className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600 mb-1">
              Menu
            </span>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Social + Contact */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <span className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
              Follow Us
            </span>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-white/8 bg-white/3 text-gray-400 hover:text-white hover:border-brand/40 hover:bg-brand/10 transition-all duration-250"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <a
              href="mailto:moralsband@gmail.com"
              className="text-[8px] font-bold text-gray-600 hover:text-brand transition-colors duration-200 tracking-wide"
            >
              moralsband@gmail.com
            </a>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/8 to-transparent mb-6" />

        {/* ── Bottom row: copyright ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-[7px] font-bold uppercase tracking-[0.25em] text-gray-700">
            © {new Date().getFullYear()} Morals Band. All rights reserved.
          </p>
          <p className="text-[7px] font-bold uppercase tracking-[0.25em] text-gray-700">
            Est. 2025 · Surakarta, Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
