"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function LogoMark({
  className = "h-9 w-9",
  title,
  decorative = true,
}: {
  className?: string;
  title?: string;
  decorative?: boolean;
}) {
  const rawId = useId();
  const gradientId = `remed-mark-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? "true" : undefined}
      aria-label={decorative ? undefined : title || "REMED logo"}
      focusable="false"
    >
      {title && !decorative ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#004A69" />
          <stop offset="52%" stopColor="#00668B" />
          <stop offset="100%" stopColor="#0883A6" />
        </linearGradient>
      </defs>
      <rect
        x="32"
        y="32"
        width="448"
        height="448"
        rx="124"
        fill={`url(#${gradientId})`}
      />
      <rect
        x="32"
        y="32"
        width="448"
        height="448"
        rx="124"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
        strokeWidth="3"
      />
      <g fill="#FFFFFF">
        <rect x="216" y="112" width="80" height="288" rx="40" />
        <rect x="112" y="216" width="288" height="80" rx="40" />
      </g>
      <circle cx="256" cy="256" r="22" fill="#00668B" fillOpacity="0.88" />
      <circle
        cx="356"
        cy="156"
        r="35"
        fill="none"
        stroke="#6EE7B7"
        strokeOpacity="0.32"
        strokeWidth="3"
      />
      <circle cx="356" cy="156" r="28" fill="#6EE7B7" />
    </svg>
  );
}

export function Logo({
  className = "",
  markClassName = "h-9 w-9",
  showTagline = false,
  onDark = false,
}: {
  className?: string;
  markClassName?: string;
  showTagline?: boolean;
  onDark?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.05rem] font-extrabold tracking-[0.12em] ${
            onDark ? "text-white" : "text-ink"
          }`}
        >
          REMED
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[0.52rem] font-semibold tracking-[0.16em] ${
              onDark ? "text-white/65" : "text-ink-muted"
            }`}
          >
            MEDICATION INTELLIGENCE
          </span>
        ) : null}
      </span>
    </span>
  );
}

export function PulseDot({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex h-2 w-2 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-50" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
    </span>
  );
}

const toneClass = {
  success: "pill-success",
  warning: "pill-warning",
  danger: "pill-danger",
  info: "pill-info",
  neutral: "pill-neutral",
  teal: "pill-teal",
} as const;

export function StatusPill({
  tone = "neutral",
  pulse = false,
  icon = null,
  onDark = false,
  className = "",
  children,
}: {
  tone?: keyof typeof toneClass;
  pulse?: boolean;
  icon?: ReactNode;
  onDark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (onDark) {
    return (
      <span className={`glass-badge ${className}`}>
        {pulse ? <PulseDot className="text-mint" /> : null}
        {icon ? <span className="shrink-0">{icon}</span> : null}
        {children}
      </span>
    );
  }

  return (
    <span className={`pill ${toneClass[tone]} ${className}`}>
      {pulse ? <PulseDot /> : null}
      {icon ? <span className="shrink-0">{icon}</span> : null}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className = "",
  titleClassName = "",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow ? (
        <p className={`eyebrow mb-3 ${centered ? "justify-center" : ""}`}>
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-balance text-[clamp(1.9rem,3.2vw+0.8rem,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink ${titleClassName}`}
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
