"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import ViewfinderBrackets from "./ViewfinderBrackets";

const countryLabels: Record<string, string> = {
  india:     "🇮🇳 India",
  uae:       "🇦🇪 UAE",
  usa:       "🇺🇸 USA",
  uk:        "🇬🇧 UK",
  europe:    "🇪🇺 Europe",
  australia: "🇦🇺 Australia",
};

const countryToDial: Record<string, string> = {
  india:     "+91",
  uae:       "+971",
  usa:       "+1",
  uk:        "+44",
  europe:    "+49",
  australia: "+61",
};

const dialCodes: { code: string; label: string; example: string }[] = [
  { code: "+91",  label: "🇮🇳 +91",  example: "98765 43210" },
  { code: "+971", label: "🇦🇪 +971", example: "50 123 4567" },
  { code: "+1",   label: "🇺🇸 +1",   example: "(555) 123-4567" },
  { code: "+44",  label: "🇬🇧 +44",  example: "7700 900123" },
  { code: "+61",  label: "🇦🇺 +61",  example: "412 345 678" },
  { code: "+65",  label: "🇸🇬 +65",  example: "8123 4567" },
  { code: "+49",  label: "🇩🇪 +49",  example: "1512 3456789" },
  { code: "+33",  label: "🇫🇷 +33",  example: "6 12 34 56 78" },
  { code: "+31",  label: "🇳🇱 +31",  example: "6 12345678" },
  { code: "+34",  label: "🇪🇸 +34",  example: "612 34 56 78" },
  { code: "+39",  label: "🇮🇹 +39",  example: "312 345 6789" },
  { code: "+46",  label: "🇸🇪 +46",  example: "70 123 45 67" },
  { code: "+47",  label: "🇳🇴 +47",  example: "412 34 567" },
  { code: "+45",  label: "🇩🇰 +45",  example: "20 12 34 56" },
  { code: "+358", label: "🇫🇮 +358", example: "40 123 4567" },
  { code: "+41",  label: "🇨🇭 +41",  example: "78 123 45 67" },
  { code: "+351", label: "🇵🇹 +351", example: "912 345 678" },
  { code: "+353", label: "🇮🇪 +353", example: "85 123 4567" },
  { code: "+7",   label: "🇷🇺 +7",   example: "912 345-67-89" },
  { code: "+81",  label: "🇯🇵 +81",  example: "90-1234-5678" },
  { code: "+82",  label: "🇰🇷 +82",  example: "10-1234-5678" },
  { code: "+86",  label: "🇨🇳 +86",  example: "139 1234 5678" },
  { code: "+852", label: "🇭🇰 +852", example: "5123 4567" },
  { code: "+66",  label: "🇹🇭 +66",  example: "81 234 5678" },
  { code: "+62",  label: "🇮🇩 +62",  example: "812 3456 7890" },
  { code: "+60",  label: "🇲🇾 +60",  example: "12-345 6789" },
  { code: "+63",  label: "🇵🇭 +63",  example: "917 123 4567" },
  { code: "+84",  label: "🇻🇳 +84",  example: "912 345 678" },
  { code: "+92",  label: "🇵🇰 +92",  example: "300 1234567" },
  { code: "+880", label: "🇧🇩 +880", example: "1712 345678" },
  { code: "+94",  label: "🇱🇰 +94",  example: "71 234 5678" },
  { code: "+977", label: "🇳🇵 +977", example: "984 1234567" },
  { code: "+20",  label: "🇪🇬 +20",  example: "100 123 4567" },
  { code: "+27",  label: "🇿🇦 +27",  example: "71 234 5678" },
  { code: "+234", label: "🇳🇬 +234", example: "801 234 5678" },
  { code: "+254", label: "🇰🇪 +254", example: "712 345678" },
  { code: "+966", label: "🇸🇦 +966", example: "50 123 4567" },
  { code: "+974", label: "🇶🇦 +974", example: "3312 3456" },
  { code: "+965", label: "🇰🇼 +965", example: "501 23456" },
  { code: "+973", label: "🇧🇭 +973", example: "3600 1234" },
  { code: "+968", label: "🇴🇲 +968", example: "9123 4567" },
  { code: "+972", label: "🇮🇱 +972", example: "50-234-5678" },
  { code: "+90",  label: "🇹🇷 +90",  example: "532 123 4567" },
  { code: "+55",  label: "🇧🇷 +55",  example: "11 91234-5678" },
  { code: "+52",  label: "🇲🇽 +52",  example: "55 1234 5678" },
  { code: "+54",  label: "🇦🇷 +54",  example: "11 2345-6789" },
  { code: "+64",  label: "🇳🇿 +64",  example: "21 123 4567" },
];

