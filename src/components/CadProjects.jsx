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
    <div className="min-h-screen flex flex-col bg-[#171816] text-white">
      <Navbar />

      <main className={`flex-1 max-w-7xl w-full mx-auto ${styles.paddingX} pt-28 pb-20`}>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-orange-300 hover:text-orange-200 transition-colors"
        >
          ← Back to portfolio
        </Link>

        <div className="mt-6 pb-8 border-b border-white/10">
          <h1 className={styles.sectionHeadText}>CAD projects</h1>
          <p className="mt-2 text-base sm:text-lg text-stone-300">
            Open a project to turn the model, watch a video or download the CAD files.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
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
              className="project-card group flex flex-col rounded-md overflow-hidden cursor-pointer bg-[#20211e] border border-white/10 hover:border-orange-400/50 transition-colors duration-200"
            >
              <div className="relative w-full aspect-[4/3] bg-[#171816] border-b border-white/10 overflow-hidden">
                <span className="plate">FIG. {String(index+1).padStart(2,"0")}</span><img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="text-lg font-bold text-white group-hover:text-orange-200 transition-colors">
                    {project.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-stone-300 line-clamp-3">
                    {project.shortOverview}
                  </p>

                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-orange-300">
                    Open project →
                  </span>
                  <a
                    href={project.filesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-medium text-stone-300 hover:text-orange-300 transition-colors"
                  >
                    Files ↗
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
