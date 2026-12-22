import { motion } from "framer-motion";
import React, { useState } from "react";
import { cadProjects } from "../constants";
import CardModel from "./CardModel";
import ProjectModal from "./ProjectModal";
import printedModel from "../assets/project/printed-enclosure.glb?url";
import printedPhoto from "../assets/project/enclosure-mount.png";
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

const featured = ["simple-exhaust-manifold", "psu-sheet-metal-casing", "pcb-enclosure-dfam"].map(id => {
  const project = cadProjects.find(item => item.id === id);
  if (id !== "pcb-enclosure-dfam") return project;
  return { ...project, id: "prototype-mount", model: printedModel, image: printedPhoto, gallery: [printedPhoto] };
});

const About = () => {
  const [selected, setSelected] = useState(null);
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
          {featured.map(project => (
            <div key={project.id} className="flex items-center gap-4 border-t border-white/15 pt-3">
              <button className="w-1/3 max-w-[148px] shrink-0 rounded bg-[#232522] overflow-hidden"
                aria-label={`Open 3D model of ${project.name}`} onClick={() => setSelected(project)}>
                <CardModel project={project} />
              </button>
              <div>
                <button className="text-left text-sm font-bold text-white hover:text-orange-200"
                  onClick={() => setSelected(project)}>{project.name}</button>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-xs">
                  <button className="text-orange-300 hover:underline" onClick={() => setSelected(project)}>
                    View 3D
                  </button>
                  <a href={project.filesUrl} target="_blank" rel="noopener noreferrer"
                    className="text-stone-400 hover:text-white">Files on OneDrive ↗</a>
                </div>
              </div>
            </div>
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
      <ProjectModal project={selected} isOpen={!!selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default SectionWrapper(About, "about");
