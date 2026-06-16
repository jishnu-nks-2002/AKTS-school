"use client";

import { useState, useEffect, useRef } from "react";

const BUBBLE_COLORS = [
  "#4F46E5",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

const academicDropdown = [
  { label: "Curriculum", href: "#" },
  { label: "Departments", href: "#" },
  { label: "Admissions", href: "#" },
  { label: "Examinations", href: "#" },
  { label: "Achievements", href: "#" },
];

const navLinks = [
  { label: "Home", href: "#", dropdown: null },
  { label: "About Us", href: "#", dropdown: null },
  { label: "Academic", href: "#", dropdown: academicDropdown },
  { label: "Objects & Uniform", href: "#", dropdown: null },
  { label: "Gallery", href: "#", dropdown: null },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [bubbleColor, setBubbleColor] = useState<Record<string, string>>({});
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAcademicOpen, setMobileAcademicOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 10) {
        setVisible(true);
      } else if (currentY > lastScrollY.current) {
        // scrolling down
        setVisible(false);
        setMobileOpen(false);
        setActiveMenu(null);
      } else {
        // scrolling up
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = (label: string) => {
    const color = BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
    setBubbleColor((prev) => ({ ...prev, [label]: color }));
    setActiveMenu(label);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap');

        .navbar-root {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          height: 72px;
          background: rgba(255, 255, 255, 0.97);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 1px 8px rgba(0,0,0,0.07);
          font-family: 'Inter', sans-serif;
          transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .navbar-root.hidden {
          transform: translateY(-100%);
        }

        .logo-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .logo-img {
          width: 160px;
          height: 56px;
          object-fit: contain;
          border-radius: 6px;
        }

        .nav-center {
          display: flex;
          align-items: center;
          gap: 2px;
          position: relative;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 13.5px;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          cursor: pointer;
          background: transparent;
          border: none;
          transition: color 0.25s ease, transform 0.2s ease;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: var(--bubble-color, #4F46E5);
          transform: scale(0);
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease;
          opacity: 0;
          z-index: 0;
        }

        .nav-link:hover::before,
        .nav-link.active::before {
          transform: scale(1);
          opacity: 1;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #ffffff;
          transform: translateY(-1px);
        }

        .nav-link span,
        .nav-link svg {
          position: relative;
          z-index: 1;
        }

        .nav-link svg {
          transition: transform 0.25s ease;
        }

        .nav-link:hover svg,
        .nav-link.active svg {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 12px);
          left: 50%;
          transform: translateX(-50%) translateY(-8px);
          min-width: 200px;
          background: rgba(255,255,255,0.98);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 14px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06);
          padding: 8px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.3, 0.64, 1);
          z-index: 100;
        }

        .dropdown-menu.open {
          opacity: 1;
          pointer-events: all;
          transform: translateX(-50%) translateY(0);
        }

        .dropdown-item {
          display: block;
          padding: 9px 14px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease;
        }

        .dropdown-item:hover {
          background: #F3F4F6;
          color: #111827;
          transform: translateX(4px);
        }

        .contact-btn {
          padding: 9px 22px;
          border-radius: 6px;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
          border: none;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 2px 12px rgba(79,70,229,0.3);
          transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .contact-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(79,70,229,0.4);
          filter: brightness(1.07);
        }

        .contact-btn:active {
          transform: translateY(0) scale(0.99);
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 4px;
          background: none;
          border: none;
        }

        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #374151;
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        .mobile-menu {
          display: none;
          position: fixed;
          top: 72px;
          left: 0;
          right: 0;
          background: rgba(255,255,255,0.98);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0,0,0,0.08);
          box-shadow: 0 8px 30px rgba(0,0,0,0.1);
          padding: 12px 20px 16px;
          z-index: 999;
          flex-direction: column;
          gap: 4px;
        }

        .mobile-menu.open {
          display: flex;
        }

        .mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 14px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.18s ease;
        }

        .mobile-link:hover {
          background: #F3F4F6;
        }

        .mobile-submenu {
          padding-left: 16px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.3s ease;
        }

        .mobile-submenu.open {
          max-height: 300px;
        }

        .mobile-sublink {
          display: block;
          padding: 9px 14px;
          border-radius: 10px;
          font-size: 13px;
          color: #6b7280;
          text-decoration: none;
          transition: background 0.18s ease, color 0.18s ease;
        }

        .mobile-sublink:hover {
          background: #F3F4F6;
          color: #111827;
        }

        .mobile-contact {
          margin-top: 8px;
          padding: 12px;
          border-radius: 8px;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          color: white;
          font-size: 14px;
          font-weight: 600;
          text-align: center;
          text-decoration: none;
          display: block;
        }

        .mobile-divider {
          height: 1px;
          background: #F3F4F6;
          margin: 4px 0;
        }

        @media (max-width: 900px) {
          .nav-center { display: none; }
          .contact-btn { display: none; }
          .hamburger { display: flex; }
        }

        @media (max-width: 480px) {
          .navbar-root { padding: 0 16px; }
        }
      `}</style>

      <nav className={`navbar-root${!visible ? " hidden" : ""}`}>
        {/* LOGO */}
        <a href="#" className="logo-wrap">
          <img
            src="/logo/schoollogo.jpg"
            alt="AKTS Logo"
            className="logo-img"
          />
        </a>

        {/* CENTER NAV */}
        <div className="nav-center" ref={dropdownRef}>
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="nav-item"
              onMouseEnter={() => handleMouseEnter(link.label)}
              onMouseLeave={() => {
                if (!link.dropdown) setActiveMenu(null);
              }}
            >
              
               <a href={link.href}
                className={`nav-link${activeMenu === link.label ? " active" : ""}`}
                style={{ "--bubble-color": bubbleColor[link.label] || "#4F46E5" } as React.CSSProperties}
                onClick={(e) => {
                  if (link.dropdown) {
                    e.preventDefault();
                    setActiveMenu(activeMenu === link.label ? null : link.label);
                  }
                }}
              >
                <span>{link.label}</span>
                {link.dropdown && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </a>

              {link.dropdown && (
                <div className={`dropdown-menu${activeMenu === link.label ? " open" : ""}`}>
                  {link.dropdown.map((item) => (
                    <a key={item.label} href={item.href} className="dropdown-item">
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CONTACT BUTTON */}
        <a href="#contact" className="contact-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
          Contact Us
        </a>

        {/* HAMBURGER */}
        <button
          className={`hamburger${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
        {navLinks.map((link, i) => (
          <div key={link.label}>
            {i > 0 && <div className="mobile-divider" />}
            <div
              className="mobile-link"
              onClick={() => {
                if (link.dropdown) {
                  setMobileAcademicOpen(!mobileAcademicOpen);
                } else {
                  setMobileOpen(false);
                }
              }}
            >
              <span>{link.label}</span>
              {link.dropdown && (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transform: mobileAcademicOpen ? "rotate(180deg)" : "none", transition: "transform 0.3s" }}
                >
                  <path d="M2 4l4 4 4-4" />
                </svg>
              )}
            </div>
            {link.dropdown && (
              <div className={`mobile-submenu${mobileAcademicOpen ? " open" : ""}`}>
                {link.dropdown.map((item) => (
                  <a key={item.label} href={item.href} className="mobile-sublink" onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className="mobile-divider" />
        <a href="#contact" className="mobile-contact" onClick={() => setMobileOpen(false)}>
          Contact Us
        </a>
      </div>
    </>
  );
}