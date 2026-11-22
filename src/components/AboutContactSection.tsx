"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Copy, Check, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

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
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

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
        setErrorMsg("Could not send right now. Please email me directly.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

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
    <section id="about" className="relative py-20 sm:py-28 border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Bio & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8c8a84] mb-3">
                About &amp; Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#f2f0eb]">
                Let&apos;s work on your next{" "}
                <span className="font-serif italic font-normal">release.</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#8c8a84] leading-relaxed">
              {profile.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Direct Contact Rows */}
            <div className="border-t border-white/[0.08] divide-y divide-white/[0.08]">
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8c8a84]">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-[#f2f0eb] hover:text-[#d9a85b] transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] px-2.5 py-1.5 font-mono text-[11px] text-[#f2f0eb]/85 hover:border-white/25 active:scale-95 transition-[border-color,transform] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#d9a85b]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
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
                  className="group py-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8c8a84]">
                      Call
                    </p>
                    <span className="text-sm text-[#f2f0eb] group-hover:text-[#d9a85b] transition-colors">
                      Book a 15-minute intro call
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8c8a84] group-hover:text-[#d9a85b] transition-colors" />
                </a>
              )}

              {/* Social Links List */}
              <div className="pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8c8a84] mb-3">
                  Elsewhere
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#f2f0eb]/80 hover:text-[#d9a85b] transition-colors"
                    >
                      {social.label}
                      <ArrowUpRight className="w-3 h-3 text-[#8c8a84]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Inquiry Form */}
          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 rounded-xl border border-white/[0.09] bg-[#0e0e11] p-6 sm:p-8"
          >
            <div className="mb-6">
              <h3 className="text-lg font-medium text-[#f2f0eb]">
                Project or Hiring Inquiry
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#8c8a84]">
                Share your format, volume, and timeline. I reply within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-lg border border-white/[0.1] bg-[#101013] p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-medium text-[#f2f0eb]">
                  <CheckCircle2 className="w-4 h-4 text-[#d9a85b]" />
                  <span>Message ready</span>
                </div>
                <p className="text-xs sm:text-sm text-[#8c8a84]">
                  {profile.web3FormsAccessKey
                    ? "Your inquiry has been sent. I'll get back to you shortly."
                    : "Your email client opened with your inquiry pre-filled."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="pt-1 text-xs text-[#d9a85b] hover:underline cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs text-[#8c8a84] mb-1.5"
                    >
                      Name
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
                      className="w-full rounded-lg border border-white/[0.1] bg-[#08080a] px-3.5 py-2.5 text-sm text-[#f2f0eb] placeholder:text-white/25 focus:border-[#d9a85b]/70 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs text-[#8c8a84] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="alex@studio.com"
                      className="w-full rounded-lg border border-white/[0.1] bg-[#08080a] px-3.5 py-2.5 text-sm text-[#f2f0eb] placeholder:text-white/25 focus:border-[#d9a85b]/70 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs text-[#8c8a84] mb-1.5"
                  >
                    Scope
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
                    className="w-full rounded-lg border border-white/[0.1] bg-[#08080a] px-3.5 py-2.5 text-sm text-[#f2f0eb] focus:border-[#d9a85b]/70 focus:outline-none transition-colors"
                  >
                    <option value="Long-Form YouTube / Documentary">
                      Long-Form YouTube / Documentary (16:9)
                    </option>
                    <option value="Short-Form Series (Reels / TikTok / Shorts)">
                      Short-Form Series (Reels / TikTok / Shorts — 9:16)
                    </option>
                    <option value="Commercial / Brand Film">
                      Commercial / Brand Film
                    </option>
                    <option value="Color Grading & Sound Finishing">
                      Color Grading &amp; Sound Finishing
                    </option>
                    <option value="Full-Time Video Editor Role">
                      Full-Time Video Editor Role
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs text-[#8c8a84] mb-1.5"
                  >
                    Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me about the footage, references, and target delivery date..."
                    className="w-full rounded-lg border border-white/[0.1] bg-[#08080a] px-3.5 py-2.5 text-sm text-[#f2f0eb] placeholder:text-white/25 focus:border-[#d9a85b]/70 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#f2f0eb] text-[#08080a] px-6 py-2.5 text-xs font-medium hover:bg-white active:scale-[0.97] disabled:opacity-60 transition-[background-color,transform] duration-150 ease-out cursor-pointer"
                  >
                    {submitting ? "Sending..." : "Send inquiry"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
