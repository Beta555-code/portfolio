import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../constants";
import Drive from "./Drive";

export default function Hero() {
  return (
    <section id="hero">
      <div className="stage">
        <div className="intro">
          <p className="kicker">Mechanical engineering student</p>
          <h1>Satvik <em>Gupta</em></h1>
          <p className="summary">
            I study mechanical engineering at SIT Pune. I’ve built a hydraulic claw,
            tested lithium-ion cells and helped set up air quality monitoring on campus.
          </p>
          <div className="actions">
            <a href="#projects">Explore my work <FiArrowDown /></a>
            <Link to="/cad-projects">CAD projects <FiArrowUpRight /></Link>
          </div>
        </div>
        <Drive />
        <div className="base">
          <a href={profile.resumePath} download><FiDownload /> Download résumé</a>
          <div>
            <a aria-label="GitHub" href={profile.github}><FiGithub /></a>
            <a aria-label="LinkedIn" href={profile.linkedin}><FiLinkedin /></a>
            <a aria-label="Email" href={'mailto:' + profile.email}><FiMail /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
