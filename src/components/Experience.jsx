import { motion } from "framer-motion";
import React from "react";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Industry Experience
        </p>
        <h2 className={styles.sectionHeadText}>Professional Experience.</h2>
      </motion.div>

      <div className="mt-10 space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={`${exp.company}-${idx}`}
            variants={fadeIn("up", "tween", 0.15, 0.6)}
            className="relative rounded-2xl border border-cyan-400/25 bg-[#0b1322]/90 p-6 sm:p-8 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {exp.role}
                </h3>
                <p className="text-base font-semibold text-cyan-300 mt-0.5">
                  {exp.company}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="inline-block rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-mono text-emerald-300">
                  {exp.period}
                </span>
                <p className="mt-1 text-xs text-slate-400">{exp.location}</p>
              </div>
            </div>

            <ul className="mt-5 space-y-3 text-sm sm:text-base text-slate-300">
              {exp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-cyan-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
