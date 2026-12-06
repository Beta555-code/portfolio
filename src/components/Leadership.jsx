import { motion } from "framer-motion";
import React from "react";
import { achievements, leadership } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Leadership = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Student Leadership &amp; Recognition
        </p>
        <h2 className={styles.sectionHeadText}>Leadership &amp; Achievements.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-300">
            Leadership Roles
          </p>
          {leadership.map((item, idx) => (
            <motion.div
              key={item.role}
              variants={fadeIn("up", "tween", idx * 0.12, 0.5)}
              className="rounded-2xl border border-white/10 bg-[#0b1322]/90 p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">{item.role}</h3>
                <span className="w-fit rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-mono text-cyan-300">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-cyan-200">
                {item.organization}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-300">
            Achievements
          </p>
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={fadeIn("up", "tween", idx * 0.12, 0.5)}
              className="rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/10 via-[#0b1322] to-[#0b1322] p-6"
            >
              <span className="inline-block rounded-full border border-emerald-400/35 bg-emerald-400/15 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-emerald-300">
                {item.context}
              </span>
              {item.image && (
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#070b14]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-48 object-cover"
                  />
                </div>
              )}
              <h3 className="mt-4 text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Leadership, "leadership");
