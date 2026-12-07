
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Link, Outlet } from "react-router-dom";
import {
   Mail,
  Phone,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  MapPin,
} from "lucide-react";

// ======================================================
// ENVIRONMENT CONFIGURATION
// ======================================================

const CLIENT_WHATSAPP_NUMBER = (
  import.meta.env.VITE_CLIENT_WHATSAPP_NUMBER ?? ""
).replace(/\D/g, "");

const PHONE_NUMBER = CLIENT_WHATSAPP_NUMBER
  ? `+${CLIENT_WHATSAPP_NUMBER}`
  : "";

const WHATSAPP_URL = CLIENT_WHATSAPP_NUMBER
  ? `https://wa.me/${CLIENT_WHATSAPP_NUMBER}`
  : null;

const CLIENT_EMAIL = import.meta.env.VITE_CLIENT_EMAIL || "";

// ======================================================
// THEME
// ======================================================

const theme = {
  black: "#080808",
  dark: "#111111",
  darkSoft: "#171717",
  white: "#ffffff",
  muted: "#999999",
  border: "#292929",
};

const container: CSSProperties = {
  width: "min(1160px, calc(100% - 48px))",
  margin: "0 auto",
};

const navLink: CSSProperties = {
  color: "#bbbbbb",
  textDecoration: "none",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.015em",
  padding: "12px 0",
  transition: "color 180ms ease",
};

const footerLink: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  color: "#999999",
  textDecoration: "none",
  fontSize: 12,
  lineHeight: 1.6,
  transition: "color 180ms ease",
};

// ======================================================
// BRAND COMPONENT
// ======================================================

function Brand({
  onClick,
  light = false,
}: {
  onClick?: () => void;
  light?: boolean;
}) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="StarVolt home"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        color: theme.white,
        textDecoration: "none",
      }}
    >
      <span
        style={{
          width: 39,
          height: 39,
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          background: theme.white,
          color: theme.black,
          borderRadius: 9,
        }}
      >
        <img
  src="/starvoltnew.png"
  alt="StarVolt"
  style={{
    width: "100%",
    height: "100%",
    objectFit: "contain",
  }}
/>
      </span>

      <span
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 6,
        }}
      >
        <strong
          style={{
            fontSize: 20,
            fontWeight: 950,
            letterSpacing: "0.09em",
          }}
        >
          StarVolt
        </strong>

        <span
          style={{
            color: light ? "#888888" : "#999999",
            fontSize: 8,
            fontWeight: 800,
            letterSpacing: "0.16em",
          }}
        >
          SOLUTIONS
        </span>
      </span>
    </Link>
  );
}

// ======================================================
// PUBLIC LAYOUT
// ======================================================

