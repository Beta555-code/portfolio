import { motion } from "framer-motion";
import React from "react";
import { exhaustManifold, pcbEnclosure, psuCasing } from "../assets";
import { CAD_ONEDRIVE_LINKS } from "../constants";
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
        <h2 className={styles.sectionHeadText}>About me</h2>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <motion.div
          variants={fadeIn("", "", 0.1, 0.8)}
          className="lg:col-span-7 space-y-4"
        >
          <p className="text-stone-300 text-base sm:text-[17px] leading-[30px]">
            I’m in my final year at Symbiosis Institute of Technology in Pune.
            During my internship at FountLab, I worked on CAD models for 3D printing.
            A big part of that work was figuring out how the parts would fit once printed.
          </p>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            I’m looking for a design or analysis internship. I work with SolidWorks
            and I’m exploring how FEA and CFD can guide design decisions, especially
            in HVAC, industrial automation and robotics.
          </p>

          <div className="pt-2">
            <p className="text-xs font-mono tracking-normal text-orange-300 mb-3">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2.5">
              {relevantCoursework.map((course) => (
                <span
                  key={course}
                  className="rounded border border-orange-400/25 bg-orange-400/10 px-3.5 py-1.5 text-xs font-medium text-orange-200"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

        </motion.div>
        <motion.div variants={fadeIn("left","tween",0.1,0.5)} className="lg:col-span-5 space-y-3">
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
                className="group flex items-center gap-4 rounded-md border border-orange-400/25 bg-[#20211e] p-3.5 hover:border-orange-400/60 transition-colors"
              >
                <img
                  loading="lazy" src={item.image}
                  alt={item.title}
                  className="h-16 w-20 rounded bg-[#171816] object-contain p-1 border border-white/10 shrink-0"
                />
                <div className="min-w-0 flex-1">

                  <p className="text-sm font-bold text-white group-hover:text-orange-200 transition-colors">
                    {item.title}
                  </p>
                  <p className="text-xs text-stone-400">
                    Files on OneDrive ↗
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
              className="rounded-md border border-orange-400/20 bg-[#20211e] p-4"
            >
              <p className="text-[11px] font-mono tracking-normal text-orange-300/80">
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
