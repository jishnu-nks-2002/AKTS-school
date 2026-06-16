"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface Slide {
  type: "image" | "video";
  src: string;
  tag: string;
  heading: string;
  subheading: string;
  paragraph: string;
  btnLabel: string;
  btnHref: string;
  accent: string; // accent color per slide
}

const slides: Slide[] = [
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80",
    tag: "Excellence in Education",
    heading: "Shaping Tomorrow's\nLeaders Today",
    subheading: "APJ Abdul Kalam International Residential Tribal School",
    paragraph:
      "We nurture young minds from tribal communities with world-class education, values, and opportunities — building a brighter, more equitable future for every child.",
    btnLabel: "Explore Admissions",
    btnHref: "#admissions",
    accent: "#4F46E5",
  },
  {
    type: "video",
    src: "/video/video-2.mp4",
    tag: "Academic Excellence",
    heading: "A Curriculum Built\nfor Brilliance",
    subheading: "Holistic Learning Environment",
    paragraph:
      "From science and mathematics to arts and culture, our balanced curriculum empowers students to discover their passions and achieve their highest potential.",
    btnLabel: "View Academics",
    btnHref: "#academics",
    accent: "#0EA5E9",
  },
  {
    type: "video",
    src: "/video/video-1.mp4",
    tag: "Campus Life",
    heading: "A Home Away\nFrom Home",
    subheading: "Residential Campus Experience",
    paragraph:
      "Our residential campus provides a safe, vibrant community where students grow academically, socially, and personally under dedicated mentorship and care.",
    btnLabel: "See Campus Life",
    btnHref: "#campus",
    accent: "#10B981",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&q=80",
    tag: "Community & Culture",
    heading: "Rooted in Heritage,\nReaching for Stars",
    subheading: "Celebrating Tribal Culture",
    paragraph:
      "We celebrate the rich heritage of our tribal communities while equipping students with skills to thrive in the modern world — honoring roots and building wings.",
    btnLabel: "Our Story",
    btnHref: "#about",
    accent: "#F59E0B",
  },
];

