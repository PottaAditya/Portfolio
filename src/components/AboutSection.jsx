import React from "react";
import { motion } from "framer-motion";
import { aboutDictionary } from "../data/portfolioData.jsx";

export default function AboutSection({
  aboutRef,
  isAboutInView,
  isSingularity,
  lang,
  handleLangToggle,
}) {
  const photoVariants = {
    hidden: { opacity: 0, x: -60, rotate: -15 },
    visible: {
      opacity: 1,
      x: 0,
      rotate: -5,
      transition: { type: "spring", stiffness: 60, damping: 14, delay: 0.1 },
    },
  };

  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.25 },
    },
  };

  const textItemVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 16 },
    },
  };

  return (
    <section
      ref={aboutRef}
      id="about"
      className="min-h-screen border-t border-slate-900/60 relative w-full overflow-hidden flex flex-col justify-center items-center py-24 px-4 cursor-none"
    >
      <div className="max-w-5xl mx-auto px-2 relative z-10 flex flex-col md:flex-row items-center justify-center gap-14 w-full">
        <motion.div
          variants={photoVariants}
          initial="hidden"
          animate={isAboutInView ? "visible" : "hidden"}
          className="flex flex-col items-center min-w-[240px]"
        >
          <motion.div
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 250, damping: 12 }}
            className={`p-2.5 border bg-slate-950/90 backdrop-blur-sm shadow-2xl relative z-10 rotation-card tilt-effect transform ${isSingularity ? "border-purple-500/40 shadow-purple-950/30" : "border-cyan-500/40 shadow-cyan-950/30"}`}
          >
            <div className="w-52 h-64 bg-slate-900 border border-slate-800 flex items-center justify-center relative overflow-hidden group">
              <img
                src="/images/profile.jpeg"
                alt="Foto Profil Potta Aditya"
                className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${isSingularity ? "hue-rotate-[160deg] grayscale-[20%]" : ""}`}
              />

              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none opacity-20 z-10" />
            </div>

            <div className="text-center mt-3 font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              SYS.ID / PT-01
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={textContainerVariants}
          initial="hidden"
          animate={isAboutInView ? "visible" : "hidden"}
          className="flex-grow space-y-6 font-mono text-xs md:text-[15px] text-slate-400 leading-relaxed tracking-wide pt-2"
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] text-slate-500 tracking-widest font-bold uppercase">
              TRANSLATE LOCALE:
            </span>
            <button
              onClick={handleLangToggle}
              className="relative group block cursor-none"
            >
              <div
                className={`px-3 py-1 -skew-x-12 border ${isSingularity ? "border-purple-500/50 bg-purple-950/20" : "border-cyan-500/50 bg-cyan-950/20"}`}
              >
                <span
                  className={`block skew-x-12 text-[10px] font-black tracking-widest ${isSingularity ? "text-purple-300" : "text-cyan-300"}`}
                >
                  {lang} ➔ SWITCH
                </span>
              </div>
            </button>
          </div>

          <motion.p
            variants={textItemVariants}
            className={`border-l-2 pl-5 transition-colors ${isSingularity ? "border-purple-500/30" : "border-cyan-500/30"}`}
          >
            {aboutDictionary[lang]?.aboutP1}
          </motion.p>
          <motion.p
            variants={textItemVariants}
            className={`border-l-2 pl-5 transition-colors ${isSingularity ? "border-purple-500/30" : "border-cyan-500/30"}`}
          >
            {aboutDictionary[lang]?.aboutP2}
          </motion.p>

          <motion.div
            variants={textItemVariants}
            className="grid grid-cols-2 gap-4 pt-6 border-t border-t-slate-800/60 max-w-md"
          >
            <div>
              <div className="text-[10px] text-slate-500 tracking-wider font-bold uppercase">
                LOCATION:
              </div>
              <div
                className={`text-xs font-black tracking-widest mt-1 ${isSingularity ? "text-purple-400" : "text-cyan-400"}`}
              >
                Jember, East Java
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 tracking-wider font-bold uppercase">
                EXPERIENCE:
              </div>
              <div
                className={`text-xs font-black tracking-widest mt-1 ${isSingularity ? "text-purple-400" : "text-cyan-400"}`}
              >
                8 MONTHS+
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
