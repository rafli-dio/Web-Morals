'use client';

import { useState } from 'react';

export default function Gigs() {
  // --- STATE INTERAKTIF UNTUK BOOKING GIGS ---
  const [bookedGig, setBookedGig] = useState<string | null>(null);

  const gigs = [
    { id: 'g1', date: '12 JUN 2026', city: 'Jakarta', venue: 'Stadion Utama Senayan', status: 'SOLD OUT' },
    { id: 'g2', date: '20 JUN 2026', city: 'Bandung', venue: 'Dago Creative Hall', status: 'AVAILABLE' },
    { id: 'g3', date: '04 JUL 2026', city: 'Yogyakarta', venue: 'Concert Room Monument', status: 'AVAILABLE' },
    { id: 'g4', date: '18 JUL 2026', city: 'Surabaya', venue: 'East Coast Arena', status: 'AVAILABLE' },
  ];

  return (
    <section id="gigs" className="relative w-full h-screen flex flex-col items-center justify-start pt-12 sm:pt-14 md:justify-center md:pt-20 overflow-hidden bg-neutral-950 px-4 sm:px-6 md:px-8 pb-4 md:pb-6">
      
      {/* Glow ambient background effect */}
      <div className="absolute top-1/2 left-[-15%] w-[400px] h-[400px] rounded-full bg-brand/5 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[5%] right-[-5%] w-[350px] h-[350px] rounded-full bg-purple-900/5 blur-[100px] -z-10 pointer-events-none" />

      {/* HEADER SECTION */}
      <div className="relative z-10 flex flex-col items-center mb-2 md:mb-3">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 leading-tight py-1">
          TOUR DATES
        </h2>
        <div className="w-12 h-0.5 bg-brand rounded-full mt-1 shadow-[0_0_8px_#813c6c]" />
      </div>

      {/* GIGS SCHEDULE TABLE */}
      <div className="relative z-10 max-w-3xl w-full mx-auto bg-neutral-900/40 backdrop-blur-sm border border-white/5 rounded-3xl p-3 sm:p-4 md:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] max-h-[calc(100vh-130px)] overflow-y-auto">
        
        <div className="flex flex-col space-y-1.5 sm:space-y-2">
          {gigs.map((gig) => {
            const isSoldOut = gig.status === 'SOLD OUT';
            return (
              <div 
                key={gig.id}
                className="flex flex-col sm:flex-row items-center justify-between gap-2.5 p-2 sm:p-2.5 border-b border-white/5 hover:bg-white/5 rounded-lg transition-all duration-300 ease-out"
              >
                
                {/* Date Column */}
                <div className="text-center sm:text-left min-w-[120px]">
                  <span className="text-xs sm:text-sm font-black text-brand tracking-wider uppercase block">
                    {gig.date.split(' ').slice(0, 2).join(' ')}
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-bold text-gray-500 tracking-widest uppercase">
                    {gig.date.split(' ')[2]}
                  </span>
                </div>

                {/* Venue / City Column */}
                <div className="text-center sm:text-left flex-1">
                  <h4 className="text-xs sm:text-sm font-black uppercase tracking-wide text-white">
                    {gig.city}
                  </h4>
                  <p className="text-[8px] sm:text-[9px] font-bold text-gray-400 tracking-wider">
                    {gig.venue}
                  </p>
                </div>

                {/* CTA Ticket Button */}
                <div className="min-w-[120px] text-center sm:text-right">
                  {isSoldOut ? (
                    <span className="inline-flex items-center justify-center px-4 py-2 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-gray-500 bg-neutral-950 border border-white/5 select-none w-full">
                      SOLD OUT
                    </span>
                  ) : (
                    <button 
                      onClick={() => setBookedGig(`${gig.city} (${gig.date})`)}
                      className="w-full inline-flex items-center justify-center px-4 py-2 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-white bg-gradient-to-r from-brand to-purple-600 hover:from-brand hover:to-purple-700 hover:shadow-[0_0_15px_rgba(129,60,108,0.4)] hover:scale-102 transition-all duration-300 transform active:scale-95"
                    >
                      BOOK TICKETS
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* ====================================== */}
      {/* PREMIUM MODAL BOOKING CONFIRMATION     */}
      {/* ====================================== */}
      {bookedGig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          {/* Dark Backdrop */}
          <div 
            onClick={() => setBookedGig(null)}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />
          {/* Modal Box */}
          <div className="relative z-10 bg-neutral-900 border border-brand/35 rounded-3xl p-8 max-w-sm w-full text-center shadow-[0_20px_50px_rgba(129,60,108,0.3)] transform scale-100 transition-all duration-500 ease-out">
            <div className="w-12 h-12 rounded-full bg-brand/20 border border-brand/40 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-brand fill-current animate-bounce" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <h3 className="text-lg font-black uppercase tracking-wide text-white mb-2">
              Booking Successful!
            </h3>
            <p className="text-gray-300 text-xs tracking-wider leading-relaxed mb-6">
              Tiket konser Anda untuk <span className="text-brand font-bold">{bookedGig}</span> telah berhasil dipesan. Detail e-ticket telah dikirim ke email terdaftar Anda.
            </p>
            <button 
              onClick={() => setBookedGig(null)}
              className="w-full py-3 bg-brand hover:bg-brand/80 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-md transition-all duration-300"
            >
              AWESOME, THANKS!
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
