import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCode, FaUserTie, FaRegCalendarAlt } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { skillTree, projectsData } from "../data/portfolioData.jsx";

export default function PortofolioSection({
  portofolioRef,
  portofolioTab,
  setPortofolioTab,
  isSingularity,
}) {
  return (
    <section
      ref={portofolioRef}
      id="portofolio"
      className="min-h-screen py-24 border-t border-slate-900/60 relative w-full overflow-hidden flex flex-col items-center justify-center px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ type: "spring", stiffness: 45, damping: 20 }}
        className="max-w-6xl mx-auto relative z-10 flex flex-col items-center w-full"
      >
        {/* TAB SELECTION */}
        <div className="w-full max-w-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800/80 p-2 mb-16 flex items-center justify-between shadow-[0_0_25px_rgba(0,0,0,0.6)] relative z-30">
          <button
            onClick={() => setPortofolioTab("SKILLS")}
            className="w-1/2 relative font-mono text-xs font-black tracking-[0.25em] py-3 transition-all duration-300 cursor-none block overflow-visible"
          >
            <div
              className={`w-full h-full absolute inset-0 -skew-x-12 border transition-all duration-500 ${portofolioTab === "SKILLS" ? (isSingularity ? "border-purple-500 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.4)]" : "border-cyan-400 bg-cyan-400/10 shadow-[0_0_15px_rgba(34,211,238,0.4)]") : "border-transparent text-slate-500 hover:text-slate-300"}`}
            />
            <span
              className={`relative z-10 block skew-x-0 transition-colors duration-300 ${portofolioTab === "SKILLS" ? "text-white" : "text-slate-500"}`}
            >
              MY SKILLS
            </span>
          </button>
          <button
            onClick={() => setPortofolioTab("PROJECTS")}
            className="w-1/2 relative font-mono text-xs font-black tracking-[0.25em] py-3 transition-all duration-300 cursor-none block overflow-visible"
          >
            <div
              className={`w-full h-full absolute inset-0 -skew-x-12 border transition-all duration-500 ${portofolioTab === "PROJECTS" ? (isSingularity ? "border-purple-500 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.4)]" : "border-cyan-400 bg-cyan-400/10 shadow-[0_0_15px_rgba(34,211,238,0.4)]") : "border-transparent text-slate-500 hover:text-slate-300"}`}
            />
            <span
              className={`relative z-10 block skew-x-0 transition-colors duration-300 ${portofolioTab === "PROJECTS" ? "text-white" : "text-slate-500"}`}
            >
              FEATURED PROJECTS
            </span>
          </button>
        </div>

        {/* TAB CONTENT */}
        <div className="w-full relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {portofolioTab === "SKILLS" && (
              <motion.div
                key="skills-tree"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full flex flex-col items-center"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.12 },
                    },
                  }}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-start relative mt-4"
                >
                  {skillTree.map((branch) => (
                    <motion.div
                      key={branch.category}
                      variants={{
                        hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
                        visible: {
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                          transition: {
                            type: "spring",
                            stiffness: 80,
                            damping: 12,
                          },
                        },
                      }}
                      className="flex flex-col items-center"
                    >
                      <motion.div
                        animate={{
                          boxShadow: isSingularity
                            ? [
                                "0 0 5px rgba(168,85,247,0.1)",
                                "0 0 12px rgba(168,85,247,0.3)",
                                "0 0 5px rgba(168,85,247,0.1)",
                              ]
                            : [
                                "0 0 5px rgba(6,182,212,0.1)",
                                "0 0 12px rgba(6,182,212,0.3)",
                                "0 0 5px rgba(6,182,212,0.1)",
                              ],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className={`w-full flex items-center justify-center gap-2 py-2.5 border bg-slate-900/80 backdrop-blur-sm font-mono text-[10px] font-bold tracking-widest text-slate-300 mb-4 transition-all duration-500 ${isSingularity ? "border-purple-900/60" : "border-cyan-900/60"}`}
                      >
                        <span
                          className={`text-xs ${isSingularity ? "text-purple-400" : "text-cyan-400"}`}
                        >
                          {branch.icon}
                        </span>
                        {branch.category}
                      </motion.div>

                      <div className="w-full space-y-3">
                        {branch.skills.map((skill) => (
                          <motion.div
                            key={skill.name}
                            whileHover={{
                              scale: 1.03,
                              x: 6,
                              boxShadow: isSingularity
                                ? "0 0 25px rgba(168,85,247,0.35)"
                                : "0 0 25px rgba(6,182,212,0.35)",
                            }}
                            whileTap={{ scale: 0.98 }}
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 25,
                            }}
                            className={`p-4 border bg-slate-950/90 backdrop-blur-sm flex items-start gap-3.5 group transition-all duration-300 relative overflow-hidden ${isSingularity ? "border-purple-950 hover:border-purple-500" : "border-slate-900 hover:border-cyan-400"}`}
                          >
                            <div
                              className="absolute inset-0 w-1/2 h-full opacity-0 group-hover:opacity-20 pointer-events-none skew-x-12 -translate-x-full group-hover:animate-[shimmer_1s_ease-in-out] bg-gradient-to-r from-transparent via-white to-transparent"
                              style={{
                                backgroundImage:
                                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                              }}
                            />
                            <div
                              className={`p-2.5 border text-lg rounded-sm shrink-0 transition-all duration-300 ${isSingularity ? "border-purple-900/40 bg-purple-950/20 text-purple-400 group-hover:border-purple-400 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(168,85,247,0.6)] group-hover:scale-110" : "border-slate-800/60 bg-cyan-950/10 text-cyan-400 group-hover:border-cyan-400 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] group-hover:scale-110"}`}
                            >
                              {skill.icon}
                            </div>
                            <div className="font-mono space-y-0.5 text-left flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-xs font-black tracking-wider text-slate-200 uppercase group-hover:text-white transition-colors">
                                  {skill.name}
                                </h4>
                                <span className="text-[7px] font-bold px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-sm group-hover:text-white group-hover:border-slate-600 transition-colors">
                                  {skill.level}
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-500 tracking-wide leading-relaxed group-hover:text-slate-400 transition-colors">
                                {skill.desc}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {portofolioTab === "PROJECTS" && (
              <motion.div
                key="projects-grid"
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -15 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-stretch"
              >
                {projectsData.map((project, pIdx) => {
                  const defaultRotate = pIdx % 2 === 0 ? -1.5 : 1.5;
                  return (
                    <motion.div
                      key={project.title}
                      initial={{ rotate: defaultRotate, y: 0 }}
                      whileHover={{
                        y: -12,
                        rotate: pIdx % 2 === 0 ? -0.5 : 0.5,
                        boxShadow: "16px 16px 0px rgba(0,0,0,1)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 15,
                      }}
                      className="bg-white text-slate-900 flex flex-col border-4 border-slate-950 text-left rounded-sm shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden relative"
                    >
                      {/* PEMBUNGKUS GAMBAR (SUDAH FIX) */}
                      <div className="h-44 bg-slate-900 border-b-4 border-slate-950 flex flex-col items-center justify-center relative overflow-hidden group">
                        {project.imageHolder ? (
                          <img
                            src={project.imageHolder}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <span className="font-mono text-[9px] text-slate-600 tracking-widest font-bold">
                            [ NO IMAGE ]
                          </span>
                        )}

                        {/* Gradien Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90 pointer-events-none" />

                        {/* Tags di Atas Gambar */}
                        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 max-w-[90%] z-10">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[8px] font-mono font-bold bg-white text-slate-900 px-2 py-0.5 border border-slate-950 shadow-[1px_1px_0px_rgba(0,0,0,1)] rounded-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* KONTEN CARD */}
                      <div className="p-5 flex flex-col flex-grow font-sans">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono font-black tracking-wider text-slate-500 uppercase mb-2">
                          <FaCode className="shrink-0 text-slate-900 text-xs" />
                          <h3>{project.title}</h3>
                        </div>
                        <h4 className="text-sm font-black tracking-tight text-slate-900 leading-snug uppercase mb-4">
                          {project.subtitle}
                        </h4>

                        <div className="space-y-1.5 mb-4 border-b border-t border-slate-200 py-3 font-mono text-[10px]">
                          <div className="flex items-center gap-2 text-slate-700">
                            <FaUserTie className="text-slate-900 text-xs shrink-0" />
                            <span className="font-black text-[9px]">
                              {project.role}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-500">
                            <FaRegCalendarAlt className="text-slate-900 text-xs shrink-0" />
                            <span className="font-bold text-[9px]">
                              {project.date}
                            </span>
                          </div>
                        </div>

                        <p className="text-[11.5px] text-slate-600 leading-relaxed font-normal mb-6 flex-grow">
                          {project.desc}
                        </p>

                        {/* BUTTON SOURCE CODE */}
                        <div className="w-full mt-auto pt-2 font-mono text-[10px]">
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-slate-800 text-white font-black border-2 border-slate-950 shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_rgba(0,0,0,1)] transition-all rounded-sm cursor-none"
                          >
                            <SiGithub className="text-xs" /> SOURCE CODE
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
