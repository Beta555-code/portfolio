import { FiBox, FiCpu, FiActivity, FiCode, FiUsers } from "react-icons/fi";
const icons = { design: FiBox, analysis: FiActivity, automation: FiCpu, programming: FiCode, strengths: FiUsers };
import { motion } from "framer-motion";
import React, { useState } from "react";
import { skillGroups } from "../constants/skills";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const SkillKeyboard = () => {
  const [activeGroup, setActiveGroup] = useState("all");

  const visibleGroups =
    activeGroup === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeGroup);

  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Skills</h2>
      </motion.div>

      <div className="skill-tabs mt-6 flex flex-wrap gap-2.5" role="group" aria-label="Filter skills">
        <button
          type="button"
          aria-pressed={activeGroup === "all"}
          onClick={() => setActiveGroup("all")}
          className={`rounded border px-4 py-2 text-xs font-semibold tracking-normal transition-colors ${
            activeGroup === "all"
              ? "border-orange-400 bg-orange-400 text-stone-950"
              : "border-white/15 bg-white/[0.03] text-stone-300 hover:border-orange-400/40 hover:text-white"
          }`}
        >
          All skills
        </button>
        {skillGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            aria-pressed={activeGroup === group.id}
            onClick={() => setActiveGroup(group.id)}
            className={`rounded border px-4 py-2 text-xs font-semibold tracking-normal transition-colors ${
              activeGroup === group.id
                ? "border-orange-400 bg-orange-400 text-stone-950"
                : "border-white/15 bg-white/[0.03] text-stone-300 hover:border-orange-400/40 hover:text-white"
            }`}
          >
            {group.title}
          </button>
        ))}
      </div>

      <div className="skill-list mt-8 space-y-8" aria-live="polite">
        {visibleGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-md border border-white/10 bg-[#20211e]/85 p-5 sm:p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-400">
                  {group.subtitle}
                </p>
              </div>
              <span
                className="w-fit rounded-full border px-3 py-1 text-[10px] font-mono tracking-normal"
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
                  className="competency rounded-md border border-white/10 bg-[#171816]/80 p-4 hover:border-orange-400/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-base font-bold text-white">
                      {item.name}
                    </h4>
                  </div>
                  <p
                    className="mt-1 text-[11px] font-mono tracking-normal"
                    style={{ color: group.accent }}
                  >
                    {item.category}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(SkillKeyboard, "skills");