const AUTO_PLAY_DELAY = 5500;

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [contentVisible, setContentVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const goTo = useCallback(
    (index: number) => {
      if (animating || index === current) return;
      setContentVisible(false);
      setAnimating(true);
      setPrev(current);
      setProgress(0);

      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
        setPrev(null);
        setTimeout(() => setContentVisible(true), 80);
      }, 700);
    },
    [animating, current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(next, AUTO_PLAY_DELAY);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next]);

  // Progress bar
  useEffect(() => {
    setProgress(0);
    progressRef.current = setInterval(() => {
      setProgress((p) => Math.min(p + 100 / (AUTO_PLAY_DELAY / 50), 100));
    }, 50);
    return () => { if (progressRef.current) clearInterval(progressRef.current); };
  }, [current]);

  // Play video when active
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === current) { v.currentTime = 0; v.play().catch(() => {}); }
      else { v.pause(); v.currentTime = 0; }
    });
  }, [current]);

  const slide = slides[current];
  const prevSlide = prev !== null ? slides[prev] : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600&display=swap');

        .banner-root {
          position: relative;
          width: 100%;
          height: 90vh;
          min-height: 600px;
          overflow: hidden;
          background: #0a0a0f;
          font-family: 'Inter', sans-serif;
        }

        /* ── SLIDES ── */
        .slide-layer {
          position: absolute;
          inset: 0;
          z-index: 1;
        }

        .slide-layer img,
        .slide-layer video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .slide-layer.entering {
          animation: slideIn 0.7s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }

        .slide-layer.leaving {
          animation: slideOut 0.7s cubic-bezier(0.76, 0, 0.24, 1) forwards;
          z-index: 2;
        }

        @keyframes slideIn {
          from { clip-path: inset(0 100% 0 0); }
          to   { clip-path: inset(0 0% 0 0); }
        }

        @keyframes slideOut {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0; transform: scale(1.04); }
        }

        /* ── OVERLAY ── */
        .slide-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            105deg,
            rgba(0,0,0,0.72) 0%,
            rgba(0,0,0,0.38) 55%,
            rgba(0,0,0,0.12) 100%
          );
          z-index: 3;
        }

        /* ── CONTENT ── */
        .banner-content {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: flex;
          align-items: center;
          padding: 0 80px;
        }

        .content-inner {
          max-width: 680px;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.55s ease, transform 0.55s ease;
        }

        .content-inner.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .slide-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.75);
          margin-bottom: 20px;
        }

        .slide-tag::before {
          content: '';
          display: block;
          width: 28px;
          height: 2px;
          background: var(--accent, #4F46E5);
          border-radius: 2px;
        }

        .slide-heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.12;
          margin: 0 0 12px;
          white-space: pre-line;
          letter-spacing: -0.5px;
        }

        .slide-subheading {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--accent, #4F46E5);
          margin-bottom: 20px;
        }

        .slide-para {
          font-size: 16px;
          line-height: 1.75;
          color: rgba(255,255,255,0.75);
          max-width: 520px;
          margin-bottom: 36px;
        }

        .slide-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 32px;
          border-radius: 999px;
          background: var(--accent, #4F46E5);
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 24px rgba(0,0,0,0.3);
          transition: transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease;
          letter-spacing: 0.2px;
        }

        .slide-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 10px 32px rgba(0,0,0,0.4);
          filter: brightness(1.1);
        }

        .slide-btn svg {
          transition: transform 0.22s ease;
        }

        .slide-btn:hover svg {
          transform: translateX(4px);
        }

        /* ── RIGHT NAV LINES ── */
        .nav-lines {
          position: absolute;
          right: 48px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 5;
          display: flex;
          flex-direction: column;
          gap: 16px;
          align-items: flex-end;
        }

        .nav-line-item {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          group: true;
        }

        .nav-line-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: rgba(255,255,255,0);
          transition: color 0.3s ease, transform 0.3s ease;
          white-space: nowrap;
          transform: translateX(8px);
        }

        .nav-line-item:hover .nav-line-label,
        .nav-line-item.active .nav-line-label {
          color: rgba(255,255,255,0.85);
          transform: translateX(0);
        }

        .nav-line-track {
          position: relative;
          width: 36px;
          height: 3px;
          background: rgba(255,255,255,0.2);
          border-radius: 3px;
          overflow: hidden;
          transition: width 0.3s ease;
        }

        .nav-line-item.active .nav-line-track {
          width: 52px;
        }

        .nav-line-item:hover .nav-line-track {
          width: 44px;
        }

        .nav-line-fill {
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          border-radius: 3px;
          background: var(--accent, #4F46E5);
          transition: background 0.4s ease;
        }

        /* ── SLIDE COUNTER ── */
        .slide-counter {
          position: absolute;
          bottom: 48px;
          left: 80px;
          z-index: 5;
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .counter-current {
          font-family: 'Playfair Display', serif;
          font-size: 42px;
          font-weight: 900;
          color: #ffffff;
          line-height: 1;
        }

        .counter-sep {
          font-size: 14px;
          color: rgba(255,255,255,0.35);
          margin: 0 4px;
        }

        .counter-total {
          font-size: 16px;
          color: rgba(255,255,255,0.45);
          font-weight: 500;
        }

        /* ── BOTTOM PROGRESS ── */
        .bottom-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 5;
          height: 3px;
          background: rgba(255,255,255,0.1);
        }

        .bottom-bar-fill {
          height: 100%;
          background: var(--accent, #4F46E5);
          transition: width 0.05s linear, background 0.4s ease;
        }

        /* ── SCROLL HINT ── */
        .scroll-hint {
          position: absolute;
          bottom: 44px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }

        .scroll-hint span {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          font-weight: 600;
        }

        .scroll-mouse {
          width: 22px;
          height: 34px;
          border: 2px solid rgba(255,255,255,0.25);
          border-radius: 11px;
          display: flex;
          justify-content: center;
          padding-top: 5px;
        }

        .scroll-wheel {
          width: 3px;
          height: 7px;
          background: rgba(255,255,255,0.5);
          border-radius: 2px;
          animation: scrollWheel 1.6s ease-in-out infinite;
        }

        @keyframes scrollWheel {
          0%   { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(8px); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {
          .banner-content { padding: 0 24px; }
          .slide-heading { font-size: 2rem; }
          .nav-lines { right: 16px; gap: 12px; }
          .nav-line-label { display: none; }
          .slide-counter { left: 24px; bottom: 32px; }
          .counter-current { font-size: 30px; }
          .scroll-hint { display: none; }
        }
      `}</style>

      <section className="banner-root mt-18">

        {/* Previous slide (leaving) */}
        {prevSlide && (
          <div className="slide-layer leaving" key={`prev-${prev}`}>
            {prevSlide.type === "image" ? (
              <img src={prevSlide.src} alt="" />
            ) : (
              <video src={prevSlide.src} muted playsInline loop />
            )}
          </div>
        )}

        {/* Current slide (entering) */}
        <div className="slide-layer entering" key={`curr-${current}`}>
          {slide.type === "image" ? (
            <img src={slide.src} alt={slide.heading} />
          ) : (
            <video
              ref={(el) => { videoRefs.current[current] = el; }}
              src={slide.src}
              muted
              playsInline
              loop
            />
          )}
        </div>

        {/* Dark overlay */}
        <div className="slide-overlay" />

        {/* Content */}
        <div className="banner-content">
          <div
            className={`content-inner${contentVisible ? " visible" : ""}`}
            style={{ "--accent": slide.accent } as React.CSSProperties}
          >
            <div className="slide-tag">{slide.tag}</div>
            <h1 className="slide-heading">{slide.heading}</h1>
            <div className="slide-subheading">{slide.subheading}</div>
            <p className="slide-para">{slide.paragraph}</p>
            <a
              href={slide.btnHref}
              className="slide-btn"
              style={{ "--accent": slide.accent } as React.CSSProperties}
            >
              {slide.btnLabel}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right nav lines */}
        <div className="nav-lines">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`nav-line-item${i === current ? " active" : ""}`}
              onClick={() => goTo(i)}
              title={s.tag}
            >
              <span className="nav-line-label">{s.tag}</span>
              <div
                className="nav-line-track"
                style={{ "--accent": s.accent } as React.CSSProperties}
              >
                <div
                  className="nav-line-fill"
                  style={{
                    width: i === current ? `${progress}%` : i < current ? "100%" : "0%",
                    background: s.accent,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Slide counter */}
        <div className="slide-counter">
          <span className="counter-current">0{current + 1}</span>
          <span className="counter-sep">/</span>
          <span className="counter-total">0{slides.length}</span>
        </div>

        {/* Scroll hint */}
        <div className="scroll-hint">
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          <span>Scroll</span>
        </div>

        {/* Bottom progress bar */}
        {/* <div className="bottom-bar">
          <div
            className="bottom-bar-fill"
            style={{
              width: `${progress}%`,
              background: slide.accent,
            }}
          />
        </div> */}

      </section>
    </>
  );
}