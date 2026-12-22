import { motion } from "framer-motion";
import React from "react";
import { exhaustManifold, pcbEnclosure, psuCasing } from "../assets";
import { CAD_ONEDRIVE_LINKS, profile } from "../constants";
import { relevantCoursework } from "../constants/skills";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const HIGHLIGHTS = [
  { label: "Institution", value: "SIT Pune (2023–Present)" },
  { label: "CGPA", value: "8.76 / 10.00" },
  { label: "Location", value: "Pune, Maharashtra, India" },
  { label: "Target Role", value: "Mechanical Design / Analysis Intern" },
];

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Introduction
        </p>
        <h2 className={styles.sectionHeadText}>About Me.</h2>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <motion.div
          variants={fadeIn("", "", 0.1, 0.8)}
          className="lg:col-span-7 space-y-4"
        >
          <p className="text-slate-300 text-base sm:text-[17px] leading-[30px]">
            {profile.objective}
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            As a 4th-year Mechanical Engineering undergraduate at Symbiosis
            Institute of Technology, Pune, my work bridges 3D CAD modelling,
            Design for Additive Manufacturing (DfAM), engineering simulation,
            and hands-on experimental systems—from campus indoor air quality
            monitoring to Li-ion cell life-cycle testing. I’m interested in developing mechanical systems in SolidWorks, exploring FEA and CFD for design decisions, and connecting prototypes to industrial automation and robotics.
          </p>

          <div className="pt-2">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-300 mb-3">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2.5">
              {relevantCoursework.map((course) => (
                <span
                  key={course}
                  className="rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          </motion.div><motion.div variants={fadeIn("left","tween",0.1,0.5)} className="lg:col-span-5 space-y-3">
            {[
              {
                title: "Simple Exhaust Manifold",
                image: exhaustManifold,
                href: CAD_ONEDRIVE_LINKS["simple-exhaust-manifold"],
              },
              {
                title: "Outer Sheet Metal for Power Supply",
                image: psuCasing,
                href: CAD_ONEDRIVE_LINKS["psu-sheet-metal-casing"],
              },
              {
                title: "3D-Printed PCB Enclosure",
                image: pcbEnclosure,
                href: CAD_ONEDRIVE_LINKS["pcb-enclosure-dfam"],
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-cyan-400/25 bg-[#0d1526] p-3.5 hover:border-cyan-400/60 transition-colors"
              >
                <img
                  loading="lazy" src={item.image}
                  alt={item.title}
                  className="h-16 w-20 rounded-lg bg-[#070b14] object-contain p-1 border border-white/10 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-300">
                    Featured CAD Model
                  </p>
                  <p className="text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    View CAD project files on OneDrive ↗
                  </p>
                </div>
              </a>
            ))}
        </motion.div>

        <motion.div
          variants={fadeIn("left", "tween", 0.2, 0.8)}
          className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-cyan-400/20 bg-[#0d1526] p-4"
            >
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-300/80">
                {item.label}
              </p>
              <p className="mt-2 text-sm sm:text-base font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
