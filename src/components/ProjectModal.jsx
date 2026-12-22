import Drive from "./Drive";
import ModelPreview from "./ModelPreview";
import Inspector from "./Inspector";
import { AnimatePresence, motion } from "framer-motion";
import React, { useCallback, useEffect, useMemo, useState } from "react";

const getProjectImages = (project) => {
  if (!project) return [];
  const gallery = Array.isArray(project.gallery) ? project.gallery : [];
  if (gallery.length > 0) return gallery;
  return project.image ? [project.image] : [];
};

const ProjectModal = ({
  project,
  isOpen,
  onClose,
  projects = [],
  currentIndex = -1,
  onNavigate,
  previewReady = false,
}) => {
  const [selection, setSelection] = useState(null);
  const view = selection?.id === project?.id ? selection?.view : "Render";
  const choose = view => setSelection({ id: project.id, view });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const projectKey = project?.id ?? project?.name ?? "";
  const images = useMemo(() => getProjectImages(project), [project]);
  const safeImageIndex =
    images.length > 0 ? Math.min(currentImageIndex, images.length - 1) : 0;

  useEffect(() => {
    setSelection(null);
    setCurrentImageIndex(0);
  }, [projectKey]);

  const navigateToProject = useCallback(
    (newIndex) => {
      if (!onNavigate || newIndex < 0 || newIndex >= projects.length) return;
      setCurrentImageIndex(0);
      onNavigate(newIndex);
    },
    [onNavigate, projects.length]
  );

  useEffect(() => {
    if (!isOpen || !project) return;

    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (document.fullscreenElement) return;
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.target.matches?.("video, input")) return;
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        navigateToProject(currentIndex - 1);
      } else if (e.key === "ArrowRight" && currentIndex < projects.length - 1) {
        navigateToProject(currentIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalStyle;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, navigateToProject, currentIndex, project, projects.length]);

  if (!project) return null;

  const currentImage = images[safeImageIndex] || project.image;

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-hidden"
        >
          <motion.div
            key={projectKey} role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ scale: 0.95, opacity: 0, y: previewReady ? 6 : 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#0c1424] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-cyan-400/20"
          >
            <button
              type="button"
              autoFocus onClick={onClose}
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15 transition-colors"
              aria-label="Close project details"
            >
              ✕
            </button>

            {/* Gallery / Visual */}
            {project.video && <div className="cad-switch" role="group" aria-label="Preview type">
              {["Render", "Video", ...(project.model ? ["3D model"] : []),
                ...(project.id === "spur-gear-train" ? ["Gear demo"] : [])].map(option =>
                <button key={option} aria-pressed={view === option} onClick={() => choose(option)}>
                  {option}
                </button>
              )}
            </div>}
            {view === "Video" && project.video ? (
              <video className="cad-video" src={project.video} controls autoPlay muted playsInline loop
                aria-label={project.name + " CAD video"} poster={project.image}
                onError={() => choose("Render")} />
            ) : view === "3D model" && project.model ? (
              <ModelPreview project={project} onFallback={() => choose("Render")} />
            ) : view === "Gear demo" ? <div className="demo"><Drive /></div> : (
            <div className="relative w-full h-[320px] sm:h-[440px] bg-[#070b14] border-b border-white/10">
              {currentImage ? (
                <div style={{height: images.length > 1 ? "calc(100% - 64px)" : "100%"}}>
                  <Inspector key={currentImage} src={currentImage} name={project.name} />
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.18),transparent_45%),linear-gradient(135deg,#0d1729,#070b14)]">
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.18em] text-cyan-300">
                    {project.category}
                  </span>
                  <p className="mt-3 text-xl font-bold text-white max-w-md">
                    {project.name}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    Supporting project photographs / diagrams can be added here
                  </p>
                </div>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/15 flex items-center justify-center"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/15 flex items-center justify-center"
                  >
                    ›
                  </button>

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 bg-black/65 px-2.5 py-1.5 rounded-xl border border-white/10 max-w-[90%] overflow-x-auto">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex(idx);
                        }}
                        className={`w-12 h-9 rounded-lg overflow-hidden shrink-0 border transition-all ${
                          idx === safeImageIndex
                            ? "border-cyan-400 scale-105"
                            : "border-white/15 opacity-55 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>)}

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="rounded-md border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                      {project.category}
                    </span>
                    <span className="rounded-md border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                      {project.status}
                    </span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-bold text-white"
                  >
                    {project.name}
                  </h2>
                </div>

                {projects.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIndex <= 0}
                      onClick={() => navigateToProject(currentIndex - 1)}
                      className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white disabled:opacity-30 hover:border-cyan-400/50"
                    >
                      ← Prev
                    </button>
                    <span className="text-xs font-mono text-slate-400">
                      {currentIndex + 1}/{projects.length}
                    </span>
                    <button
                      type="button"
                      disabled={currentIndex >= projects.length - 1}
                      onClick={() => navigateToProject(currentIndex + 1)}
                      className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white disabled:opacity-30 hover:border-cyan-400/50"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {project.shortOverview}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-[#070b14]/75 p-4">
                  <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-cyan-300">
                    Objective / Problem Statement
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.objective}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#070b14]/75 p-4">
                  <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-emerald-300">
                    My Contribution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.contribution}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#070b14]/75 p-4 md:col-span-2">
                  <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-cyan-300">
                    Design &amp; Development Process
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.process}
                  </p>
                </div>

                {project.results && (
                  <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-4 md:col-span-2">
                    <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-emerald-300">
                      Results &amp; Outcome
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {project.results}
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
                    Engineering Concepts Involved
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    {project.concepts?.map((concept) => (
                      <li key={concept} className="flex items-start gap-2">
                        <span className="text-cyan-400">▪</span>
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
                    Technologies &amp; Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.filesUrl && (
                <div className="pt-2 border-t border-white/10 flex justify-end">
                  <a
                    href={project.filesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
                  >
                    View Files ↗
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
