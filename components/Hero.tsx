'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* ── Ambient blur background ── */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <Image
          src="/images/hero-band.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 blur-3xl scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/30 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_55%_50%,rgba(129,60,108,0.10)_0%,transparent_70%)]" />
      </div>

      {/* ── Subtle scanline grid ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px)',
          backgroundSize: '100% 28px',
        }}
      />

      {/* ── Static glow orbs (no animation) ── */}
      <div className="absolute z-[2] top-[-8%] left-[38%] w-[500px] h-[500px] rounded-full bg-brand/7 blur-[140px] pointer-events-none" />
      <div className="absolute z-[2] bottom-[20%] left-[-8%] w-[260px] h-[260px] rounded-full bg-brand/5 blur-[100px] pointer-events-none" />

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-10 flex flex-col lg:flex-row items-center gap-6 lg:gap-10 h-full pt-[60px]">

        {/* LEFT: Text */}
        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left pt-4 lg:pt-0">

          {/* Genre badge — static, no ping */}
          <div className="inline-flex items-center gap-2 mb-4 lg:mb-5">
            <div className="h-px w-6 bg-gradient-to-r from-transparent to-brand/60" />
            <span className="text-[7px] sm:text-[8px] font-black uppercase tracking-[0.35em] text-brand/80 bg-brand/8 border border-brand/20 px-3 py-1 rounded-full">
              Alternative · Rock · Surakarta
            </span>
            <div className="h-px w-6 bg-gradient-to-l from-transparent to-brand/60" />
          </div>

          {/* MORALS — clean static gradient, no shimmer/blur ghost */}
          <h1
            className="text-[3.5rem] sm:text-[5rem] md:text-[5.5rem] lg:text-[7rem] font-black uppercase leading-none tracking-[-0.02em] mb-2 select-none"
            style={{
              backgroundImage: 'linear-gradient(110deg, #ffffff 0%, #fce7f3 20%, #f0abcb 40%, #e879b0 60%, #813c6c 80%, #5b1a3f 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 22px rgba(129,60,108,0.6)) drop-shadow(0 0 50px rgba(232,121,176,0.2))',
            }}
          >
            MORALS
          </h1>

          {/* Sub-headline */}
          <p className="text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-white/35 mb-4 md:mb-5">
            Suara Distorsi Dari Surakarta
          </p>

          {/* Divider */}
          <div className="w-10 h-px bg-gradient-to-r from-brand to-[#e879b0] mb-4 lg:mb-5 self-center lg:self-start" />

          {/* Description */}
          <p className="text-[9px] sm:text-[10px] text-gray-400 leading-relaxed max-w-xs md:max-w-sm mb-5 md:mb-7">
            Merobek batasan genre, menggema dalam distorsi. Kami adalah suara alternatif yang Anda cari — lahir dari kegelisahan, dimainkan dengan jiwa.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
            <a
              href="#music"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#5b1a3f] via-brand to-[#e879b0] text-white text-[8px] sm:text-[9px] font-black uppercase tracking-widest shadow-[0_4px_18px_rgba(129,60,108,0.45)] hover:shadow-[0_4px_24px_rgba(129,60,108,0.65)] hover:brightness-110 transition-all duration-300"
            >
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Dengarkan Single
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-white/10 bg-white/4 backdrop-blur-sm text-white/70 text-[8px] sm:text-[9px] font-black uppercase tracking-widest hover:bg-white/8 hover:border-white/20 hover:text-white transition-all duration-300"
            >
              Tentang Kami
            </a>
          </div>

          {/* Stat strip — desktop only, static */}
          <div className="hidden lg:flex items-center gap-5 mt-7 pt-5 border-t border-white/5 w-full">
            {[
              { label: 'Est.', value: '2025' },
              { label: 'Genre', value: 'Alt-Rock' },
              { label: 'Origin', value: 'Surakarta' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-start">
                <span className="text-[7px] font-bold uppercase tracking-[0.25em] text-gray-600">{s.label}</span>
                <span className="text-xs font-black text-white/60">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Band photo */}
        <div className="w-full lg:w-[52%] xl:w-[55%] flex-shrink-0 flex items-center justify-center pt-8 lg:pt-0 pb-16 lg:pb-0">
          <div className="relative w-full group">

            {/* Outer glow border — static */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-brand/35 via-[#e879b0]/10 to-transparent" />

            {/* Photo container */}
            <div className="relative rounded-2xl overflow-hidden border border-white/8 bg-black shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
              <div className="relative w-full aspect-[16/9] max-h-[35vh] sm:max-h-[40vh] md:max-h-[50vh] lg:max-h-none">
                <Image
                  src="/images/hero-band.png"
                  alt="Morals Band"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-contain object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
              </div>

              {/* Bottom label bar */}
              <div className="absolute bottom-0 left-0 right-0 px-3 py-2 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent">
                <span className="text-[6px] font-black uppercase tracking-[0.3em] text-brand/70">Morals Band</span>
                <span className="text-[6px] font-bold uppercase tracking-[0.2em] text-white/20">Surakarta · 2025</span>
              </div>

              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-brand/40 rounded-tl pointer-events-none" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-brand/40 rounded-tr pointer-events-none" />
              <div className="absolute bottom-8 left-2 w-4 h-4 border-b border-l border-brand/40 rounded-bl pointer-events-none" />
              <div className="absolute bottom-8 right-2 w-4 h-4 border-b border-r border-brand/40 rounded-br pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator — minimal ── */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-35 hover:opacity-60 transition-opacity duration-300 select-none cursor-default">
        <span className="text-[6px] font-black uppercase tracking-[0.35em] text-gray-500">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-brand/50 to-transparent" />
      </div>
    </section>
  );
}
