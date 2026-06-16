"use client";

import { useState } from "react";

const BUBBLE_COLORS = [
  "#4F46E5",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

const highlights = [
  {
    id: "vision",
    title: "Our Vision",
    image: "/images/hi-1.jpg",
    description:
      "Our vision is to impart and instill the academic knowledge along with the values of self-sufficiency, humanity, social responsibility and sustainability among the tribal children.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M2 12C2 12 5 5 12 5s10 7 10 7-3 7-10 7S2 12 2 12z" />
      </svg>
    ),
    accent: "#4F46E5",
    accentLight: "#EEF2FF",
  },
  {
    id: "mission",
    title: "Our Mission",
    image: "/images/hi-2.jpg",
    description:
      "The mission is to enable the tribal children to have an insightful and confident future overcoming the various inhibitions they confront while interacting with the mainstream society.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    accent: "#0EA5E9",
    accentLight: "#E0F2FE",
  },
  {
    id: "speciality",
    title: "Speciality",
    image: "/images/hi-3.jpg",
    description:
      "Energy efficiency is observed through installing solar light and water heaters system throughout the campus. Students are facilitated for ample playground with fun and entertainment options.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    accent: "#10B981",
    accentLight: "#D1FAE5",
  },
];

function HighlightCard({ item }: { item: typeof highlights[0] }) {
  const [hovered, setHovered] = useState(false);
  const [btnColor, setBtnColor] = useState(item.accent);
  const [btnHovered, setBtnHovered] = useState(false);

  const handleBtnEnter = () => {
    const color = BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
    setBtnColor(color);
    setBtnHovered(true);
  };

  return (
    <>
      <style>{`
        .hl-card-${item.id} {
          background: #ffffff;
          border-radius: 20px;
          border: 1px solid #f3f4f6;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.35s cubic-bezier(0.34, 1.3, 0.64, 1),
                      box-shadow 0.35s ease,
                      border-color 0.3s ease;
          cursor: default;
          position: relative;
        }

        .hl-card-${item.id}:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.07);
          border-color: ${item.accent}33;
        }

        .hl-card-img-wrap-${item.id} {
          position: relative;
          overflow: hidden;
          aspect-ratio: 16/10;
        }

        .hl-card-img-wrap-${item.id} img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .hl-card-${item.id}:hover .hl-card-img-wrap-${item.id} img {
          transform: scale(1.07);
        }

        .hl-img-overlay-${item.id} {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 40%, ${item.accent}22 100%);
          transition: opacity 0.3s ease;
          opacity: 0;
        }

        .hl-card-${item.id}:hover .hl-img-overlay-${item.id} {
          opacity: 1;
        }

        .hl-icon-pill-${item.id} {
          position: absolute;
          top: 14px;
          left: 14px;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px 6px 8px;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(8px);
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          color: ${item.accent};
          letter-spacing: 0.3px;
          transition: background 0.3s ease, color 0.3s ease;
          z-index: 2;
        }

        .hl-card-${item.id}:hover .hl-icon-pill-${item.id} {
          background: ${item.accent};
          color: #ffffff;
        }

        .hl-body-${item.id} {
          padding: 26px 28px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 0;
        }

        .hl-title-row-${item.id} {
          display: flex;
          align-items: center;
          gap: 0;
          margin-bottom: 6px;
        }

        .hl-title-${item.id} {
          font-family: 'Poppins', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.2px;
          line-height: 1.2;
          margin: 0;
        }

        .hl-underline-${item.id} {
          width: 32px;
          height: 3px;
          background: ${item.accent};
          border-radius: 2px;
          margin-bottom: 18px;
          transition: width 0.35s cubic-bezier(0.34, 1.3, 0.64, 1);
        }

        .hl-card-${item.id}:hover .hl-underline-${item.id} {
          width: 64px;
        }

        .hl-desc-${item.id} {
          font-size: 14.5px;
          line-height: 1.78;
          color: #6b7280;
          margin: 0 0 28px;
          flex: 1;
        }

        /* bubble button */
        .hl-btn-${item.id} {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 26px;
          border-radius: 999px;
          font-size: 13.5px;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
          color: #374151;
          text-decoration: none;
          cursor: pointer;
          background: transparent;
          border: 1.5px solid #e5e7eb;
          transition: color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
          position: relative;
          overflow: hidden;
          width: 100%;
        }

        .hl-btn-${item.id}::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: var(--btn-bubble-${item.id});
          transform: scale(0);
          transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease;
          opacity: 0;
          z-index: 0;
        }

        .hl-btn-${item.id}.btn-active::before {
          transform: scale(1);
          opacity: 1;
        }

        .hl-btn-${item.id}.btn-active {
          color: #ffffff;
          border-color: transparent;
          transform: translateY(-2px);
        }

        .hl-btn-${item.id} span,
        .hl-btn-${item.id} svg {
          position: relative;
          z-index: 1;
        }

        .hl-btn-${item.id} svg {
          transition: transform 0.25s ease;
        }

        .hl-btn-${item.id}.btn-active svg {
          transform: translateX(4px);
        }
      `}</style>

      <div
        className={`hl-card-${item.id}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image */}
        <div className={`hl-card-img-wrap-${item.id}`}>
          <img src={item.image} alt={item.title} />
          <div className={`hl-img-overlay-${item.id}`} />
          <div className={`hl-icon-pill-${item.id}`}>
            {item.icon}
            <span>{item.title}</span>
          </div>
        </div>

        {/* Body */}
        <div className={`hl-body-${item.id}`}>
          <h3 className={`hl-title-${item.id}`}>{item.title}</h3>
          <div className={`hl-underline-${item.id}`} />
          <p className={`hl-desc-${item.id}`}>{item.description}</p>

          
           <a href="#"
            className={`hl-btn-${item.id}${btnHovered ? " btn-active" : ""}`}
            style={{ ["--btn-bubble-" + item.id]: btnColor } as React.CSSProperties}
            onMouseEnter={handleBtnEnter}
            onMouseLeave={() => setBtnHovered(false)}
          >
            <span>View More</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}

export default function HighlightsSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap');

        .hl-section {
          width: 100%;
          background: #f9fafb;
          padding: 100px 0 110px;
          font-family: 'Inter', sans-serif;
          box-sizing: border-box;
          position: relative;
          overflow: hidden;
        }

        /* subtle background texture */
        .hl-section::before {
          content: '';
          position: absolute;
          top: -80px;
          right: -80px;
          width: 320px;
          height: 320px;
          background: radial-gradient(circle, #c7d2fe 0%, transparent 70%);
          opacity: 0.35;
          pointer-events: none;
        }

        .hl-section::after {
          content: '';
          position: absolute;
          bottom: -80px;
          left: -80px;
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, #bae6fd 0%, transparent 70%);
          opacity: 0.3;
          pointer-events: none;
        }

        .hl-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        /* section header */
        .hl-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .hl-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          background: #EEF2FF;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          color: #4F46E5;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          margin-bottom: 18px;
        }

        .hl-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4F46E5;
        }

        .hl-heading {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(28px, 4vw, 46px);
          font-weight: 800;
          color: #0f172a;
          line-height: 1.15;
          letter-spacing: -0.5px;
          margin: 0 0 16px;
        }

        .hl-heading .hl-grad {
          background: linear-gradient(135deg, #4F46E5, #7C3AED);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hl-subheading {
          font-size: 16px;
          color: #9ca3af;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.7;
        }

        /* divider */
        .hl-header-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin: 22px 0 0;
        }

        .hl-header-divider span {
          height: 2px;
          border-radius: 2px;
          background: #e5e7eb;
        }

        .hl-header-divider span:nth-child(1),
        .hl-header-divider span:nth-child(3) {
          width: 40px;
        }

        .hl-header-divider span:nth-child(2) {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4F46E5, #7C3AED);
        }

        /* grid */
        .hl-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        @media (max-width: 900px) {
          .hl-grid {
            grid-template-columns: 1fr;
            max-width: 480px;
            margin: 0 auto;
          }

          .hl-container {
            padding: 0 24px;
          }

          .hl-section {
            padding: 72px 0 80px;
          }
        }

        @media (max-width: 480px) {
          .hl-container {
            padding: 0 16px;
          }
        }
      `}</style>

      <section className="hl-section" id="highlights">
        <div className="hl-container">

          {/* Header */}
          <div className="hl-header">
            <div className="hl-eyebrow">
              <span className="hl-eyebrow-dot" />
              What We Offer
            </div>
            <h2 className="hl-heading">
              School <span className="hl-grad">Highlights</span>
            </h2>
            <p className="hl-subheading">
              Discover what makes our school a place where every child flourishes — academically, socially, and personally.
            </p>
            <div className="hl-header-divider">
              <span />
              <span />
              <span />
            </div>
          </div>

          {/* Cards */}
          <div className="hl-grid">
            {highlights.map((item) => (
              <HighlightCard key={item.id} item={item} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}