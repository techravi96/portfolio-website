import { useRef, useState, useEffect } from "react";
import type { FormEvent } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";

// Get your free key at https://web3forms.com and paste it below
const WEB3FORMS_ACCESS_KEY: string = "a25ce8f6-2be1-4478-a68c-783c647627ca";

const contactItems = [
  {
    label: "EMAIL",
    value: "ravikumar791042@gmail.com",
    href: "mailto:ravikumar791042@gmail.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
  {
    label: "PHONE",
    value: "+91 705335 3475",
    href: "tel:+917053353475",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" />
      </svg>
    ),
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/ravi-kumar-481b13165",
    href: "https://linkedin.com/in/ravi-kumar-481b13165",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

const statusItems = [
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    text: "Noida / Delhi NCR, India (Remote & Hybrid)",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </svg>
    ),
    text: "Full-Time · Freelance · Website Quotations",
  },
  // {
  //   icon: (
  //     <svg
  //       width="16"
  //       height="16"
  //       viewBox="0 0 24 24"
  //       fill="none"
  //       stroke="currentColor"
  //       strokeWidth="1.5"
  //       strokeLinecap="round"
  //       strokeLinejoin="round"
  //     >
  //       <circle cx="12" cy="12" r="10" />
  //       <path d="M12 6v6l4 2" />
  //     </svg>
  //   ),
  //   text: "Response within 24 hours",
  // },
];

const serviceOptions = [
  "Business / Portfolio Website",
  "React / Next.js Web App",
  "Figma / PSD to HTML / React",
  "WordPress Website",
  "UI Redesign / SEO & Speed Fix",
  "Full-Time / Contract Role",
];

const budgetOptions = [
  "Let's Discuss",
  "Under ₹15,000 ($200)",
  "₹15,000 – ₹40,000 ($200–$500)",
  "₹40,000 – ₹1,00,000 ($500–$1,200)",
  "₹1,00,000+ ($1,200+)",
  "Full-Time / Contract Salary",
];

const timelineOptions = [
  "Flexible",
  "Urgent (1–2 Weeks)",
  "Within 1 Month",
  "Long-Term / Ongoing",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  website: string; // Honeypot anti-spam field
}

const initialFormState: FormState = {
  name: "",
  email: "",
  phone: "",
  service: serviceOptions[0],
  budget: budgetOptions[0],
  timeline: timelineOptions[0],
  message: "",
  website: "",
};

const inputBaseClass =
  "w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/25 font-body focus:outline-none focus:border-[#00D4FF] transition-colors duration-200";

