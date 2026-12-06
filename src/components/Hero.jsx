import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  exhaustManifold,
  pcbEnclosure,
  sheetMetalBracket,
  windTunnelSectional,
} from "../assets";
import { profile } from "../constants";
import useParallax from "../reactbits/hooks/useParallax";
import { styles } from "../styles";
import useMediaQuery from "../utils/useMediaQuery";

const HERO_CAD_SHOWCASE = [
  {
    label: "Simple Exhaust Manifold",
    subtitle: "4-into-1 CAD Model",
    image: exhaustManifold,
  },
  {
    label: "PCB Enclosure (DfAM)",
    subtitle: "3D-Printed CAD Model",
    image: pcbEnclosure,
  },
  {
    label: "Wind Tunnel Section",
    subtitle: "Fluid Systems Assembly",
    image: windTunnelSectional,
  },
];

const Hero = () => {
  const [activeCad, setActiveCad] = useState(0);
  const [cvAvailable, setCvAvailable] = useState(true);
  const [showDownloadEffect, setShowDownloadEffect] = useState(false);

  const isMobile = useMediaQuery("(max-width: 768px)");
  const { style: parallaxStyle } = useParallax({
    strength: 0.02,
    maxOffset: 10,
    enabled: !isMobile,
  });

  useEffect(() => {
    let mounted = true;
    fetch(profile.resumePath, { method: "HEAD" })
      .then((res) => {
        if (mounted) setCvAvailable(res.ok);
      })
      .catch(() => {
        if (mounted) setCvAvailable(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCad((prev) => (prev + 1) % HERO_CAD_SHOWCASE.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const handleResumeDownload = () => {
    setShowDownloadEffect(true);
    window.setTimeout(() => setShowDownloadEffect(false), 900);
  };

  const currentCad = HERO_CAD_SHOWCASE[activeCad];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* CAD Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[340px] w-[340px] rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div
        className={`relative z-10 max-w-7xl mx-auto w-full ${styles.paddingX} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center`}
      >
        {/* Left: Engineering Identity & CTAs */}
        <div className="lg:col-span-7 flex flex-row items-start gap-5" style={parallaxStyle}>
          <div className="hidden sm:flex flex-col justify-center items-center mt-2">
            <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]" />
            <div className="w-[2px] sm:h-72 h-40 bg-gradient-to-b from-cyan-400 via-emerald-400/60 to-transparent" />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-cyan-200 mb-4">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Pune, Maharashtra · SIT Pune
            </div>

            <h1 className="font-black text-white text-[42px] xs:text-[52px] sm:text-[64px] lg:text-[72px] leading-[1.05] tracking-tight">
              SATVIK GUPTA
            </h1>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-cyan-300">
              {profile.title}
            </p>

            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              &ldquo;{profile.tagline}&rdquo;
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 text-xs text-slate-300">
              {["AutoCAD", "Fusion 360", "Solid Edge", "ANSYS", "3D Printing / DfAM"].map(
                (tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-cyan-100"
                  >
                    {tool}
                  </span>
                )
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 relative">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all"
              >
                View My Projects
                <span aria-hidden="true">→</span>
              </a>

              {cvAvailable ? (
                <a
                  href={profile.resumePath}
                  download="Satvik-Gupta-Resume.pdf"
                  onClick={handleResumeDownload}
                  aria-label="Download Satvik Gupta Resume PDF"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white hover:border-cyan-300 hover:bg-cyan-400/10 transition-all"
                >
                  Download Resume
                  {showDownloadEffect && (
                    <span className="text-xs text-emerald-300 font-mono">
                      ✓
                    </span>
                  )}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white/40 cursor-not-allowed"
                >
                  Resume Unavailable
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: CAD Showcase Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-cyan-400/25 bg-[#0b1322]/90 p-4 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-300">
                  CAD Viewport
                </p>
                <p className="text-sm font-semibold text-white">
                  {currentCad.label}
                </p>
              </div>
              <span className="rounded bg-emerald-400/15 border border-emerald-400/30 px-2.5 py-1 text-[10px] font-mono text-emerald-300">
                {currentCad.subtitle}
              </span>
            </div>

            <div className="relative h-[260px] sm:h-[310px] w-full rounded-xl bg-[#070b14] border border-white/5 overflow-hidden flex items-center justify-center">
              <img
                src={currentCad.image}
                alt={currentCad.label}
                className="w-full h-full object-contain p-3 transition-all duration-500"
              />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {HERO_CAD_SHOWCASE.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveCad(idx)}
                  className={`rounded-lg border px-2.5 py-2 text-left transition-all ${
                    activeCad === idx
                      ? "border-cyan-400/60 bg-cyan-400/10 text-white"
                      : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-white"
                  }`}
                >
                  <p className="text-[10px] font-mono text-cyan-300">
                    0{idx + 1}
                  </p>
                  <p className="text-[11px] font-medium line-clamp-1">
                    {item.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden sm:flex absolute bottom-6 w-full justify-center items-center pointer-events-none">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="pointer-events-auto"
        >
          <div className="w-[30px] h-[52px] rounded-3xl border-2 border-cyan-400/40 flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 18, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="w-2.5 h-2.5 rounded-full bg-cyan-400"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