const dialCodeToExample: Record<string, string> = Object.fromEntries(
  dialCodes.map(({ code, example }) => [code, example])
);

type Status = "idle" | "sending" | "success" | "error";

const channels = [
  {
    label: "Email",
    value: "brijnandan9711@gmail.com",
    href: "mailto:brijnandan9711@gmail.com",
    color: "#ffffff",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
  {
    label: "Phone",
    value: "+91 7018289620",
    href: "tel:+917018289620",
    color: "#ffffff",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    ),
  },
  {
    label: "WhatsApp",
    value: "Chat now",
    href: "https://wa.me/917018289620?text=Hi%20Brij%2C%20I%27m%20interested%20in%20discussing%20a%20project",
    external: true,
    color: "#ffffff",
    svg: (
      <svg aria-hidden className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "brij-singla",
    href: "https://www.linkedin.com/in/brij-singla-9b567016a/",
    external: true,
    color: "#ffffff",
    svg: (
      <svg aria-hidden className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    value: "@brij_singla",
    href: "https://www.instagram.com/brij_singla/",
    external: true,
    color: "#ffffff",
    svg: (
      <svg aria-hidden className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "brijnandan97",
    href: "https://github.com/brijnandan97",
    external: true,
    color: "#ffffff",
    svg: (
      <svg aria-hidden className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Dubai, UAE",
    href: null,
    color: "#ffffff",
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
];

function ChannelCard({ ch, index, isInView }: { ch: typeof channels[number]; index: number; isInView: boolean }) {
  const body = (
    <div
      className="glass-card shine rounded-xl p-3 sm:p-3.5 h-full flex items-center gap-3 group relative overflow-hidden"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <ViewfinderBrackets />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
        style={{ background: "var(--text-heading)" }}
      />
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center relative z-10 shrink-0"
        style={{
          background: "var(--bg-secondary)",
          color: "var(--text-heading)",
          border: "1px solid var(--border-color)",
        }}
      >
        {"svg" in ch && ch.svg ? (
          <span className="scale-[0.72] inline-flex">{ch.svg}</span>
        ) : (
          <svg aria-hidden className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {ch.icon}
          </svg>
        )}
      </div>
      <div className="flex-1 min-w-0 relative z-10">
        <p className="text-[10px] uppercase tracking-wider font-mono" style={{ color: "var(--text-muted)" }}>
          {ch.label}
        </p>
        <p className="text-sm font-medium truncate" style={{ color: "var(--text-heading)" }}>
          {ch.value}
        </p>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
    >
      {ch.href ? (
        <a
          href={ch.href}
          target={ch.external ? "_blank" : undefined}
          rel={ch.external ? "noopener noreferrer" : undefined}
          className="block h-full"
        >
          {body}
        </a>
      ) : (
        body
      )}
    </motion.div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCountry, setSelectedCountry] = useState("india");
  const [dialCode, setDialCode] = useState("+91");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage(null);
    try {
      const trimmedPhone = formData.phone.trim();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          phone: trimmedPhone ? `${dialCode} ${trimmedPhone}` : "",
          country: countryLabels[selectedCountry] ?? selectedCountry,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Failed to send message.");
      }
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", projectType: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to send message.");
    }
  };

  return (
    <section id="contact" className="section-padding relative" ref={ref}>
      <div className="container-wide px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] gap-12 lg:gap-14 items-start">
          {/* LEFT — intro + channels (second on mobile, first on desktop) */}
          <div className="order-2 lg:order-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-8 sm:mb-10"
            >
              <div className="eyebrow mb-4">All the ways to reach me</div>
              <h2
                className="display-lg mb-4"
                style={{ color: "var(--text-heading)", fontSize: "clamp(28px, 5.5vw, 80px)" }}
              >
                Pick the channel that <span className="text-gradient">works for you</span>
              </h2>
              <p className="max-w-xl text-base sm:text-lg" style={{ color: "var(--text-secondary)" }}>
                Email is fastest. WhatsApp if it&apos;s urgent. LinkedIn if you want to connect first.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {channels.map((ch, i) => (
                <ChannelCard key={ch.label} ch={ch} index={i} isInView={isInView} />
              ))}
            </div>
          </div>

          {/* RIGHT — sticky at desktop only, static on mobile */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="order-1 lg:order-2 glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5 w-full lg:sticky lg:top-24"
          >
            <div className="mb-2">
              <div className="eyebrow mb-3">Send a brief</div>
              <h3
                className="font-display font-medium leading-tight"
                style={{
                  color: "var(--text-heading)",
                  fontSize: "clamp(22px, 2.6vw, 32px)",
                  letterSpacing: "-0.02em",
                }}
              >
                Reply within <span className="text-gradient">24 hours.</span>
              </h3>
            </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm mb-1.5 block" style={{ color: "var(--text-secondary)" }}>Your name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl focus:outline-none"
                style={{ background: "var(--bg-input)", border: "1px solid var(--border-input)", color: "var(--text-heading)" }}
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="text-sm mb-1.5 block" style={{ color: "var(--text-secondary)" }}>Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl focus:outline-none"
                style={{ background: "var(--bg-input)", border: "1px solid var(--border-input)", color: "var(--text-heading)" }}
                placeholder="jane@company.com"
              />
            </div>
          </div>

          <div>
            <label className="text-sm mb-1.5 block" style={{ color: "var(--text-secondary)" }}>
              Phone
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Country dial code"
                value={dialCode}
                onChange={(e) => setDialCode(e.target.value)}
                className="px-2 sm:px-3 py-3 rounded-xl focus:outline-none appearance-none shrink-0 w-[92px] sm:w-[110px] text-sm sm:text-base"
                style={{
                  background: "var(--bg-input)",
                  border: "1px solid var(--border-input)",
                  color: "var(--text-heading)",
                }}
              >
                {dialCodes.map(({ code, label }) => (
                  <option key={code} value={code}>
                    {label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel-national"
                pattern="[0-9\s\-()]{6,}"
                title="Enter at least 6 digits"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="flex-1 min-w-0 px-4 py-3 rounded-xl focus:outline-none"
                style={{
                  background: "var(--bg-input)",
                  border: "1px solid var(--border-input)",
                  color: "var(--text-heading)",
                }}
                placeholder={dialCodeToExample[dialCode] ?? "98765 43210"}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm mb-1.5 block" style={{ color: "var(--text-secondary)" }}>Project type</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl focus:outline-none appearance-none"
                style={{ background: "var(--bg-input)", border: "1px solid var(--border-input)", color: "var(--text-heading)" }}
              >
                <option value="">Select…</option>
                <option value="Web Application">Web application</option>
                <option value="E-Commerce">E-commerce</option>
                <option value="Landing Page">Landing page</option>
                <option value="Dashboard">Dashboard</option>
                <option value="API Development">API development</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-sm mb-1.5 block" style={{ color: "var(--text-secondary)" }}>Your country</label>
              <select
                value={selectedCountry}
                onChange={(e) => {
                  const next = e.target.value;
                  setSelectedCountry(next);
                  const dial = countryToDial[next];
                  if (dial) setDialCode(dial);
                }}
                className="w-full px-4 py-3 rounded-xl focus:outline-none appearance-none"
                style={{ background: "var(--bg-input)", border: "1px solid var(--border-input)", color: "var(--text-heading)" }}
              >
                {Object.entries(countryLabels).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm mb-1.5 block" style={{ color: "var(--text-secondary)" }}>Tell me about your project</label>
            <textarea
              rows={5}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl focus:outline-none resize-none"
              style={{ background: "var(--bg-input)", border: "1px solid var(--border-input)", color: "var(--text-heading)" }}
              placeholder="What are you building? What's the timeline? Any tech preferences?"
            />
          </div>

          <motion.button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary w-full !rounded-xl text-base disabled:opacity-70 disabled:cursor-not-allowed justify-center"
            whileHover={status !== "sending" ? { scale: 1.02 } : undefined}
            whileTap={status !== "sending" ? { scale: 0.98 } : undefined}
          >
            {status === "sending" ? "Sending…" : status === "success" ? "Message sent — I'll be in touch" : "Send message"}
          </motion.button>

          {status === "error" && errorMessage && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-center" style={{ color: "#ff6b8a" }}>
              {errorMessage}
            </motion.p>
          )}
          {status === "success" && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-center" style={{ color: "#4ade80" }}>
              Thanks — your message is on its way.
            </motion.p>
          )}
          <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
            I typically respond within 24 hours. Your email is only used to reply to you.
          </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
