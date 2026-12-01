import { AnimatePresence, motion } from "framer-motion";
import {
  certifications,
  education,
  experiences,
  leadership,
  profile,
  projects,
} from "../constants";
import { skillGroups } from "../constants/skills";

const previewTransition = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1],
};

const PreviewFrame = ({ children, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 1.02, y: -8 }}
    transition={previewTransition}
    className={`relative h-[260px] w-[440px] max-w-full overflow-hidden rounded-xl border border-cyan-400/20 bg-[#0b1322] p-5 shadow-2xl ${className}`}
  >
    {children}
  </motion.div>
);

const PreviewHeader = ({ eyebrow, title }) => (
  <div className="relative z-10 flex items-start justify-between">
    <div>
      <p className="text-[10px] uppercase tracking-[0.22em] text-cyan-300">
        {eyebrow}
      </p>
      <h3 className="mt-1 text-xl font-bold tracking-tight text-white">
        {title}
      </h3>
    </div>
    <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-xs font-bold tracking-[0.18em] text-emerald-300">
      SG
    </span>
  </div>
);

const AboutPreview = () => (
  <PreviewFrame>
    <PreviewHeader eyebrow="Introduction" title={profile.name} />
    <p className="mt-3 text-xs font-medium text-cyan-200">{profile.title}</p>
    <p className="mt-2 text-xs leading-5 text-slate-300 line-clamp-4">
      {profile.objective}
    </p>
    <div className="mt-4 flex flex-wrap gap-1.5">
      {["AutoCAD", "Fusion 360", "Solid Edge", "ANSYS"].map((item) => (
        <span
          key={item}
          className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-cyan-200"
        >
          {item}
        </span>
      ))}
    </div>
  </PreviewFrame>
);

const SkillsPreview = () => (
  <PreviewFrame>
    <PreviewHeader eyebrow="Engineering Toolkit" title="Technical Skills" />
    <div className="mt-4 space-y-2.5">
      {skillGroups.map((group) => (
        <div
          key={group.id}
          className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
        >
          <p className="text-xs font-semibold text-white">{group.title}</p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            {group.skills.map((s) => s.name).join(" · ")}
          </p>
        </div>
      ))}
    </div>
  </PreviewFrame>
);

const ProjectsPreview = () => (
  <PreviewFrame>
    <PreviewHeader
      eyebrow={`${projects.length} Engineering Projects`}
      title="Projects"
    />
    <div className="mt-4 grid grid-cols-2 gap-2">
      {projects.slice(0, 4).map((project) => (
        <div
          key={project.id}
          className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
        >
          <p className="text-[10px] uppercase tracking-wider text-emerald-300">
            {project.category}
          </p>
          <p className="mt-1 line-clamp-2 text-xs font-semibold text-white">
            {project.name}
          </p>
        </div>
      ))}
    </div>
  </PreviewFrame>
);

const ExperiencePreview = () => (
  <PreviewFrame>
    <PreviewHeader eyebrow="Industry" title="Experience" />
    {experiences.map((exp) => (
      <div
        key={exp.company}
        className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3"
      >
        <p className="text-sm font-semibold text-white">{exp.role}</p>
        <p className="text-xs text-cyan-300">{exp.company}</p>
        <p className="mt-1 text-[11px] text-slate-400">{exp.period}</p>
      </div>
    ))}
  </PreviewFrame>
);

const EducationPreview = () => (
  <PreviewFrame>
    <PreviewHeader eyebrow="Academic Background" title="Education" />
    <div className="mt-4 space-y-2.5">
      {education.map((edu) => (
        <div
          key={edu.institution}
          className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
        >
          <p className="text-xs font-semibold text-white">{edu.institution}</p>
          <p className="text-[11px] text-cyan-200">{edu.degree}</p>
          <p className="mt-0.5 text-[10px] text-emerald-300">
            {edu.period} · {edu.score}
          </p>
        </div>
      ))}
    </div>
  </PreviewFrame>
);

const LeadershipPreview = () => (
  <PreviewFrame>
    <PreviewHeader eyebrow="Clubs & Honors" title="Leadership" />
    <div className="mt-4 space-y-2.5">
      {leadership.map((item) => (
        <div
          key={item.role}
          className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
        >
          <p className="text-xs font-semibold text-white">
            {item.role} — {item.organization}
          </p>
          <p className="mt-0.5 text-[10px] text-cyan-300">{item.period}</p>
        </div>
      ))}
    </div>
  </PreviewFrame>
);

const CertificationsPreview = () => (
  <PreviewFrame>
    <PreviewHeader
      eyebrow={`${certifications.length} Credentials`}
      title="Certifications"
    />
    <div className="mt-4 space-y-2">
      {certifications.slice(0, 4).map((cert) => (
        <div
          key={cert.id}
          className="flex items-center justify-between rounded border border-white/10 bg-white/[0.03] px-3 py-1.5"
        >
          <span className="text-xs font-medium text-white">{cert.title}</span>
          <span className="text-[10px] text-cyan-300">{cert.issuer}</span>
        </div>
      ))}
    </div>
  </PreviewFrame>
);

const ContactPreview = () => (
  <PreviewFrame>
    <PreviewHeader eyebrow="Get in touch" title="Contact" />
    <div className="mt-4 space-y-2.5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <p className="text-xs text-slate-300">
        <span className="text-cyan-300 font-semibold">Email:</span>{" "}
        {profile.email}
      </p>
      <p className="text-xs text-slate-300">
        <span className="text-cyan-300 font-semibold">Location:</span>{" "}
        {profile.location}
      </p>
      <p className="text-xs text-emerald-300">
        Open to Mechanical Engineering & CAD/Design Internships
      </p>
    </div>
  </PreviewFrame>
);

const PREVIEWS = [
  AboutPreview,
  SkillsPreview,
  ProjectsPreview,
  ExperiencePreview,
  EducationPreview,
  LeadershipPreview,
  CertificationsPreview,
  ContactPreview,
];

const SectionPreview = ({ sectionIndex }) => {
  const Preview = PREVIEWS[sectionIndex] || AboutPreview;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Preview key={sectionIndex} />
    </AnimatePresence>
  );
};

export default SectionPreview;
