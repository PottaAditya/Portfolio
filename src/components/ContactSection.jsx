import React from "react";
import { motion } from "framer-motion";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function ContactSection() {
  const cardTransitions = { type: "spring", stiffness: 140, damping: 12 };

  return (
    <section id="contact" className="w-full relative overflow-hidden flex flex-col items-center justify-center pt-32 pb-32">
      <div className="w-full max-w-5xl mx-auto px-4 z-10 flex flex-col items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl items-stretch justify-center">
          
          {/* GITHUB */}
          <motion.a
            href="https://github.com/PottaAditya" target="_blank" rel="noopener noreferrer"
            initial={{ rotate: -1.5, y: 0 }} animate={{ rotate: -1.5, y: 0 }}
            whileHover={{ y: -10, rotate: -0.5, scale: 1.02, boxShadow: "12px 12px 0px rgba(0,0,0,1)" }}
            whileTap={{ scale: 0.98, y: -2, boxShadow: "4px 4px 0px rgba(0,0,0,1)" }}
            transition={cardTransitions}
            className="bg-white text-slate-950 p-6 border-4 border-slate-950 rounded-sm shadow-[6px_6px_0px_rgba(0,0,0,1)] flex flex-col justify-between text-left relative min-h-[180px] cursor-none group"
          >
            <div>
              <div className="flex items-center justify-between mb-4"><SiGithub className="text-2xl text-slate-950 transition-transform duration-300 group-hover:scale-110" /></div>
              <h3 className="font-mono font-black text-base tracking-wider uppercase mb-1">GITHUB</h3>
            </div>
            <div className="mt-6 font-mono text-[10px] font-black text-slate-950 tracking-wider underline truncate">github.com/PottaAditya</div>
          </motion.a>

          {/* LINKEDIN */}
          <motion.a
            href="https://linkedin.com/in/Aditya Wahyudi" target="_blank" rel="noopener noreferrer"
            initial={{ rotate: 1.5, y: 0 }} animate={{ rotate: 1.5, y: 0 }}
            whileHover={{ y: -10, rotate: 0.5, scale: 1.02, boxShadow: "12px 12px 0px rgba(0,0,0,1)" }}
            whileTap={{ scale: 0.98, y: -2, boxShadow: "4px 4px 0px rgba(0,0,0,1)" }}
            transition={cardTransitions}
            className="bg-white text-slate-950 p-6 border-4 border-slate-950 rounded-sm shadow-[6px_6px_0px_rgba(0,0,0,1)] flex flex-col justify-between text-left relative min-h-[180px] cursor-none group"
          >
            <div>
              <div className="flex items-center justify-between mb-4"><FaLinkedin className="text-2xl text-slate-950 transition-transform duration-300 group-hover:scale-110" /></div>
              <h3 className="font-mono font-black text-base tracking-wider uppercase mb-1">LINKEDIN</h3>
            </div>
            <div className="mt-6 font-mono text-[10px] font-black text-slate-950 tracking-wider underline truncate">linkedin.com/in/Aditya Wahyudi</div>
          </motion.a>

          {/* GMAIL */}
          <motion.a
            href="mailto:razorthekiller8@gmail.com"
            initial={{ rotate: -1, y: 0 }} animate={{ rotate: -1, y: 0 }}
            whileHover={{ y: -10, rotate: 0, scale: 1.02, boxShadow: "12px 12px 0px rgba(0,0,0,1)" }}
            whileTap={{ scale: 0.98, y: -2, boxShadow: "4px 4px 0px rgba(0,0,0,1)" }}
            transition={cardTransitions}
            className="bg-white text-slate-950 p-6 border-4 border-slate-950 rounded-sm shadow-[6px_6px_0px_rgba(0,0,0,1)] flex flex-col justify-between text-left relative min-h-[180px] cursor-none group"
          >
            <div>
              <div className="flex items-center justify-between mb-4"><span className="font-mono font-black text-xl text-slate-950 transition-transform duration-300 group-hover:scale-110 block">@</span></div>
              <h3 className="font-mono font-black text-base tracking-wider uppercase mb-1">GMAIL</h3>
            </div>
            <div className="mt-6 font-mono text-[10px] font-black text-slate-950 tracking-wider underline truncate">razorthekiller8@gmail.com</div>
          </motion.a>

        </div>
      </div>
    </section>
  );
}