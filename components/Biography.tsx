'use client';

import Image from 'next/image';

const members = [
  { emoji: '🎸', name: 'Bintang', role: 'Vocals & Guitar' },
  { emoji: '🎸', name: 'Wira', role: 'Bass' },
  { emoji: '🥁', name: 'Rafli', role: 'Drums' },
];

export default function Biography() {
  return (
    <section
      id="about"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* ── Ambient glows ── */}
      <div className="absolute -top-20 -left-20 w-[350px] h-[350px] rounded-full bg-brand/10 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-10 -right-16 w-[300px] h-[300px] rounded-full bg-purple-800/8 blur-[110px] pointer-events-none" />

      {/* ── Main container: strictly bounded, never overflows ── */}
      <div className="relative z-10 w-full h-full flex flex-col md:flex-row pt-[60px]">

        {/* ── PHOTO PANEL ─────────────────────────────────────── */}
        {/* Mobile: fixed 140px tall strip at top. Desktop: full left half */}
        <div className="relative flex-1 md:w-[55%] flex flex-col justify-center bg-neutral-950 px-5 sm:px-6 md:px-8 py-4 md:py-0 overflow-hidden">
          {/* z-0: base image layer */}
          <Image
            src="/images/hero-band.png"
            alt="Morals Band"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-1000 scale-[1.04] group-hover:scale-100 z-0"
          />

          {/* z-10: gradient overlays — must be above image */}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/30 to-black/50 md:bg-gradient-to-r md:from-black/40 md:via-black/15 md:to-black/85" />
          <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(129,60,108,0.22)_0%,transparent_65%)]" />


          {/* ── Top-right: Year stamp (desktop only) ── */}
          <div className="hidden md:flex absolute top-5 right-14 z-[100] flex-col items-end">
            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
              Since
            </span>
            <span className="text-3xl font-black text-white leading-none tracking-tight select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              2025
            </span>
          </div>

          {/* ── Decorative corner brackets (desktop only) ── */}
          <div className="hidden md:block absolute top-4 left-4 z-20 w-5 h-5 border-t-2 border-l-2 border-brand/50 rounded-tl" />
          <div className="hidden md:block absolute top-4 right-4 z-20 w-5 h-5 border-t-2 border-r-2 border-brand/50 rounded-tr" />
          <div className="hidden md:block absolute bottom-4 left-4 z-20 w-5 h-5 border-b-2 border-l-2 border-brand/50 rounded-bl" />
          <div className="hidden md:block absolute bottom-4 right-4 z-20 w-5 h-5 border-b-2 border-r-2 border-brand/50 rounded-br" />

          {/* ── Vertical text watermark — desktop only ── */}
          <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-1">
            <div className="w-px h-10 bg-gradient-to-b from-transparent to-brand/50" />
            <span
              className="text-[7px] font-black uppercase tracking-[0.4em] text-white/30 select-none drop-shadow-[0_1px_3px_rgba(0,0,0,1)]"
              style={{ writingMode: 'vertical-rl' }}
            >
              MORALS BAND
            </span>
            <div className="w-px h-10 bg-gradient-to-t from-transparent to-brand/50" />
          </div>

          {/* ── Bottom: Stats row + location (desktop only) ── */}
          <div className="hidden md:flex absolute bottom-0 left-0 right-0 z-20 px-5 py-4 items-end justify-between bg-gradient-to-t from-black/80 to-transparent">
            {/* Stats */}
            <div className="flex gap-5">
              {[
                { v: '2025', l: 'Est.' },
                { v: '1', l: 'Single' },
                { v: 'SOC', l: 'Origin' },
              ].map((s) => (
                <div key={s.l} className="flex flex-col">
                  <span className="text-xl font-black text-white leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
                    {s.v}
                  </span>
                  <span className="text-[7px] font-bold uppercase tracking-[0.25em] text-brand mt-0.5 drop-shadow-[0_1px_3px_rgba(0,0,0,1)]">
                    {s.l}
                  </span>
                </div>
              ))}
            </div>

            {/* Location badge */}
            <div className="flex items-center gap-1.5 bg-black/80 backdrop-blur-md border border-brand/25 rounded-full px-2.5 py-1">
              <svg className="w-2.5 h-2.5 text-brand fill-current flex-shrink-0" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span className="text-[7px] font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">
                Surakarta, ID
              </span>
            </div>
          </div>

          {/* ── Mobile: minimal bottom label ── */}
          <div className="md:hidden absolute bottom-2 left-3 right-3 z-20 flex items-center justify-between">
            <div className="flex gap-3">
              {[{ v: '2025', l: 'Est.' }, { v: 'SOC', l: 'Origin' }].map((s) => (
                <div key={s.l} className="flex items-baseline gap-1">
                  <span className="text-xs font-black text-white drop-shadow-[0_1px_4px_rgba(0,0,0,1)]">{s.v}</span>
                  <span className="text-[6px] font-bold uppercase tracking-wide text-brand drop-shadow-[0_1px_3px_rgba(0,0,0,1)]">{s.l}</span>
                </div>
              ))}
            </div>
            <span className="text-[6px] font-bold uppercase tracking-[0.2em] text-white/60 drop-shadow-[0_1px_3px_rgba(0,0,0,1)]">MORALS</span>
          </div>
        </div>

        {/* ── TEXT PANEL ──────────────────────────────────────── */}
        <div className="relative flex-1 md:w-1/2 flex flex-col justify-center bg-neutral-950 px-5 sm:px-6 md:px-8 py-4 md:py-0 overflow-hidden">

          {/* Mobile-only stats strip */}
          <div className="flex md:hidden gap-4 mb-3">
            {[{ v: '2025', l: 'Est.' }, { v: '1', l: 'Single' }, { v: 'SOC', l: 'Origin' }].map((s) => (
              <div key={s.l} className="flex flex-col">
                <span className="text-sm font-black text-white leading-none">{s.v}</span>
                <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-gray-500 mt-0.5">{s.l}</span>
              </div>
            ))}
          </div>

          {/* Top accent divider */}
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-gradient-to-r from-brand/60 to-transparent" />
            <span className="text-[7px] font-black uppercase tracking-[0.28em] text-brand whitespace-nowrap">
              Est. 2025 · Surakarta
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-brand/60 to-transparent" />
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-black uppercase leading-none tracking-tight text-white">
            MORALS
          </h2>
          <p className="text-[8px] font-bold uppercase tracking-[0.28em] text-brand mt-0.5 mb-2.5">
            Suara Distorsi Dari Surakarta
          </p>

          {/* Bio text */}
          <p className="text-[9px] sm:text-[10px] text-gray-300 leading-relaxed border-l-2 border-brand/50 pl-2.5 mb-2">
            Lahir di tengah hiruk pikuk Kota Solo. <strong className="text-white">Morals</strong> merupakan nama yang merefleksikan nilai, kebebasan, dan pencarian makna di tengah dinamika sosial yang sangat campur aduk.Bagi kami musik bukan sekadar seni, melainkan bagaimana cara kita bercerita dan bermain narasi. Musik adalah medium yang paling tulus untuk menyampaikan keresahan yang sulit diucapkan secara langsung.
          </p>
          
          {/* Divider */}
          <div className="h-px w-full bg-white/5 mb-3" />

          {/* Line-up */}
          <p className="text-[7px] font-black uppercase tracking-[0.28em] text-gray-500 mb-2">
            Line-Up
          </p>
          <div className="flex flex-col gap-1.5 mb-3">
            {members.map((m) => (
              <div
                key={m.name}
                className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-brand/8 hover:border-brand/25 transition-all duration-300 px-2.5 py-1.5 group/card cursor-default"
              >
                <div className="w-6 h-6 rounded-md bg-brand/15 border border-brand/20 flex items-center justify-center text-xs flex-shrink-0 group-hover/card:bg-brand/25 transition-colors duration-300">
                  {m.emoji}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-bold text-white leading-none">{m.name}</span>
                  <span className="text-[7px] font-medium uppercase tracking-[0.15em] text-gray-500">{m.role}</span>
                </div>
                <div className="ml-auto w-1 h-1 rounded-full bg-brand/40 group-hover/card:bg-brand transition-colors duration-300 flex-shrink-0" />
              </div>
            ))}
          </div>

          {/* Genre tags */}
          <div className="flex flex-wrap gap-1">
            {['Alternative', 'Post-Rock', 'Indie', 'Experimental'].map((tag) => (
              <span
                key={tag}
                className="text-[6px] font-bold uppercase tracking-widest text-purple-300/60 bg-purple-900/12 border border-purple-800/18 px-1.5 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
