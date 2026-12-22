import { Link } from "react-router-dom"
import { FiArrowDown, FiArrowUpRight, FiBox, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi"
import {profile} from "../constants"
import Drive from "./Drive"

export default function Hero(){
 return <section id="hero">
 <div className="stage">
 <div className="intro">
 <p className="kicker">Mechanical engineering student</p>
 <h1>SATVIK<br/><span>GUPTA</span></h1>
 <h2>Mechanical Engineer <i>|</i> Design <i>|</i> Automation <i>|</i> Innovation</h2>
 <p className="summary">Exploring the intersection of mechanical design, engineering simulation, and intelligent automation to build practical engineering solutions.</p>
 <div className="actions">
 <a href="#projects">Explore My Work <FiArrowUpRight/></a>
 <Link to="/cad-projects"><FiBox/> View CAD Projects</Link>
 </div>
 <a className="download" href={profile.resumePath} download><FiDownload/> Download Resume</a>
 </div>
 <Drive/>
 <div className="base">
 <a href="#about"><FiArrowDown/> Scroll to explore</a>
 <div><a aria-label="GitHub" href={profile.github}><FiGithub/></a><a aria-label="LinkedIn" href={profile.linkedin}><FiLinkedin/></a><a aria-label="Email" href={'mailto:'+profile.email}><FiMail/></a></div>
 </div>
 </div>
 </section>
}
