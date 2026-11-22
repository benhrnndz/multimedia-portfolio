"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Calendar,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function AboutContactSection() {
  const { profile, socials } = PORTFOLIO;
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Long-Form YouTube / Documentary",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    // If a Web3Forms access key is configured, submit directly via API
    if (profile.web3FormsAccessKey) {
      setSubmitting(true);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: profile.web3FormsAccessKey,
            subject: `Portfolio Inquiry: ${formData.projectType} — ${formData.name}`,
            ...formData,
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          projectType: "Long-Form YouTube / Documentary",
          message: "",
        });
      } catch {
        setErrorMsg("Something went wrong sending your message. Please email me directly.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Fallback when no Web3Forms key is set: open prefilled mailto link
    const subject = encodeURIComponent(
      `Project Inquiry (${formData.projectType}) — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: About & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#e2b46d] mb-3">
                About & Contact
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#f5f3ee]">
                Let&apos;s cut your next{" "}
                <span className="font-serif italic font-normal text-[#e2b46d]">
                  standout
                </span>{" "}
                video.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#989690] leading-relaxed">
              {profile.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Direct Contact Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0e0e12] px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#e2b46d] shrink-0" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-[#f5f3ee] hover:text-[#e2b46d] transition-colors truncate"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-[#f5f3ee]/85 hover:border-[#e2b46d]/50 transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {profile.bookingUrl && (
                <a
                  href={profile.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#e2b46d]/35 bg-[#e2b46d]/10 px-4 py-3.5 text-sm font-medium text-[#e2b46d] hover:bg-[#e2b46d]/15 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Calendar className="w-4 h-4" />
                    Book a 15-minute discovery call
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#989690] mb-3">
                Connect
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 hover:border-white/20 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#f5f3ee]">
                        {social.label}
                      </p>
                      <p className="font-mono text-[10px] text-[#989690] truncate">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#989690] group-hover:text-[#e2b46d] shrink-0 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#0e0e12] p-7 sm:p-10"
          >
            <div className="mb-7">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#f5f3ee]">
                Start a Project or Hiring Conversation
              </h3>
              <p className="mt-1.5 text-sm text-[#989690]">
                Tell me about your footage, format (short-form or long-form), and timeline.
                I typically respond within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-base font-medium text-[#f5f3ee]">
                  Thanks for reaching out!
                </p>
                <p className="text-sm text-[#989690]">
                  {profile.web3FormsAccessKey
                    ? "Your inquiry has been delivered. I'll get back to you shortly."
                    : "Your email client was opened with your project details ready to send."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#e2b46d] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#989690] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Alex Chen"
                      className="w-full rounded-xl border border-white/10 bg-[#070709] px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-white/25 focus:border-[#e2b46d] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#989690] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#070709] px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-white/25 focus:border-[#e2b46d] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#989690] mb-2"
                  >
                    What are we creating?
                  </label>
                  <select
                    id="contact-type"
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        projectType: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#070709] px-4 py-3 text-sm text-[#f5f3ee] focus:border-[#e2b46d] focus:outline-none transition-colors"
                  >
                    <option value="Long-Form YouTube / Documentary">
                      Long-Form YouTube / Documentary (16:9)
                    </option>
                    <option value="Short-Form Retainer (Reels / TikTok / Shorts)">
                      Short-Form Retainer (Reels / TikTok / Shorts — 9:16)
                    </option>
                    <option value="Commercial / Brand Film">
                      Commercial / Product Launch Film
                    </option>
                    <option value="Color Grading & Sound Finishing">
                      Color Grading & Sound Finishing
                    </option>
                    <option value="Full-Time / In-House Video Editor Role">
                      Full-Time / In-House Video Editor Role
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#989690] mb-2"
                  >
                    Project Details & Links
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share your goals, video volume, reference links, and target deadline..."
                    className="w-full rounded-xl border border-white/10 bg-[#070709] px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-white/25 focus:border-[#e2b46d] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-400">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#e2b46d] text-[#070709] px-7 py-3.5 text-sm font-semibold hover:bg-[#f0c888] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
