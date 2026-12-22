import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import { profile } from "../constants";
import { SectionWrapper } from "../hoc";
import useMagnetic from "../reactbits/hooks/useMagnetic";
import useSoundCue from "../reactbits/hooks/useSoundCue";
import { styles } from "../styles";
import { slideIn } from "../utils/motion";
import Toast from "./ui/toast";

const formKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    type: "success",
  });
  const { play } = useSoundCue("notification");
  const { ref: submitButtonRef, style: magneticStyle } = useMagnetic({
    radius: 90,
    strength: 0.3,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message || !isValidEmail) {
      play("notification");
      const msg =
        !isValidEmail && email
          ? "Please enter a valid email address."
          : "Please fill in all fields before submitting.";
      setStatusMessage({ type: "error", text: msg });
      setToast({
        open: true,
        message: msg,
        type: "error",
      });
      return;
    }

    if (!formKey) {
      const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);
      window.location.href = "mailto:" + profile.email + "?subject=Portfolio%20inquiry&body=" + body;
      setStatusMessage({ type: "info", text: "Send the draft in your email app, or email " + profile.email + " directly." });
      return;
    }
    setLoading(true);
    setStatusMessage(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: formKey,
          name,
          email,
          message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setForm({ name: "", email: "", message: "" });
        play("success");
        setStatusMessage({
          type: "success",
          text: "Message sent successfully!",
        });
        setToast({
          open: true,
          message: "Message sent successfully!",
          type: "success",
        });
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch {
      play("error");
      setStatusMessage({
        type: "error",
        text: "Could not send. Try again or use the email link below.",
      });
      setToast({
        open: true,
        message: "Something went wrong. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {toast.open && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}

      <div>
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Get In Touch
        </p>
        <h2 className={styles.sectionHeadText}>Contact.</h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <motion.div
            variants={slideIn("left", "tween", 0.15, 0.7)}
            className="lg:col-span-7 bg-[#0b1322] border border-white/10 p-6 sm:p-8 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-400">
              Open to Mechanical Engineering, CAD/Design, and Analysis internship
              opportunities.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-5"
            >
              <label className="flex flex-col">
                <span className="font-medium text-cyan-200 mb-2 text-sm">
                  Full Name
                </span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="bg-[#070b14] border border-white/10 focus:border-cyan-400/60 py-3 px-4 placeholder:text-slate-500 text-white rounded-lg outline-none text-sm transition-colors"
                />
              </label>

              <label className="flex flex-col">
                <span className="font-medium text-cyan-200 mb-2 text-sm">
                  Email Address
                </span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="bg-[#070b14] border border-white/10 focus:border-cyan-400/60 py-3 px-4 placeholder:text-slate-500 text-white rounded-lg outline-none text-sm transition-colors"
                />
              </label>

              <label className="flex flex-col">
                <span className="font-medium text-cyan-200 mb-2 text-sm">
                  Message
                </span>
                <textarea
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share internship details, project discussion, or inquiry..."
                  className="bg-[#070b14] border border-white/10 focus:border-cyan-400/60 py-3 px-4 placeholder:text-slate-500 text-white rounded-lg outline-none text-sm resize-none transition-colors"
                />
              </label>

              <button
                ref={submitButtonRef}
                type="submit"
                disabled={loading}
                style={magneticStyle}
                className="w-fit rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 py-3 text-sm font-bold text-slate-950 shadow-lg hover:brightness-110 transition-all disabled:opacity-60"
              >
                {loading ? "Sending..." : formKey ? "Send Message" : "Open Email Draft"}
              </button>

              {statusMessage && (
                <p
                  role="status"
                  className={`text-sm font-medium ${
                    statusMessage.type !== "error"
                      ? "text-emerald-300"
                      : "text-rose-400"
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}
            </form>
          </motion.div>

          {/* Direct Contact Details */}
          <motion.div
            variants={slideIn("right", "tween", 0.15, 0.7)}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-2xl border border-cyan-400/20 bg-[#0b1322] p-6 space-y-5">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-300">
                  Direct Contact
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {profile.name}
                </h3>
                <p className="text-sm text-slate-400">{profile.title}</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-cyan-200 hover:text-cyan-100 break-all"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:text-white"
                    >
                      {copiedEmail ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Phone
                  </p>
                  <a
                    href={profile.phoneHref}
                    className="mt-1 inline-block text-sm font-medium text-cyan-200 hover:text-cyan-100"
                  >
                    {profile.phone}
                  </a>
                </div>

                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-cyan-200 hover:text-cyan-100 break-all"
                  >
                    linkedin.com/in/satvik-gupta-515aa3299 ↗
                  </a>
                </div>

                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-cyan-200 hover:text-cyan-100 break-all"
                  >
                    github.com/Beta555-code ↗
                  </a>
                </div>

                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <a
                  href={profile.resumePath}
                  download="Satvik-Gupta-Resume.pdf"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
                >
                  Download Resume (PDF)
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
