import React from "react";
import { motion } from "framer-motion";

export default function Header({ activeSection, handleScrollTo, isSingularity, setIsSingularity }) {
  return (
    <header className="w-full flex justify-center py-5 sticky top-0 bg-[#030508]/60 backdrop-blur-md z-50 border-b border-slate-900/60 px-4">
      <div className="flex items-center gap-4 w-full max-w-4xl justify-between md:justify-center md:gap-12">
        <nav className="flex items-center space-x-1.5 md:space-x-3 overflow-x-auto no-scrollbar">
          {["HOME", "ABOUT", "PORTOFOLIO", "CONTACT"].map((item) => {
            const isCurrentActive = activeSection === item;
            return (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleScrollTo(e, item.toLowerCase())}
                className="relative group block cursor-none shrink-0"
              >
                <div
                  className={`px-3 md:px-4 py-1.5 -skew-x-12 border transition-all duration-300 relative overflow-hidden
                  ${
                    isCurrentActive
                      ? isSingularity
                        ? "border-purple-500 bg-purple-900/30"
                        : "border-cyan-500 bg-cyan-900/30"
                      : isSingularity
                      ? "border-purple-900/20 group-hover:bg-purple-900/10 group-hover:border-purple-500/60"
                      : "border-slate-800/40 group-hover:bg-cyan-900/10 group-hover:border-cyan-500/60"
                  }`}
                >
                  <span
                    className={`block skew-x-12 text-[9px] md:text-[11px] font-black tracking-widest transition-colors duration-300
                    ${isCurrentActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}
                  >
                    {item}
                  </span>
                </div>
              </a>
            );
          })}
        </nav>

        <button
          onClick={() => setIsSingularity(!isSingularity)}
          className={`w-14 h-7 rounded-full p-1 flex items-center cursor-none transition-all duration-500 shrink-0 ${
            isSingularity ? "bg-gradient-to-r from-purple-600 to-purple-900" : "bg-gradient-to-r from-emerald-400 to-cyan-500"
          }`}
        >
          <motion.div
            className="w-5 h-5 bg-white rounded-full shadow-lg flex items-center justify-center text-[10px]"
            animate={{ x: isSingularity ? 28 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {isSingularity ? "🔮" : "⚔️"}
          </motion.div>
        </button>
      </div>
    </header>
  );
}