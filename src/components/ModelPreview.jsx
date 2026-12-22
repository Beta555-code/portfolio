import { useEffect, useRef, useState } from "react";
import { FiMaximize, FiMinus, FiPlus, FiRefreshCw } from "react-icons/fi";

export default function ModelPreview({ project, onFallback }) {
  const host = useRef(null);
  const viewer = useRef(null);
  const [state, setState] = useState("loading");
  const [parts, setParts] = useState(0);
  const [spacing, setSpacing] = useState(0);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const fail = () => { if (active) setState("failed"); };
    import("./cadViewer").then(async ({ openModel }) => {
      if (!active) return;
      const model = await openModel(host.current, project.model, controller.signal, fail, project.id);
      if (!active) return model.dispose();
      viewer.current = model;
      setParts(model.parts);
      setState("ready");
    }).catch(fail);
    return () => {
      active = false;
      controller.abort();
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, [project.model, project.id]);

  return (
    <div className="cad-stage">
      <div ref={host} className="cad-surface" aria-label={project.name + " interactive model"} />
      {state === "loading" && <span role="status">Loading model…</span>}
      {state === "failed" && (
        <button className="text-orange-300" onClick={onFallback}>
          3D unavailable · View original render
        </button>
      )}
      {state === "ready" && <>
        <span className="cad-help">Drag to rotate · Pinch or scroll to zoom · Right-drag to pan</span>
        <div className="tools">
          {parts > 1 && <label>Explode
            <input type="range" min="0" max="100" value={spacing}
              onChange={event => {
                setSpacing(event.target.value);
                viewer.current.explode(Number(event.target.value) / 100);
              }} />
          </label>}
          <button aria-label="Zoom out" onClick={() => viewer.current.zoom(1.25)}><FiMinus /></button>
          <button aria-label="Zoom in" onClick={() => viewer.current.zoom(.8)}><FiPlus /></button>
          <button aria-label="Reset model" onClick={() => { setSpacing(0); viewer.current.reset(); }}><FiRefreshCw /></button>
          {document.fullscreenEnabled && <button aria-label="Toggle fullscreen" onClick={() =>
            document.fullscreenElement ? document.exitFullscreen() : host.current.parentElement.requestFullscreen()
          }><FiMaximize /></button>}
        </div>
      </>}
    </div>
  );
}
