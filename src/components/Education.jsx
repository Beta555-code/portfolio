import { motion } from "framer-motion";
import React from "react";
import { education } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Education = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Academic Foundation
        </p>
        <h2 className={styles.sectionHeadText}>Education.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {education.map((edu, index) => (
          <motion.div
            key={edu.institution}
            variants={fadeIn("up", "tween", index * 0.15, 0.6)}
            className="rounded-2xl border border-white/10 bg-[#0b1322]/90 p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-mono text-cyan-300">
                  {edu.period}
                </span>
                <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {edu.score}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                {edu.institution}
              </h3>
              <p className="mt-1 text-sm sm:text-base font-medium text-cyan-200">
                {edu.degree}
              </p>
              <p className="mt-1 text-xs text-slate-400">{edu.level}</p>
            </div>

            {edu.coursework && edu.coursework.length > 0 && (
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Education, "education");
