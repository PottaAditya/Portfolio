import React from "react";
import { motion } from "framer-motion";

export default function HomeSection({ typedText, isSingularity, handleScrollTo }) {
  return (
    <section id="home" className="min-h-[calc(100vh-72px)] flex flex-col justify-between pt-4 pb-12 text-center px-4 relative box-border">
      <div className="flex-grow flex flex-col items-center justify-center">
        <h1
          className={`text-[55px] sm:text-[100px] md:text-[150px] lg:text-[190px] font-black leading-[0.8] md:leading-[0.72] tracking-tighter uppercase italic select-none bg-clip-text text-transparent transition-all duration-1000 ${
            isSingularity ? "bg-gradient-to-b from-[#b19ffb] via-[#4c3b8a] to-[#120826]" : "bg-gradient-to-b from-slate-100 via-slate-400 to-slate-700"
          }`}
        >
          ADITYA W.
          <br />
          PUTRA
        </h1>

        <div className="mt-8 space-y-2 font-mono uppercase">
          <p className={`text-xs md:text-sm font-black flex items-center justify-center flex-wrap tracking-[0.25em] transition-colors duration-1000 min-h-[20px] ${isSingularity ? "text-purple-400" : "text-cyan-400"}`}>
            {typedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className={`ml-1 inline-block w-[2.5px] h-[15px] ${isSingularity ? "bg-purple-400" : "bg-cyan-400"}`}
            >
              |
            </motion.span>
          </p>
          <p className="text-[9px] md:text-[11px] font-medium tracking-[0.3em] text-slate-500 max-w-2xl mx-auto px-4 leading-relaxed">
            BUILDING SCALABLE SYSTEMS WITH LARAVEL & PHP NATIVE
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12 w-full px-6 sm:w-auto">
          <a href="#portofolio" onClick={(e) => handleScrollTo(e, "portofolio")} className="relative group block cursor-none w-full sm:w-auto text-center">
            <div className={`px-7 py-3 -skew-x-12 border transition-all duration-300 ${isSingularity ? "border-purple-500/40 bg-purple-950/10 group-hover:bg-purple-900/30 group-hover:border-purple-400" : "border-cyan-500/40 bg-cyan-950/10 group-hover:bg-cyan-900/30 group-hover:border-cyan-400"}`}>
              <span className="block skew-x-12 text-[10px] font-black tracking-[0.25em] text-slate-200 group-hover:text-white uppercase">
                VIEW PORTFOLIO
              </span>
            </div>
          </a>
          <a href="#contact" onClick={(e) => handleScrollTo(e, "contact")} className="relative group block cursor-none w-full sm:w-auto text-center">
            <div className="px-7 py-3 -skew-x-12 border border-slate-800 bg-transparent transition-all duration-300 group-hover:bg-slate-900 group-hover:border-slate-500">
              <span className="block skew-x-12 text-[10px] font-black tracking-[0.25em] text-slate-400 group-hover:text-slate-200 uppercase">
                CONTACT ME
              </span>
            </div>
          </a>
        </div>
      </div>

      <div className="w-full flex flex-col items-center gap-1 opacity-50 mt-auto">
        <span className="font-mono text-[9px] tracking-[0.4em] text-slate-500">SCROLL DOWN</span>
        <div className={`flex flex-col items-center -space-y-1 ${isSingularity ? "text-purple-400" : "text-cyan-400"}`}>
          <a href="#about" onClick={(e) => handleScrollTo(e, "about")} className="text-xs animate-bounce cursor-none">
            ▼
          </a>
        </div>
      </div>
    </section>
  );
}