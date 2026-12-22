import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import ModelPreview from "./ModelPreview";
import model from "../assets/project/printed-enclosure.glb?url";
import mount from "../assets/project/enclosure-mount.png";
import base from "../assets/project/enclosure-base.png";
import "./Enclosure.css";

const views = [
  {
    id: "prototype-mount",
    label: "Mounting plate",
    photo: mount,
    detail: "The connector sits above the plate, between two slotted mounting tabs.",
  },
  {
    id: "prototype-base",
    label: "End plate",
    photo: base,
    detail: "The opposite end has a round opening and a narrow slot. I estimated their size and position from the photo for this model.",
  },
];

export default function Enclosure() {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: "250px" });
  const [view, setView] = useState(views[0]);

  return (
    <article ref={ref} className="prototype">
      <div className="prototype-heading">
        <h4>3D-printed PCB enclosure</h4>
        <div role="group" aria-label="Compare enclosure views">
          {views.map(item => (
            <button key={item.id} aria-pressed={item === view} onClick={() => setView(item)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite">{view.detail}</p>
      <div className="prototype-pair">
        <div>
          <div className="prototype-frame">
            {visible && <ModelPreview key={view.id}
              project={{ id: view.id, name: "PCB enclosure", model }}
              onFallback={() => window.location.assign(view.photo)} />}
          </div>
          <span>Interactive model</span>
        </div>
        <a href={view.photo} target="_blank" rel="noreferrer">
          <img className="prototype-frame" src={view.photo} loading="lazy"
            alt={view.label + " of the white 3D-printed PCB enclosure"} />
          <span>Printed prototype ↗</span>
        </a>
      </div>
    </article>
  );
}
