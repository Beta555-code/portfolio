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
      className={`project-card group flex flex-col rounded-md overflow-hidden cursor-pointer bg-[#20211e] border border-white/10 hover:border-orange-400/50 transition-colors duration-200 ${project.photoStrip ? "md:col-span-2" : ""}`}
    >
      {project.photoStrip ? (
        <div className="grid grid-cols-3 gap-1 sm:gap-2">
          {project.gallery.map((photo, index) => (
            <div key={photo} className="overflow-hidden">
              <img src={photo} alt={project.galleryAlt[index]} loading="lazy"
                className="w-full aspect-square sm:aspect-[5/4] object-cover" />
            </div>
          ))}
        </div>
      ) : (
      <div className="relative w-full h-56 bg-[#171816] border-b border-white/10 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#20211e]">
            <span className="text-[11px] font-mono tracking-normal text-orange-300">
              {project.status}
            </span>
            <p className="mt-2 text-base font-semibold text-white/90 max-w-xs">
              {project.name}
            </p>
          </div>
        )}
      </div>

      )}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-orange-200 transition-colors leading-snug">
            {project.name}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-300">
            {project.shortOverview}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono text-stone-400">
            {project.status}
          </span>
          <span className="text-xs font-semibold text-orange-300 group-hover:translate-x-0.5 transition-transform">
            Details →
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
          <h2 className={styles.sectionHeadText}>Engineering <em>projects</em></h2>

          <Link
            to="/cad-projects"
            className="text-sm font-semibold text-orange-300 hover:text-orange-200 transition-colors shrink-0"
          >
            Browse all CAD projects ↗
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              onOpenModal={handleOpenModal}
            />
          ))}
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
