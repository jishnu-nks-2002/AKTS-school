"use client";

import { useState, useRef } from "react";

const BUBBLE_COLORS = [
  "#4F46E5",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

const stats = [
  { value: "25+", label: "Years of Excellence" },
  { value: "1200+", label: "Students Enrolled" },
  { value: "98%", label: "Pass Rate" },
  { value: "80+", label: "Expert Faculty" },
];

export default function AboutSection() {
  const [bubbleColor, setBubbleColor] = useState("#4F46E5");
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    const color = BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
    setBubbleColor(color);
    setHovered(true);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap');

        .about-section {
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: #ffffff;
          font-family: 'Inter', sans-serif;
          padding: 100px 0;
          box-sizing: border-box;
          overflow: hidden;
        }

        .about-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        /* ── LEFT: IMAGE SIDE ── */
        .about-image-side {
          position: relative;
        }

        .about-image-frame {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          aspect-ratio: 4/5;
          background: #f3f4f6;
        }

        .about-image-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          border-radius: 20px;
        }

        /* decorative accent block behind image */
        .about-image-accent {
          position: absolute;
          bottom: -24px;
          left: -24px;
          width: 60%;
          height: 60%;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          border-radius: 20px;
          z-index: -1;
          opacity: 0.15;
        }

        /* floating badge */
        .about-badge {
          position: absolute;
          bottom: 28px;
          right: -20px;
          background: #ffffff;
          border-radius: 16px;
          padding: 16px 22px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.12);
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 180px;
          z-index: 2;
        }

        .about-badge-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .about-badge-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .about-badge-value {
          font-family: 'Poppins', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #111827;
          line-height: 1;
        }

        .about-badge-label {
          font-size: 11px;
          font-weight: 500;
          color: #6b7280;
          line-height: 1.3;
        }

        /* dots pattern overlay */
        .about-dots {
          position: absolute;
          top: -20px;
          right: -20px;
          width: 100px;
          height: 100px;
          background-image: radial-gradient(circle, #c7d2fe 1.5px, transparent 1.5px);
          background-size: 12px 12px;
          z-index: -1;
          border-radius: 8px;
        }

        /* ── RIGHT: CONTENT SIDE ── */
        .about-content-side {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .about-eyebrow {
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
          margin-bottom: 20px;
          width: fit-content;
        }

        .about-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4F46E5;
          flex-shrink: 0;
        }

        .about-heading {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 800;
          color: #0f172a;
          line-height: 1.15;
          margin: 0 0 24px;
          letter-spacing: -0.5px;
        }

        .about-heading .highlight {
          background: linear-gradient(135deg, #4F46E5, #7C3AED);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-body {
          font-size: 15.5px;
          line-height: 1.8;
          color: #4b5563;
          margin: 0 0 20px;
        }

        .about-body-secondary {
          font-size: 15px;
          line-height: 1.8;
          color: #6b7280;
          margin: 0 0 36px;
        }

        /* divider line */
        .about-divider {
          width: 48px;
          height: 3px;
          background: linear-gradient(90deg, #4F46E5, #7C3AED);
          border-radius: 2px;
          margin-bottom: 32px;
        }

        /* stats row */
        .about-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 40px;
        }

        .about-stat {
          padding: 18px 20px;
          background: #f9fafb;
          border-radius: 14px;
          border: 1px solid #f3f4f6;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .about-stat:hover {
          background: #EEF2FF;
          border-color: #c7d2fe;
        }

        .about-stat-value {
          font-family: 'Poppins', sans-serif;
          font-size: 26px;
          font-weight: 700;
          color: #4F46E5;
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .about-stat-label {
          font-size: 12.5px;
          font-weight: 500;
          color: #9ca3af;
          line-height: 1.4;
        }

        /* CTA row */
        .about-cta-row {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        /* BUBBLE BUTTON — same mechanic as navbar */
        .about-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 28px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
          color: #374151;
          text-decoration: none;
          cursor: pointer;
          background: transparent;
          border: 1.5px solid #e5e7eb;
          transition: color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
        }

        .about-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: var(--btn-bubble, #4F46E5);
          transform: scale(0);
          transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease;
          opacity: 0;
          z-index: 0;
        }

        .about-btn:hover::before,
        .about-btn.hovered::before {
          transform: scale(1);
          opacity: 1;
        }

        .about-btn:hover,
        .about-btn.hovered {
          color: #ffffff;
          border-color: transparent;
          transform: translateY(-2px);
        }

        .about-btn span,
        .about-btn svg {
          position: relative;
          z-index: 1;
        }

        .about-btn svg {
          transition: transform 0.25s ease;
        }

        .about-btn:hover svg,
        .about-btn.hovered svg {
          transform: translateX(4px);
        }

        /* secondary link */
        .about-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: #4F46E5;
          text-decoration: none;
          transition: gap 0.2s ease, opacity 0.2s ease;
        }

        .about-link:hover {
          gap: 10px;
          opacity: 0.8;
        }

        .about-link svg {
          flex-shrink: 0;
          transition: transform 0.2s ease;
        }

        .about-link:hover svg {
          transform: translateX(3px);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .about-container {
            grid-template-columns: 1fr;
            gap: 48px;
            padding: 0 24px;
          }

          .about-section {
            padding: 80px 0;
          }

          .about-image-side {
            max-width: 480px;
            margin: 0 auto;
            width: 100%;
          }

          .about-badge {
            right: 0;
          }
        }

        @media (max-width: 480px) {
          .about-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .about-badge {
            display: none;
          }

          .about-heading {
            font-size: 26px;
          }
        }
      `}</style>

      <section className="about-section" id="about">
        <div className="about-container">

          {/* ── LEFT: IMAGE ── */}
          <div className="about-image-side">
            <div className="about-dots" />
            <div className="about-image-frame">
              {/* Replace src with your actual school image */}
              <img
                src="/images/portrait-young-boy.jpg"
                alt="Students at AKTS"
              />
            </div>
            <div className="about-image-accent" />

            {/* floating badge */}
            <div className="about-badge">
              <div className="about-badge-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div className="about-badge-text">
                <span className="about-badge-value">Est. 1999</span>
                <span className="about-badge-label">Trusted institution</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT: CONTENT ── */}
          <div className="about-content-side">
            <div className="about-eyebrow">
              <span className="about-eyebrow-dot" />
              About Our School
            </div>

            <h2 className="about-heading">
              Shaping Futures,<br />
              <span className="highlight">Inspiring Minds</span>
            </h2>

            <div className="about-divider" />

            <p className="about-body">
              Al-Kauthar Thankassery School has been a beacon of academic excellence
              and holistic development since 1999. We believe every student carries
              unique potential — our role is to nurture it with compassion, rigour,
              and purpose.
            </p>

            <p className="about-body-secondary">
              Our dedicated faculty, modern infrastructure, and value-based curriculum
              create an environment where curiosity thrives and character is built.
              From classrooms to competitions, we prepare students not just for exams,
              but for life.
            </p>

            {/* Stats */}
            <div className="about-stats">
              {stats.map((stat) => (
                <div className="about-stat" key={stat.label}>
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="about-cta-row">
              
              <a  href="#about-full"
                className={`about-btn${hovered ? " hovered" : ""}`}
                style={{ "--btn-bubble": bubbleColor } as React.CSSProperties}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={() => setHovered(false)}
              >
                <span>Discover More</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>

              <a href="#contact" className="about-link">
                Get in Touch
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M7 7h10v10"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}