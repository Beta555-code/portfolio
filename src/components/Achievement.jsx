import { motion } from "framer-motion";
import React from "react";
import { certifications } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Achievement = () => {
  return (
    <div className="achievement-background">
      <style>{`
        .achievement-background {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          margin: -2rem -1rem;
          padding: 2rem 1rem;
          background: radial-gradient(circle at 50% 48%, rgba(34, 211, 238, 0.06), transparent 45%);
        }
        .achievement-background__art {
          position: absolute;
          inset: 0;
          z-index: -1;
          width: 100%;
          height: 100%;
          opacity: 0.16;
          pointer-events: none;
        }
      `}</style>

      <svg
        className="achievement-background__art"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="achievement-grid"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 96 0 L 0 0 0 96"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="1200" height="900" fill="url(#achievement-grid)" />
      </svg>

      <motion.div variants={textVariant()} className="relative z-10">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Verified Credentials &amp; Awards
        </p>
        <h2 className={styles.sectionHeadText}>Certifications.</h2>
      </motion.div>

      <div className="relative z-10 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            variants={fadeIn("up", "tween", idx * 0.08, 0.5)}
            className="rounded-2xl border border-white/10 bg-[#0b1322]/90 p-5 sm:p-6 flex flex-col justify-between hover:border-cyan-400/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-cyan-300">
                  {cert.category}
                </span>
                {cert.date && (
                  <span className="text-[11px] font-mono text-slate-400">
                    {cert.date}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-lg font-bold text-white leading-snug">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-emerald-300">
                {cert.issuer}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {cert.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
              {cert.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-slate-300"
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
