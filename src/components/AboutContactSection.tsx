"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Copy, Check, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export interface InquiryPrefill {
  scope: string;
  message?: string;
  nonce: number;
}

interface AboutContactSectionProps {
  prefill?: InquiryPrefill;
}

export function AboutContactSection({ prefill }: AboutContactSectionProps) {
  const { profile, socials } = PORTFOLIO;
  const messenger = socials.find((s) => s.label.toLowerCase() === "messenger");
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [copied, setCopied] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Long-Form YouTube / Real Estate / VSL (16:9)",
    message: "",
    botcheck: false,
  });

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(false);
    setFormData((prev) => ({
      ...prev,
      projectType: prefill.scope,
      message: prefill.message !== undefined ? prefill.message : prev.message,
    }));

    setHighlighted(true);
    const highlightTimer = window.setTimeout(() => setHighlighted(false), 1100);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);

    return () => {
      window.clearTimeout(highlightTimer);
      window.clearTimeout(focusTimer);
    };
  }, [prefill]);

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
      if (formData.botcheck) return;
      setSubmitting(true);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: profile.web3FormsAccessKey,
            subject: `Portfolio Inquiry: ${formData.projectType} — ${formData.name}`,
            name: formData.name,
            email: formData.email,
            scope: formData.projectType,
            message: formData.message,
            botcheck: formData.botcheck,
          }),
        });
        const data = (await res.json().catch(() => null)) as
          | { success?: boolean; message?: string }
          | null;
        if (!res.ok || !data?.success) {
          throw new Error(data?.message || "Submission failed");
        }
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          projectType: "Long-Form YouTube / Real Estate / VSL (16:9)",
          message: "",
          botcheck: false,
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
      `Name: ${formData.name}\nEmail: ${formData.email}\nScope: ${formData.projectType}\n\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-28 border-t border-line">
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
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
                About &amp; Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-fg">
                Let&apos;s work on your next{" "}
                <span className="font-serif italic font-normal">project.</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm text-muted leading-relaxed">
              {profile.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Direct Contact Rows */}
            <div className="border-t border-line divide-y divide-line">
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block text-sm text-fg hover:text-accent transition-colors truncate"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 font-mono text-[11px] text-fg-secondary hover:border-line-strong active:scale-95 transition-[border-color,transform] cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-accent" />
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

              {messenger && (
                <a
                  href={messenger.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group py-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Direct Chat
                    </p>
                    <span className="text-sm text-fg group-hover:text-accent transition-colors">
                      Message me on Messenger
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                </a>
              )}

              {profile.bookingUrl && (
                <a
                  href={profile.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group py-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Call
                    </p>
                    <span className="text-sm text-fg group-hover:text-accent transition-colors">
                      Book a 15-minute intro call
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                </a>
              )}

              {/* Social Links List */}
              <div className="pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-3">
                  Elsewhere
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-fg-secondary hover:text-accent transition-colors"
                    >
                      {social.label}
                      <ArrowUpRight className="w-3 h-3 text-muted" />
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
            className={`lg:col-span-7 scroll-mt-24 rounded-xl border bg-surface p-6 sm:p-8 transition-[border-color,box-shadow] duration-500 ${
              highlighted
                ? "border-accent shadow-[0_0_0_1px_var(--accent)]"
                : "border-line"
            }`}
          >
            <div className="mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-medium text-fg">
                  Project or Hiring Inquiry
                </h3>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Replies within 24h
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted">
                Share your format, volume, and timeline—or reach out for freelance &amp; part-time roles.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="rounded-lg border border-line bg-elevated p-6 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-fg">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span>
                    {profile.web3FormsAccessKey ? "Inquiry sent" : "Message ready"}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted">
                  {profile.web3FormsAccessKey
                    ? "Your inquiry has been delivered to Ben. Expect a reply within 24 hours."
                    : "Your email client opened with your inquiry pre-filled."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="pt-1 text-xs text-accent hover:underline cursor-pointer"
                >
                  Send another note
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, botcheck: e.target.checked }))
                  }
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs text-muted mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Steve Rogers"
                      className="w-full rounded-lg border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs text-muted mb-1.5"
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
                      placeholder="steverogers@gmail.com"
                      className="w-full rounded-lg border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs text-muted mb-1.5"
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
                    className="w-full rounded-lg border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg focus:border-accent focus:outline-none transition-colors"
                  >
                    <option value="Long-Form YouTube / Real Estate / VSL (16:9)">
                      Long-Form YouTube / Real Estate / VSL (16:9)
                    </option>
                    <option value="Short-Form Series (Shorts / Reels / TikTok — 9:16)">
                      Short-Form Series (Shorts / Reels / TikTok — 9:16)
                    </option>
                    <option value="Short Film / Narrative / Production">
                      Short Film / Narrative / Production
                    </option>
                    <option value="Part-Time Video Editor Role">
                      Part-Time Video Editor Role
                    </option>
                    <option value="Freelance / Per-Project Editing">
                      Freelance / Per-Project Editing
                    </option>
                    <option value="Just Chatting / General Inquiry">
                      Just Chatting / General Inquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs text-muted mb-1.5"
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
                    className="w-full rounded-lg border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors resize-none"
                  />
                </div>

                {errorMsg && <p className="text-xs text-red-500">{errorMsg}</p>}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] px-6 py-2.5 text-xs font-medium hover:bg-[var(--btn-hover)] active:scale-[0.97] disabled:opacity-60 transition-[background-color,color,transform] duration-150 ease-out cursor-pointer"
                  >
                    {submitting ? "Sending..." : "Send inquiry"}
                  </button>

                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Freelance · Part-Time · Remote
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
