'use client';

import Image from 'next/image';

export default function Discography() {
  const currentTrack = {
    title: 'Wacana',
    type: 'Single',
    year: '2026',
    duration: '02:51',
    coverGradient: 'from-brand/70 to-purple-950/80',
    coverImage: '/images/artwork-wacana.jpg',
    spotifyUrl: 'https://open.spotify.com/track/3yMLjy0PAqBMaYeuI7WJBH?si=12a3889f8e66402b', // 
    youtubeUrl: 'https://youtu.be/2UuN4h1gJMA?si=7BR3W6hsvL8wtllR',     // 
  };

  return (
    <section id="music" className="relative w-full h-screen flex flex-col items-center justify-start pt-12 sm:pt-14 md:justify-center md:pt-20 overflow-hidden bg-black px-4 sm:px-6 md:px-8 pb-4 md:pb-6">
      
      {/* Glow ambient background effect */}
      <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-brand/5 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[5%] left-[-10%] w-[350px] h-[350px] rounded-full bg-purple-900/5 blur-[100px] -z-10 pointer-events-none" />

      {/* HEADER SECTION */}
      <div className="relative z-10 flex flex-col items-center mb-8 md:mb-12">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 leading-tight py-4">
          DISCOGRAPHY
        </h2>
        <div className="w-12 h-0.5 bg-brand rounded-full mt-1 shadow-[0_0_8px_#813c6c]" />
      </div>

      {/* SINGLE FEATURED CARD - SIDE-BY-SIDE */}
      <div className="relative z-10 max-w-3xl w-full mx-auto bg-neutral-900/40 backdrop-blur-sm border border-white/5 rounded-3xl p-4 sm:p-5 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] max-h-[calc(100vh-120px)] overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          
          {/* Left Column: CD/Vinyl Cover Mockup */}
          <div className="col-span-1 lg:col-span-5 w-full flex justify-center">
            <div className="relative w-[180px] sm:w-[220px] lg:w-full lg:max-w-[220px] aspect-square rounded-2xl overflow-hidden border border-white/10 group shadow-lg bg-neutral-950 flex items-center justify-center">
              
              {/* Vinyl Record Behind Sleeve */}
              <div className="absolute top-1/2 left-1/2 -translate-y-1/2 w-4/5 h-4/5 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center -z-10 transition-transform duration-500 ease-out group-hover:translate-x-6 animate-[spin_10s_linear_infinite] pointer-events-none">
                <div className="w-1/3 h-1/3 rounded-full bg-brand/20 border border-brand/35 flex items-center justify-center">
                  <div className="w-3 h-3 bg-black rounded-full" />
                </div>
              </div>

              {/* Sleeve Art */}
              <div className="absolute inset-0 z-10 rounded-2xl overflow-hidden border border-white/5 shadow-inner">
                {currentTrack.coverImage ? (
                  <Image
                    src={currentTrack.coverImage}
                    alt={currentTrack.title}
                    fill
                    sizes="(max-width: 768px) 200px, 220px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${currentTrack.coverGradient}`} />
                )}
                
                {/* Elegant Dark Glass Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 flex flex-col justify-between p-3.5 z-20">
                  <span className="text-[9px] font-black tracking-widest text-purple-200/60 uppercase"></span>
                  <div className="flex flex-col text-left">
                    <h4 className="text-sm font-bold uppercase tracking-tight text-white line-clamp-2">
                      {currentTrack.title}
                    </h4>
                    <span className="text-[8px] font-bold text-white/50 tracking-wider uppercase mt-1">
                      {currentTrack.type} &bull; {currentTrack.year}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Song Details & Listen Buttons */}
          <div className="col-span-1 lg:col-span-7 flex flex-col text-left w-full mt-4 lg:mt-0 items-center lg:items-start text-center lg:text-left">
            
            {/* Title & Badge */}
            <div className="flex items-center justify-center lg:justify-start space-x-2.5 mb-1.5">
              <h3 className="text-sm sm:text-base md:text-lg font-black uppercase text-white tracking-wider">
                {currentTrack.title}
              </h3>
              <span className="text-[7px] sm:text-[8px] font-extrabold uppercase tracking-widest text-brand bg-brand/10 border border-brand/30 px-2 py-0.5 rounded-full">
                Featured Single
              </span>
            </div>

            {/* Release Info */}
            <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">
              MORALS BAND &bull; Released {currentTrack.year} &bull; {currentTrack.duration} Mins
            </p>
            
            {/* Explanation / Description */}
            <p className="text-gray-300 text-[10px] sm:text-[11px] tracking-wide leading-relaxed mb-6 border-l-2 lg:border-l-2 border-transparent lg:border-brand/50 pl-0 lg:pl-3 max-w-lg lg:max-w-none mx-auto lg:mx-0">
              Single debut perdana kami yang menggabungkan distorsi rock alternatif agresif dengan lirik mendalam tentang kejujuran dan keresahan jiwa. Tersedia di seluruh platform streaming digital.
            </p>

            {/* ── LISTEN BUTTONS (SPOTIFY & YOUTUBE) ── */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
              
              {/* Spotify Button */}
              <a 
                href={currentTrack.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex flex-1 items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1DB954]/10 hover:bg-[#1DB954]/20 border border-[#1DB954]/30 hover:border-[#1DB954] transition-all duration-300 group"
              >
                <svg className="w-4 h-4 fill-[#1DB954] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.894-.982-.336.076-.67-.135-.746-.472-.076-.336.135-.67.472-.746 3.847-.878 7.144-.505 9.82 1.135.295.18.387.565.208.86zm1.224-2.723c-.226.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.08-1.182-.413.125-.85-.107-.975-.52-.125-.413.107-.85.52-.975 3.678-1.117 8.243-.574 11.35 1.335.367.226.487.707.26 1.074zm.106-2.833C14.392 8.71 8.423 8.51 4.983 9.553a.852.852 0 0 1-1.013-.623.852.852 0 0 1 .623-1.013c3.95-1.198 10.53-.966 14.61 1.456a.853.853 0 0 1-.883 1.512z"/>
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest text-white">Listen on Spotify</span>
              </a>

              {/* YouTube Button */}
              <a 
                href={currentTrack.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex flex-1 items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF0000]/10 hover:bg-[#FF0000]/20 border border-[#FF0000]/30 hover:border-[#FF0000] transition-all duration-300 group"
              >
                <svg className="w-4 h-4 fill-[#FF0000] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest text-white">Listen on YouTube</span>
              </a>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}