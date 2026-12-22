import { useState } from "react";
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
    detail: "The end plate has a round opening and a narrow slot. Their size and position in the interactive model are approximate.",
  },
];

export default function Enclosure() {
  const [view, setView] = useState(views[0]);

  return (
    <article className="prototype">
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
      <p>I 3D-printed this PCB enclosure during my internship at FountLab. Both photos show the third prototype I made.</p>
      <div className="prototype-pair">
        <a href={view.photo} target="_blank" rel="noreferrer">
          <span>My third print · Photo ↗</span>
          <img className="prototype-frame" src={view.photo} loading="lazy"
            alt={view.label + " of my third 3D-printed PCB enclosure prototype"} />
        </a>
        <div>
          <span>Interactive 3D model</span>
          <div className="prototype-frame">
            <ModelPreview key={view.id}
              project={{ id: view.id, name: "PCB enclosure", model }}
              onFallback={() => window.location.assign(view.photo)} />
          </div>
        </div>
      </div>
      <p aria-live="polite">{view.detail}</p>
    </article>
  );
}
