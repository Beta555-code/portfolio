import { motion } from "framer-motion";
import React from "react";
import Enclosure from "./Enclosure";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Experience</h2>
      </motion.div>

      <div className="mt-10 space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={`${exp.company}-${idx}`}
            variants={fadeIn("up", "tween", 0.15, 0.6)}
            className="relative rounded-md border border-orange-400/25 bg-[#20211e]/90 p-6 sm:p-8 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {exp.role}
                </h3>
                <p className="text-base font-semibold text-orange-300 mt-0.5">
                  {exp.company}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="inline-block rounded border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-xs font-mono text-orange-300">
                  {exp.period}
                </span>
                <p className="mt-1 text-xs text-stone-400">{exp.location}</p>
              </div>
            </div>

            <ul className="mt-5 space-y-3 text-sm sm:text-base text-stone-300">
              {exp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-orange-400 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-orange-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            {exp.prototype === "pcb-enclosure" && <Enclosure />}
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
