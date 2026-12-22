import { FiBox, FiCpu, FiActivity, FiCode, FiUsers } from "react-icons/fi";
const icons = { design: FiBox, analysis: FiActivity, automation: FiCpu, programming: FiCode, strengths: FiUsers };
import { motion } from "framer-motion";
import React, { useState } from "react";
import { skillGroups } from "../constants/skills";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const SkillKeyboard = () => {
  const [activeGroup, setActiveGroup] = useState("all");

  const visibleGroups =
    activeGroup === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeGroup);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Engineering Capabilities
        </p>
        <h2 className={styles.sectionHeadText}>Technical Skills.</h2>
      </motion.div>

      <div className="mt-6 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setActiveGroup("all")}
          className={`rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
            activeGroup === "all"
              ? "border-cyan-400 bg-cyan-400 text-slate-950"
              : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40 hover:text-white"
          }`}
        >
          All Skills
        </button>
        {skillGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setActiveGroup(group.id)}
            className={`rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
              activeGroup === group.id
                ? "border-cyan-400 bg-cyan-400 text-slate-950"
                : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40 hover:text-white"
            }`}
          >
            {group.title}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-8">
        {visibleGroups.map((group, groupIdx) => (
          <motion.div
            key={group.id}
            variants={fadeIn("up", "tween", groupIdx * 0.1, 0.5)}
            className="rounded-2xl border border-white/10 bg-[#0b1322]/85 p-5 sm:p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  {group.subtitle}
                </p>
              </div>
              <span
                className="w-fit rounded-full border px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em]"
                style={{
                  borderColor: `${group.accent}55`,
                  color: group.accent,
                  backgroundColor: `${group.accent}15`,
                }}
              >
                {React.createElement(icons[group.id], {size: 24})}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.skills.map((item) => (
                <div
                  key={item.name}
                  className="competency rounded-xl border border-white/10 bg-[#070b14]/80 p-4 hover:border-cyan-400/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-base font-bold text-white">
                      {item.name}
                    </h4>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: group.accent }}
                    />
                  </div>
                  <p
                    className="mt-1 text-[11px] font-mono uppercase tracking-wider"
                    style={{ color: group.accent }}
                  >
                    {item.category}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(SkillKeyboard, "skills");