const labelClass =
  "block text-white/45 text-[10px] tracking-[0.2em] font-mono mb-2 uppercase";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [form, setForm] = useState<FormState>(initialFormState);
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silently ignore bot submissions that fill the hidden honeypot field
    if (form.website.trim() !== "") {
      setSubmittedSummary(form);
      setStatus("success");
      return;
    }

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email, and project details.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (
      !WEB3FORMS_ACCESS_KEY.trim() ||
      WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY"
    ) {
      setStatus("error");
      setErrorMsg(
        "Form key not added yet. Please paste your Web3Forms access key in Contact.tsx or reach out via Email / WhatsApp."
      );
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Portfolio Quote Inquiry: ${form.service} (${trimmedName})`,
        from_name: "Ravi Kumar Portfolio",
        replyto: trimmedEmail,
        name: trimmedName,
        email: trimmedEmail,
        phone: form.phone.trim() || "Not provided",
        service: form.service,
        budget: form.budget,
        timeline: form.timeline,
        message: trimmedMessage,
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || `Request failed with status ${response.status}`);
      }

      setSubmittedSummary(form);
      setForm(initialFormState);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg(
        "Unable to send right now. Please try again or contact me directly on WhatsApp or Email."
      );
    }
  };

  const buildWhatsAppHref = (data: FormState) => {
    const text = [
      `Hi Ravi, I submitted a quote inquiry on your portfolio:`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      `Service: ${data.service}`,
      `Budget: ${data.budget}`,
      `Timeline: ${data.timeline}`,
      `Details: ${data.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/917053353475?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="contact"
        className="relative w-full bg-[#141212] border-t border-white/5 py-16 md:py-24 overflow-hidden"
      >
        {/* Glow */}
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-[1300px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">
            {/* ── LEFT ── */}
            <div className="flex flex-col gap-8">
              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p className="text-[#00D4FF] text-xs tracking-[0.3em] mb-3 font-mono">
                  GET IN TOUCH
                </p>
                <h2 className="leading-none font-display tracking-tight">
                  <span
                    className="block text-white"
                    style={{ fontSize: "clamp(42px, 6vw, 90px)" }}
                  >
                    LET&apos;S WORK
                  </span>
                  <span
                    className="block text-white/10"
                    style={{ fontSize: "clamp(42px, 6vw, 90px)" }}
                  >
                    TOGETHER
                  </span>
                </h2>
              </motion.div>

              {/* Bio */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-white/50 text-base leading-relaxed font-body max-w-md"
              >
                Available for full-time roles, freelance projects, and custom
                website quotations in Noida / Delhi NCR or remote. Tell me about
                your idea and let&apos;s build something fast and impactful.
              </motion.p>

              {/* Contact cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-3"
              >
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "LINKEDIN" ? "_blank" : undefined}
                    rel={
                      item.label === "LINKEDIN"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-5 border border-white/10 bg-[#111111] px-5 py-4 hover:border-[#00D4FF]/40 hover:bg-[#111111] transition-all duration-300"
                  >
                    {/* Icon box */}
                    <div className="w-10 h-10 flex items-center justify-center bg-[#00D4FF]/10 text-[#00D4FF] shrink-0 group-hover:bg-[#00D4FF] group-hover:text-black transition-all duration-300">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white/30 text-[10px] tracking-[0.2em] font-mono mb-1">
                        {item.label}
                      </p>
                      <p className="text-white text-sm font-body truncate group-hover:text-[#00D4FF] transition-colors duration-300">
                        {item.value}
                      </p>
                    </div>
                    {/* Arrow */}
                    <div className="ml-auto text-white/10 group-hover:text-[#00D4FF] transition-colors duration-300 shrink-0">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </div>
                  </a>
                ))}
              </motion.div>

              {/* Status details */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border border-white/10 bg-[#111111] p-5 flex flex-col gap-3"
              >
                {statusItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-[#00D4FF] shrink-0">{item.icon}</span>
                    <span className="text-white/55 text-sm font-body">
                      {item.text}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT — Quote & Contact Form ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-center mt-10"
            >
              <div className="border border-white/10 bg-[#111111] p-6 sm:p-8 flex flex-col gap-6 relative overflow-hidden">
                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-20 h-px bg-[#00D4FF]" />

                {/* Status badge */}
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/40 text-[10px] tracking-[0.25em] font-mono">
                    AVAILABLE FOR HIRE · FULL-TIME &amp; FREELANCE
                  </span>
                </div>

                {/* Form heading */}
                <div>
                  <h3
                    className="text-[#00D4FF] font-display leading-none mb-2"
                    style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
                  >
                    REQUEST A WEBSITE QUOTE
                  </h3>
                  <p className="text-white/45 text-sm font-body leading-relaxed">
                    Looking for a website quotation, React / Next.js UI
                    development, or hiring? Send your details below.
                  </p>
                </div>

                {status === "success" && submittedSummary ? (
                  <div className="border border-[#00D4FF]/30 bg-[#0a0a0a] p-6 flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 flex items-center justify-center bg-[#00D4FF]/15 text-[#00D4FF] shrink-0">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-display tracking-wider text-xl leading-none">
                          INQUIRY RECEIVED
                        </p>
                        <p className="text-[#00D4FF] text-[10px] font-mono tracking-[0.18em] mt-1">
                          THANK YOU, {submittedSummary.name.toUpperCase()}
                        </p>
                      </div>
                    </div>

                    <p className="text-white/55 text-sm font-body leading-relaxed">
                      Your request for{" "}
                      <span className="text-white font-medium">
                        {submittedSummary.service}
                      </span>{" "}
                      has been saved. I will review your requirements and get
                      back to you at{" "}
                      <span className="text-white font-medium">
                        {submittedSummary.email}
                      </span>{" "}
                      within 24 hours.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <a
                        href={buildWhatsAppHref(submittedSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-[#00D4FF] text-black font-bold text-[11px] tracking-[0.18em] px-5 py-3.5 font-mono hover:bg-white transition-all duration-200"
                      >
                        ALSO SEND ON WHATSAPP
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus("idle");
                          setSubmittedSummary(null);
                        }}
                        className="inline-flex items-center justify-center border border-white/20 text-white/70 hover:text-white hover:border-white text-[11px] tracking-[0.18em] px-5 py-3.5 font-mono transition-all duration-200"
                      >
                        SEND ANOTHER
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-4"
                  >
                    {/* Anti-spam honeypot field */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => handleChange("website", e.target.value)}
                      />
                    </div>

                    {/* Row 1: Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className={labelClass}>
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Ravi / Company Name"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className={labelClass}>
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                    </div>

                    {/* Row 2: Phone + Service */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-phone" className={labelClass}>
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          placeholder="+91 98XXXXXXXX"
                          value={form.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-service" className={labelClass}>
                          Service Needed *
                        </label>
                        <select
                          id="contact-service"
                          name="service"
                          value={form.service}
                          onChange={(e) =>
                            handleChange("service", e.target.value)
                          }
                          className={inputBaseClass}
                        >
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Budget + Timeline */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-budget" className={labelClass}>
                          Estimated Budget
                        </label>
                        <select
                          id="contact-budget"
                          name="budget"
                          value={form.budget}
                          onChange={(e) =>
                            handleChange("budget", e.target.value)
                          }
                          className={inputBaseClass}
                        >
                          {budgetOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-timeline" className={labelClass}>
                          Timeline
                        </label>
                        <select
                          id="contact-timeline"
                          name="timeline"
                          value={form.timeline}
                          onChange={(e) =>
                            handleChange("timeline", e.target.value)
                          }
                          className={inputBaseClass}
                        >
                          {timelineOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message" className={labelClass}>
                        Project Details / Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Share number of pages, design availability (Figma/PSD), reference sites, or role details..."
                        value={form.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        className={`${inputBaseClass} resize-y min-h-[104px]`}
                      />
                    </div>

                    {/* Error feedback */}
                    {status === "error" && errorMsg && (
                      <p
                        role="alert"
                        className="text-red-400 text-xs font-mono border border-red-500/30 bg-red-500/10 px-4 py-3"
                      >
                        {errorMsg}
                      </p>
                    )}

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center justify-between gap-4 bg-[#00D4FF] text-black font-bold text-[11px] tracking-[0.2em] px-6 py-4 font-mono hover:bg-white disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 group mt-1"
                    >
                      <span>
                        {status === "submitting"
                          ? "SENDING INQUIRY..."
                          : "REQUEST FREE QUOTE"}
                      </span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="group-hover:translate-x-1 transition-transform duration-200"
                      >
                        <path d="M5 12h14M14 5l7 7-7 7" />
                      </svg>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Floating buttons ── */}

      {/* WhatsApp */}
      <a
        href="https://wa.me/7053353475"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-50 w-12 h-12 flex items-center justify-center bg-[#25D366] text-white shadow-lg hover:scale-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all duration-300 rounded-full"
        aria-label="Chat on WhatsApp"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* Back to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 flex items-center justify-center bg-[#00D4FF] text-black shadow-lg hover:bg-white hover:scale-110 transition-all duration-300"
            aria-label="Back to top"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
