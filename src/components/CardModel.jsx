import { useEffect, useRef, useState } from "react";

export default function CardModel({ project }) {
  const host = useRef(null);
  const start = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let viewer;
    const fallback = () => {
      if (!signal.aborted) setReady(false);
    };
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      try {
        const { openModel } = await import("./cadViewer");
        if (signal.aborted) return;
        viewer = await openModel(host.current, project.model, signal, fallback, project.id, true);
        if (signal.aborted) viewer.dispose();
        else setReady(true);
      } catch {
        fallback();
      }
    }, { rootMargin: "160px" });
    observer.observe(host.current);
    return () => {
      observer.disconnect();
      controller.abort();
      viewer?.dispose();
    };
  }, [project]);

  return (
    <div
      className="card-model relative w-full aspect-[4/3] overflow-hidden"
      onPointerDown={event => { start.current = [event.clientX, event.clientY]; }}
      onPointerMove={event => {
        if (!start.current) return;
        const [x, y] = start.current;
        if (Math.hypot(event.clientX - x, event.clientY - y) > 5) start.current = null;
      }}
      onClick={event => {
        if (event.detail && !start.current) event.stopPropagation();
        start.current = null;
      }}
    >
      <div ref={host} className="absolute inset-0" />
      {!ready && <img src={project.image} alt={project.name} loading="lazy"
        className="absolute inset-0 w-full h-full object-contain p-4 bg-[#232522]" />}
    </div>
  );
}
