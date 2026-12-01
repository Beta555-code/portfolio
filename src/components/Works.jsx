import React, { useState } from "react";
import { Link } from "react-router-dom";
import { featuredProjects } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import ProjectModal from "./ProjectModal";

const FeaturedProjectCard = ({ project, onOpenModal }) => {
  return (
    <div
      onClick={() => onOpenModal(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenModal(project);
        }
      }}
      className="group flex flex-col rounded-2xl overflow-hidden cursor-pointer bg-[#0b1322] border border-white/10 hover:border-cyan-400/50 transition-colors duration-200"
    >
      <div className="relative w-full h-56 bg-[#070b14] border-b border-white/10 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.14),transparent_50%),linear-gradient(135deg,#0d1729,#070b14)]">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-300">
              {project.status}
            </span>
            <p className="mt-2 text-base font-semibold text-white/90 max-w-xs">
              {project.name}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 line-clamp-3">
            {project.shortOverview}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">
            {project.status}
          </span>
          <span className="text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition-transform">
            View Details →
          </span>
        </div>
      </div>
    </div>
  );
};

const Works = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(-1);

  const handleOpenModal = (project) => {
    const index = featuredProjects.findIndex((p) => p.id === project.id);
    setCurrentProjectIndex(index);
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    window.setTimeout(() => {
      setSelectedProject(null);
      setCurrentProjectIndex(-1);
    }, 200);
  };

  const handleNavigateProject = (newIndex) => {
    if (newIndex >= 0 && newIndex < featuredProjects.length) {
      setCurrentProjectIndex(newIndex);
      setSelectedProject(featuredProjects[newIndex]);
    }
  };

  return (
    <>
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
              Selected Engineering Work
            </p>
            <h2 className={styles.sectionHeadText}>
              Featured Engineering Projects.
            </h2>
          </div>

          <Link
            to="/cad-projects"
            className="text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors shrink-0"
          >
            CAD Projects →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:justify-start">
          <Link
            to="/cad-projects"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-6 py-3 text-sm font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
          >
            View All CAD Projects →
          </Link>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        projects={featuredProjects}
        currentIndex={currentProjectIndex}
        onNavigate={handleNavigateProject}
      />
    </>
  );
};

export default SectionWrapper(Works, "projects");
