import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-[#0f110c] text-[#e2e2d5] antialiased font-sans scroll-smooth">
      {/* Navigation - Adjusted padding and logo size for mobile */}
      <nav className="sticky top-0 z-50 bg-[#0f110c]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl m-auto flex justify-between items-center p-4 md:p-6">
          <div className="text-sm md:text-xl font-black tracking-widest uppercase text-white">
            11 Rock Web design
          </div>
          <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
            <a href="#about" className="hover:text-amber-500 transition-colors">
              The Mission
            </a>
            <a href="#expeditions" className="hover:text-amber-500 transition-colors">
              Expeditions
            </a>
            <a href="#contact" className="hover:text-amber-500 transition-colors text-amber-500">
              Contact Us
            </a>
          </div>
          {/* Hide the button on very small screens to save space */}
          <button className="hidden xs:block border border-amber-500 text-amber-500 px-3 py-1.5 md:px-5 md:py-2 text-[10px] md:text-xs font-bold uppercase tracking-tighter hover:bg-amber-500 hover:text-black transition-all cursor-pointer">
            Book Guide
          </button>
        </div>
      </nav>

      <div className="max-w-6xl m-auto border-x border-white/5">
        {/* HERO SECTION - Reduced padding and adjusted font scaling */}
        <header className="bg-[#1a1c18] flex flex-col items-center justify-center py-20 md:py-32 px-4 md:px-6 border-b border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e2d5_1px,transparent_1px)] [background-size:20px_20px]"></div>
          </div>

          <div className="z-10 w-full max-w-2xl p-8 md:p-16 bg-black/40 backdrop-blur-md border border-white/10 rounded-sm text-center">
            <span className="text-amber-500 font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase">
              Est. 1994 // High Sierra
            </span>
            <h1 className="text-amber-100 text-5xl md:text-8xl font-black uppercase mt-4 mb-6 leading-none">
              The <br className="hidden md:block" />
              Outfitter
            </h1>
            <a
              href="#expeditions"
              className="inline-block bg-amber-600 text-white font-bold py-3 px-8 md:py-4 md:px-10 uppercase text-[10px] md:text-xs tracking-widest hover:bg-amber-500 transition-all"
            >
              View 2026 Expeditions
            </a>
          </div>
        </header>

        {/* MISSION & EXPEDITIONS GRID */}
        <div id="about" className="grid grid-cols-1 md:grid-cols-2">
          {/* Mission Text - Reduced padding for mobile */}
          <div className="p-10 md:p-20 flex flex-col justify-center gap-6 md:gap-8 bg-[#141612]">
            <div>
              <div className="h-1 w-12 bg-amber-600 mb-6"></div>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight uppercase italic">
                Built for the <br />
                Harsh & Humble.
              </h2>
            </div>
            <p className="text-gray-400 leading-relaxed text-base md:text-lg font-serif italic">
              "We believe that the best stories aren't found in books, but
              etched into the soles of your boots and the fabric of your pack."
            </p>
          </div>

          {/* Expedition List - Height adjusted for mobile */}
          <div className="min-h-[400px] md:min-h-120 bg-[#1c1f1a] p-10 md:p-12 flex flex-col justify-end border-l border-white/5 group relative">
            <div className="absolute inset-0 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1f1a] via-transparent to-transparent"></div>
            <div className="z-10 space-y-6">
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">
                Current Expeditions
              </h2>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/10 pb-2 hover:text-amber-500 cursor-pointer transition-colors">
                  <span className="text-[10px] md:text-xs uppercase tracking-widest font-bold">
                    Basecamp Alpha // Alaska
                  </span>
                  <span className="font-mono text-[10px] md:text-xs text-amber-500/50">JAN 26</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/10 pb-2 hover:text-amber-500 cursor-pointer transition-colors">
                  <span className="text-[10px] md:text-xs uppercase tracking-widest font-bold">
                    Ridge Runner // Cascades
                  </span>
                  <span className="font-mono text-[10px] md:text-xs text-amber-500/50">FEB 26</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* IMAGE GALLERY SECTION */}
        <section id="expeditions" className="bg-[#0f110c] py-12 md:py-16 px-4 md:px-6 border-t border-white/10">
          <div className="mb-10 text-center">
            <span className="text-amber-500 font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase">Field Report</span>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white mt-2">The Archive</h2>
          </div>

          {/* Bento Grid Layout - Mobile optimized row heights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[150px] md:auto-rows-[250px]">
            {/* Feature Image */}
            <div className="col-span-2 row-span-2 relative overflow-hidden group border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80" 
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                alt="Tent forest"
              />
              <div className="absolute bottom-2 left-2 z-10">
                <span className="text-[8px] md:text-[10px] bg-black/60 text-white px-2 py-1 uppercase tracking-widest font-bold">Midnight Basecamp // 2025</span>
              </div>
            </div>

            <div className="col-span-1 row-span-2 relative overflow-hidden group border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80" 
                className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                alt="Hiking"
              />
            </div>

            <div className="col-span-1 row-span-1 relative overflow-hidden group border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1533632359083-0185df1be85d?auto=format&fit=crop&q=80" 
                className="absolute inset-0 w-full h-full object-cover grayscale"
                alt="Multiple tents"
              />
            </div>

            <div className="col-span-1 row-span-1 relative overflow-hidden group border border-white/5">
              <img 
                src="https://picsum.photos/id/1016/600/600"
                className="absolute inset-0 w-full h-full object-cover grayscale"
                alt="Mountain top"
              />
            </div>
          </div>
        </section>

        {/* CONTACT SECTION - Stacked layout for mobile */}
        <div id='contact' className="border border-white/10 bg-[#1a1c18]">
          <div className="flex flex-col lg:flex-row">
            {/* Call to action */}
            <div className="p-10 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex-1 text-center lg:text-left">
              <h3 className="text-white text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none mb-6">
                Ready to <br />
                <span className="text-amber-500 italic font-serif lowercase tracking-normal">secure</span> your spot?
              </h3>
              <a 
                href="tel:0000000000" 
                className="inline-block w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-black font-black py-4 px-8 uppercase text-[11px] tracking-[0.2em] transition-all"
              >
                Call for Booking
              </a>
            </div>

            {/* Guide Info - Refined for mobile stacking */}
            <div className="p-10 md:p-12 flex flex-col sm:flex-row items-center gap-6 bg-[#141612] flex-1">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-amber-600 p-1 shrink-0 overflow-hidden">
                <img 
                  src="/images/IMG_0969.JPG" 
                  alt="Ethan Bennett" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <div className="text-center sm:text-left">
                <h4 className="text-amber-500 font-bold uppercase tracking-widest text-[9px] mb-1">
                  Lead Expeditions
                </h4>
                <p className="text-white text-2xl md:text-3xl font-black tracking-tighter mb-2 uppercase">
                  Ethan Bennett
                </p>
                <div className="space-y-1">
                  <p className="text-amber-100/80 font-mono text-xs">(000) 000-0000</p>
                  <p className="text-amber-100/80 font-mono text-xs break-all">youremail@email.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Footer - Scaled down for mobile */}
        <footer className="py-12 px-4 bg-[#0f110c] text-center overflow-hidden">
          <div className="text-amber-100/10 text-4xl sm:text-6xl md:text-9xl font-black uppercase tracking-tighter select-none whitespace-nowrap">
            11 ROCK WEB DESIGN
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;