export default function PublicLayout() {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 760px)").matches
  );

  const [menuOpen, setMenuOpen] = useState(false);

  // Responsive navigation
  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");

    const update = () => {
      setIsMobile(media.matches);

      if (!media.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!isMobile || !menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobile, menuOpen]);

  // Escape key closes mobile menu
  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const mobileNavItems = [
    { label: "Home", to: "/" },
    { label: "Our services", to: "/services" },
    { label: "Why StarVolt", to: "/#why-us" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: theme.white,
        color: theme.black,
      }}
    >
      {/* ================= HEADER ================= */}

      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          width: "100%",
          height: 74,
          flexShrink: 0,
          background: "rgba(8, 8, 8, 0.96)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <div
          style={{
            ...container,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <Brand onClick={closeMenu} />

          {/* DESKTOP NAVIGATION */}

          {!isMobile && (
            <nav
              aria-label="Main navigation"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "clamp(20px, 3vw, 38px)",
              }}
            >
              <Link to="/" style={navLink}>
                Home
              </Link>

              <Link to="/services" style={navLink}>
                Services
              </Link>

              <Link to="/#why-us" style={navLink}>
                Why StarVolt
              </Link>

              <Link
                to="/request-service"
                style={{
                  minHeight: 43,
                  padding: "0 17px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 9,
                  background: theme.white,
                  color: theme.black,
                  borderRadius: 6,
                  textDecoration: "none",
                  fontSize: 11,
                  fontWeight: 850,
                  transition: "opacity 180ms ease",
                }}
              >
                Book a service
                <ArrowUpRight size={15} />
              </Link>
            </nav>
          )}

          {/* MOBILE CONTROLS */}

          {isMobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
              }}
            >
              {PHONE_NUMBER && (
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  aria-label="Call StarVolt Solutions"
                  style={{
                    width: 40,
                    height: 40,
                    display: "grid",
                    placeItems: "center",
                    color: theme.white,
                    border: `1px solid ${theme.border}`,
                    borderRadius: 7,
                    textDecoration: "none",
                  }}
                >
                  <Phone size={17} />
                </a>
              )}

              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((current) => !current)}
                style={{
                  width: 40,
                  height: 40,
                  display: "grid",
                  placeItems: "center",
                  background: theme.white,
                  color: theme.black,
                  border: 0,
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          )}
        </div>

        {/* MOBILE NAVIGATION */}

        {isMobile && menuOpen && (
          <>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={closeMenu}
              style={{
                position: "fixed",
                top: 74,
                left: 0,
                right: 0,
                bottom: 0,
                width: "100%",
                height: "calc(100dvh - 74px)",
                background: "#00000080",
                border: 0,
                zIndex: -1,
              }}
            />

            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              style={{
                position: "absolute",
                top: 74,
                left: 0,
                right: 0,
                zIndex: 101,
                padding: "18px 24px 24px",
                background: theme.dark,
                borderBottom: `1px solid ${theme.border}`,
                boxShadow: "0 25px 50px #00000055",
                display: "flex",
                flexDirection: "column",
                gap: 7,
              }}
            >
              {mobileNavItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={closeMenu}
                  style={{
                    ...navLink,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "13px 3px",
                    borderBottom: "1px solid #ffffff12",
                  }}
                >
                  {item.label}
                  <ArrowUpRight size={15} color="#777777" />
                </Link>
              ))}

              <Link
                to="/request-service"
                onClick={closeMenu}
                style={{
                  minHeight: 48,
                  marginTop: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 9,
                  background: theme.white,
                  color: theme.black,
                  borderRadius: 7,
                  textDecoration: "none",
                  fontSize: 12,
                  fontWeight: 850,
                }}
              >
                Book a service
                <ArrowRight size={16} />
              </Link>
            </nav>
          </>
        )}
      </header>

      {/* ================= PAGE CONTENT ================= */}

      <main style={{ flex: 1, minWidth: 0 }}>
        <Outlet />
      </main>

      {/* ================= FOOTER ================= */}

      <footer
        style={{
          background: theme.black,
          color: theme.white,
          paddingTop: "clamp(50px, 7vw, 78px)",
        }}
      >
        <div
          style={{
            ...container,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
            gap: "38px 50px",
            paddingBottom: 48,
          }}
        >
          {/* BRAND COLUMN */}

          <div style={{ maxWidth: 340 }}>
            <Brand light />

            <p
              style={{
                maxWidth: 300,
                color: theme.muted,
                fontSize: 12,
                lineHeight: 1.9,
                margin: "19px 0 22px",
              }}
            >
              StarVolt Solutions makes home appliance repair
              simpler with customer-focused service and clear
              communication.
            </p>

            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  color: theme.white,
                  fontSize: 11,
                  fontWeight: 800,
                  textDecoration: "none",
                  borderBottom: "1px solid #666666",
                  paddingBottom: 6,
                }}
              >
                Connect on WhatsApp
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3
              style={{
                fontSize: 12,
                fontWeight: 850,
                letterSpacing: "0.1em",
                margin: "4px 0 21px",
              }}
            >
              QUICK LINKS
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 14,
              }}
            >
              <Link to="/" style={footerLink}>
                Home
              </Link>

              <Link to="/services" style={footerLink}>
                Our services
              </Link>

              <Link to="/request-service" style={footerLink}>
                Request a service
              </Link>

              <Link to="/login" style={footerLink}>
                Staff login
              </Link>
            </div>
          </div>

          {/* SERVICES */}

          <div>
            <h3
              style={{
                fontSize: 12,
                fontWeight: 850,
                letterSpacing: "0.1em",
                margin: "4px 0 21px",
              }}
            >
              SERVICES
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 14,
              }}
            >
              {[
                "Air conditioner",
                "Television",
                "Washing machine",
                "Refrigerator",
                "Kitchen chimney",
                "Geyser / water heater",
              ].map((service) => (
                <Link
                  key={service}
                  to="/services"
                  style={footerLink}
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}

          <div>
            <h3
              style={{
                fontSize: 12,
                fontWeight: 850,
                letterSpacing: "0.1em",
                margin: "4px 0 21px",
              }}
            >
              CONTACT
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 16,
              }}
            >
              {PHONE_NUMBER && (
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  style={footerLink}
                >
                  <Phone size={15} />
                  Call us
                </a>
              )}

              {WHATSAPP_URL && (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={footerLink}
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              )}


              
{CLIENT_EMAIL && (
  <a
    href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(CLIENT_EMAIL)}`}
    target="_blank"
    rel="noopener noreferrer"
    style={footerLink}
  >
    <Mail size={15} />
    {CLIENT_EMAIL}
  </a>
)}

            





              <span style={footerLink}>
                <MapPin size={15} />
                Contact us for service availability
              </span>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}

        <div style={{ borderTop: "1px solid #252525" }}>
          <div
            style={{
              ...container,
              minHeight: 65,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
              paddingTop: 15,
              paddingBottom: 15,
            }}
          >
            <p
              style={{
                color: "#777777",
                fontSize: 10,
                margin: 0,
                lineHeight: 1.7,
              }}
            >
              © {new Date().getFullYear()} StarVolt Solutions.
              All rights reserved.
            </p>

            {PHONE_NUMBER && (
              <a
                href={`tel:${PHONE_NUMBER}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  color: "#aaaaaa",
                  fontSize: 10,
                  fontWeight: 750,
                  textDecoration: "none",
                }}
              >
                Need assistance?
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
