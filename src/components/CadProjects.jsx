import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cadProjects } from "../constants";
import { styles } from "../styles";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ProjectModal from "./ProjectModal";

const CadProjects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(-1);

  useEffect(() => {
    window.scrollTo({top:0, behavior:"instant"});
  }, []);

  const handleOpenModal = (project) => {
    const index = cadProjects.findIndex((p) => p.id === project.id);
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
    if (newIndex >= 0 && newIndex < cadProjects.length) {
      setCurrentProjectIndex(newIndex);
      setSelectedProject(cadProjects[newIndex]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b14] text-white">
      <Navbar />

      <main className={`flex-1 max-w-7xl w-full mx-auto ${styles.paddingX} pt-28 pb-20`}>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          ← Back to Portfolio
        </Link>

        <div className="mt-6 pb-8 border-b border-white/10">
          <h1 className={styles.sectionHeadText}>CAD Projects</h1>
          <p className="mt-2 text-base sm:text-lg text-slate-300">
            {cadProjects.length} designs · Watch the videos, rotate the models or open the original files.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cadProjects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => handleOpenModal(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenModal(project);
                }
              }}
              className="project-card group flex flex-col rounded-2xl overflow-hidden cursor-pointer bg-[#0b1322] border border-white/10 hover:border-cyan-400/50 transition-colors duration-200"
            >
              <div className="relative w-full h-64 sm:h-72 bg-[#070b14] border-b border-white/10 overflow-hidden">
                <span className="plate">FIG. {String(index+1).padStart(2,"0")}</span><img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {project.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-300 line-clamp-1">
                    {project.shortOverview}
                  </p>
                  <p className="mt-2 text-xs font-mono text-slate-400">
                    {project.model ? "Interactive 3D · " : ""}Video · {project.tags.slice(0, 2).join(" · ")}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-cyan-300">
                    View Details →
                  </span>
                  <a
                    href={project.filesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-medium text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    View Files ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        projects={cadProjects}
        currentIndex={currentProjectIndex}
        onNavigate={handleNavigateProject}
      />
    </div>
  );
};

export default CadProjects;
