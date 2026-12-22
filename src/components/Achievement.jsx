import { motion } from "framer-motion";
import React from "react";
import { certifications } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Achievement = () => {
  return (
    <div className="achievement-background">

      <motion.div variants={textVariant()} className="relative z-10">
        <h2 className={styles.sectionHeadText}>Certifications</h2>
      </motion.div>

      <div className="relative z-10 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            variants={fadeIn("up", "tween", idx * 0.08, 0.5)}
            className="rounded-md border border-white/10 bg-[#20211e]/90 p-5 sm:p-6 flex flex-col justify-between hover:border-orange-400/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-orange-400/30 bg-orange-400/10 px-2.5 py-0.5 text-[10px] font-mono tracking-normal text-orange-300">
                  {cert.category}
                </span>
                {cert.date && (
                  <span className="text-[11px] font-mono text-stone-400">
                    {cert.date}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-lg font-bold text-white leading-snug">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-orange-300">
                {cert.issuer}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                {cert.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
              {cert.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-stone-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Achievement, "certifications");
