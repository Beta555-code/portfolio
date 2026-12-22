import React from "react";
import { profile } from "../constants";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#050912] text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-base font-bold text-white tracking-wide">
            {profile.name}
          </p>
          <p className="text-xs text-cyan-300 mt-0.5">
            {profile.title} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-xs uppercase tracking-[0.14em]">
          <a href="/#about" className="hover:text-cyan-300 transition-colors">
            About
          </a>
          <a href="/#skills" className="hover:text-cyan-300 transition-colors">
            Skills
          </a>
          <a href="/#projects" className="hover:text-cyan-300 transition-colors">
            Projects
          </a>
          <a href="/#experience" className="hover:text-cyan-300 transition-colors">
            Experience
          </a>
          <a href="/#education" className="hover:text-cyan-300 transition-colors">
            Education
          </a>
          <a href="/#contact" className="hover:text-cyan-300 transition-colors">
            Contact
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={`mailto:${profile.email}`}
            className="text-slate-300 hover:text-cyan-300 transition-colors"
          >
            {profile.email}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={profile.phoneHref}
            className="text-slate-300 hover:text-cyan-300 transition-colors"
          >
            {profile.phone}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-cyan-300 transition-colors"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-cyan-300 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
