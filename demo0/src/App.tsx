import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-[#0f110c] text-[#e2e2d5] antialiased font-sans scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0f110c]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl m-auto flex justify-between items-center p-6">
          <div className="text-xl font-black tracking-widest uppercase text-white">
            11 Rock Web design
          </div>
          <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
            <a href="#about" className="hover:text-amber-500 transition-colors">
              The Mission
            </a>
            <a
              href="#expeditions"
              className="hover:text-amber-500 transition-colors"
            >
              Expeditions
            </a>
            <a
              href="#contact"
              className="hover:text-amber-500 transition-colors text-amber-500"
            >
              Contact Us
            </a>
          </div>
          <button className="hidden sm:block border border-amber-500 text-amber-500 px-5 py-2 text-xs font-bold uppercase tracking-tighter hover:bg-amber-500 hover:text-black transition-all cursor-pointer">
            Book Guide
          </button>
        </div>
      </nav>

      <div className="max-w-6xl m-auto border-x border-white/5">
        {/* HERO SECTION */}
        <header className="bg-[#1a1c18] flex flex-col items-center justify-center py-32 px-6 border-b border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e2d5_1px,transparent_1px)] [background-size:20px_20px]"></div>
          </div>

          <div className="z-10 w-full max-w-2xl p-16 bg-black/40 backdrop-blur-md border border-white/10 rounded-sm text-center">
            <span className="text-amber-500 font-bold tracking-[0.3em] text-xs uppercase">
              Est. 1994 // High Sierra
            </span>
            <h1 className="text-amber-100 text-6xl md:text-8xl font-black uppercase mt-4 mb-6 leading-none">
              The <br />
              Outfitter
            </h1>
            <a
              href="#expeditions"
              className="inline-block bg-amber-600 text-white font-bold py-4 px-10 uppercase text-xs tracking-widest hover:bg-amber-500 transition-all"
            >
              View 2026 Expeditions
            </a>
          </div>
        </header>

        {/* MISSION & EXPEDITIONS GRID */}
        <div id="about" className="grid grid-cols-1 md:grid-cols-2">
          <div className="min-h-120 p-12 md:p-20 flex flex-col justify-center gap-8 bg-[#141612]">
            <div>
              <div className="h-1 w-12 bg-amber-600 mb-6"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight uppercase italic">
                Built for the <br />
                Harsh & Humble.
              </h2>
            </div>
            <p className="text-gray-400 leading-relaxed text-lg font-serif italic">
              "We believe that the best stories aren't found in books, but
              etched into the soles of your boots and the fabric of your pack."
            </p>
          </div>

          <div
            className="min-h-120 bg-[#1c1f1a] p-12 flex flex-col justify-end border-l border-white/5 group relative"
          >
            <div className="absolute inset-0 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1f1a] via-transparent to-transparent"></div>
            <div className="z-10 space-y-6">
              <h2 className="text-3xl font-black uppercase tracking-tighter text-white">
                Current Expeditions
              </h2>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/10 pb-2 hover:text-amber-500 cursor-pointer transition-colors">
                  <span className="text-xs uppercase tracking-widest font-bold">
                    Basecamp Alpha // Alaska
                  </span>
                  <span className="font-mono text-xs">JAN 2026</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/10 pb-2 hover:text-amber-500 cursor-pointer transition-colors">
                  <span className="text-xs uppercase tracking-widest font-bold">
                    Ridge Runner // Cascades
                  </span>
                  <span className="font-mono text-xs">FEB 2026</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* IMAGE GALLERY SECTION */}
        <section id="expeditions" className="bg-[#0f110c] py-16 px-6 border-t border-white/10">
          <div className="mb-12 text-center">
            <span className="text-amber-500 font-bold tracking-[0.3em] text-xs uppercase">Field Report</span>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white mt-2">The Archive</h2>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
            
            {/* Feature Image (Large) */}
            <div className="col-span-2 row-span-2 relative overflow-hidden group border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                alt="Looking out of tent into the forest"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute bottom-4 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] bg-black/60 text-white px-2 py-1 backdrop-blur-md uppercase tracking-widest font-bold">Midnight Basecamp // 2025</span>
              </div>
            </div>

            {/* Tall Image */}
            <div className="col-span-1 row-span-2 relative overflow-hidden group border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                alt="Hiking up a mountian"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
            </div>

            {/* Square Image 1 */}
            <div className="col-span-1 row-span-1 relative overflow-hidden group border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1533632359083-0185df1be85d?auto=format&fit=crop&q=80" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                alt="Multiple tents camping in the woods"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
            </div>

            {/* Square Image 2 */}
            <div className="col-span-1 row-span-1 relative overflow-hidden group border border-white/5">
              <img 
                src="https://picsum.photos/id/1016/600/600"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                alt="view from the top of a mountain"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
            </div>
          </div>
        </section>

        {/* CONTACT & LOCATION SECTION */}
        <div id='contact' className="md:col-span-2 flex flex-col justify-center items-center border border-white/10 bg-[#1a1c18] p-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
      {/* Contact 1 */}
      <div>
          <h3 className="text-white text-2xl md:text-3xl font-black uppercase tracking-tighter leading-none mb-6">
        Ready to <br />
        <span className="text-amber-500 italic font-serif lowercase tracking-normal">secure</span> your spot?
      </h3>
      {/* This href can be changed to call the number by "tel:{users exact number ex:6204235781}" */}
      <a 
        href="#contact" 
        className="inline-block bg-amber-600 hover:bg-amber-500 text-black font-black py-4 px-8 uppercase text-[11px] tracking-[0.2em] transition-all shadow-[0_0_20px_rgba(217,119,6,0.2)] hover:shadow-[0_0_30px_rgba(217,119,6,0.4)]"
      >
        Call for Booking
      </a>
        </div>
          <div className="flex items-center gap-6 border-l-2 border-amber-600 pl-8">
  {/* The Photo Container */}
  <div className="w-24 h-24 rounded-full border-2 border-amber-600 p-1 overflow-hidden shrink-0">
    <img 
      src="/images/IMG_0969.JPG" 
      alt="Ethan Bennett" 
      className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500"
    />
  </div>

  {/* The Text Container */}
  <div>
    <h4 className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mb-1">
      Lead Expeditions
    </h4>
    <p className="text-white text-3xl font-black tracking-tighter mb-2 uppercase">
      Ethan Bennett
    </p>
    <div className="space-y-1">
      <p className="text-amber-100/80 font-mono text-xs select-all hover:text-white transition-colors">
        (620) 423-5781
      </p>
      <p className="text-amber-100/80 font-mono text-xs select-all hover:text-white transition-colors">
        bennett2005ethan@gmail.com
      </p>
    </div>
  </div>
</div>
        </div></div>

        {/* Brand Footer */}
        <footer className="p-12 bg-[#0f110c] text-center">
          <div className="text-amber-100/10 text-6xl md:text-9xl font-black uppercase tracking-tighter select-none">
            11 ROCK WEB DESIGN
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
