
import { useState } from "react";
import { Link } from "react-router-dom";
import type { CSSProperties, ReactNode } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Clock3,
  ThumbsUp,
  Wrench,
  Refrigerator,
  WashingMachine,
  Snowflake,
  Tv,
  CookingPot,
  Droplets,
  CheckCircle2,
  Sparkles,
  Phone,
  MessageCircle,
  ClipboardCheck,
  Headphones,
  Zap,
  Image as ImageIcon,
} from "lucide-react";

import Speciality from "./Speciality";

import ServicePriceCatalog from "./Services";

/* =========================================================
   CONFIGURATION
========================================================= */

const DEFAULT_WHATSAPP_NUMBER = "910000000000";

const CLIENT_WHATSAPP_NUMBER = String(
  import.meta.env.VITE_CLIENT_WHATSAPP_NUMBER ||
    DEFAULT_WHATSAPP_NUMBER
).replace(/\D/g, "");

const PHONE_NUMBER = CLIENT_WHATSAPP_NUMBER
  ? `+${CLIENT_WHATSAPP_NUMBER}`
  : "";

const WHATSAPP_MESSAGE =
  "Hello StarVolt Solutions, I need assistance with an appliance. Please share the details.";

const WHATSAPP_URL = `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

/* =========================================================
   THEME & SHARED STYLES
========================================================= */

const theme = {
  black: "#080808",
  dark: "#111111",
  darkSoft: "#171717",
  white: "#ffffff",
  paper: "#f7f7f5",
  muted: "#777777",
  lightMuted: "#aaaaaa",
  border: "#e8e8e8",
  darkBorder: "#272727",
};

const container: CSSProperties = {
  width: "min(1160px, calc(100% - 48px))",
  margin: "0 auto",
};

const eyebrow: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: "0.19em",
  textTransform: "uppercase",
};

const primaryButton: CSSProperties = {
  minHeight: 50,
  padding: "0 23px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  background: theme.white,
  color: theme.black,
  border: `1px solid ${theme.white}`,
  borderRadius: 7,
  textDecoration: "none",
  fontSize: 13,
  fontWeight: 800,
  transition: "background 180ms ease, color 180ms ease, transform 180ms ease",
};

const secondaryButton: CSSProperties = {
  ...primaryButton,
  background: "transparent",
  color: theme.white,
  border: "1px solid #444444",
};

const sectionTitle: CSSProperties = {
  fontSize: "clamp(30px, 4vw, 46px)",
  lineHeight: 1.1,
  letterSpacing: "-0.055em",
  fontWeight: 850,
  margin: "17px 0 14px",
};

const gridAutoFit = (minimum: number): CSSProperties => ({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${minimum}px), 1fr))`,
});

/* =========================================================
   DATA
========================================================= */

const services = [
  {
    id: "air-conditioner",
    name: "Air Conditioner",
    detail:
      "AC inspection, cooling concerns, installation and general servicing.",
    icon: Snowflake,
    number: "01",
  },
  {
    id: "television",
    name: "LED / LCD & Smart TV",
    detail:
      "TV installation, uninstallation, checking and diagnostics.",
    icon: Tv,
    number: "02",
  },
  {
    id: "washing-machine",
    name: "Washing Machine",
    detail:
      "Help with washing machine faults, installation and deep cleaning.",
    icon: WashingMachine,
    number: "03",
  },
  {
    id: "refrigerator",
    name: "Refrigerator",
    detail:
      "Support for refrigerator maintenance, cleaning and cooling issues.",
    icon: Refrigerator,
    number: "04",
  },
  // {
  //   id: "kitchen-chimney",
  //   name: "Kitchen Chimney",
  //   detail:
  //     "Regular cleaning, deep cleaning and repair assistance.",
  //   icon: CookingPot,
  //   number: "05",
  // },
  {
    id: "geyser",
    name: "Geyser / Water Heater",
    detail:
      "Water heater inspection, repair checking and deep cleaning.",
    icon: Droplets,
    number: "06",
  },
];

const testimonials = [
  {
    id: "review-01",
    appliance: "Air Conditioner",
    service: "AC servicing",
    image: "/ac.avif",
    review:
      "The servicing process was smooth. The issue was understood properly and communication was clear.",
  },
  {
    id: "review-02",
    appliance: "Refrigerator",
    service: "Refrigerator repair",
    image: "/double-door-refrigerator.jpg",
    review:
      "I was able to explain the cooling issue easily. The service experience was straightforward and convenient.",
  },
  {
    id: "review-03",
    appliance: "Washing Machine",
    service: "Washing machine repair",
    image: "/washing-machine.jpg",
    review:
      "Getting in touch was simple, and the team helped me understand the next steps for my appliance.",
  },
  {
    id: "review-04",
    appliance: "Smart TV",
    service: "TV inspection",
    image: "/tv.jpg",
    review:
      "A convenient way to request appliance support. The communication throughout the process was helpful.",
  },
  // {
  //   id: "review-05",
  //   appliance: "Kitchen Chimney",
  //   service: "Chimney cleaning",
  //   image: "",
  //   review:
  //     "The service request process was easy to follow. I appreciated the clear communication.",
  // },
  {
    id: "review-06",
    appliance: "Geyser",
    service: "Geyser inspection",
    image: "/geyser.png",
    review:
      "It was easy to share the problem and get information about the service process.",
  },
  {
    id: "review-07",
    appliance: "Air Conditioner",
    service: "AC inspection",
    image: "/ac.avif",
    review:
      "A simple booking experience. I could explain the problem without any complicated steps.",
  },
  {
    id: "review-08",
    appliance: "Refrigerator",
    service: "Cooling issue",
    image: "/fridge.jpg",
    review:
      "The team made it easy to communicate my appliance issue and understand the available support.",
  },
  {
    id: "review-09",
    appliance: "Washing Machine",
    service: "Appliance servicing",
    image: "/washing-machine2.jpg",
    review:
      "The request process was convenient, and I received clear information about what happens next.",
  },
  {
    id: "review-10",
    appliance: "LED",
    service: "TV installation support",
    image: "/tv.jpg",
    review:
      "A straightforward experience from submitting the request to discussing the service requirement.",
  },
];

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Tell us the issue",
    description:
      "Submit a service request with your appliance details and the problem you're facing.",
  },
  {
    number: "02",
    icon: Headphones,
    title: "We get in touch",
    description:
      "Our team can connect with you to understand the request and discuss the next steps.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Get service support",
    description:
      "Move forward with the repair or servicing process based on your requirement.",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Customer-first approach",
    description:
      "We focus on understanding your issue and keeping communication clear.",
  },
  {
    icon: Clock3,
    title: "Convenient booking",
    description:
      "Send your service request online without making the process complicated.",
  },
  {
    icon: ThumbsUp,
    title: "Clear communication",
    description:
      "Know what happens next and stay informed throughout your request.",
  },
];

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function SectionLabel({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <span
      style={{
        ...eyebrow,
        color: light ? "#888888" : "#777777",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 19,
          height: 1,
          background: "currentColor",
        }}
      />
      {children}
    </span>
  );
}

function HoverCard({
  children,
  style,
  className,
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <article
      className={className}
      style={{
        ...style,
        transition: "transform 180ms ease, box-shadow 180ms ease",
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = "translateY(-4px)";
        event.currentTarget.style.boxShadow = "0 18px 40px #0000000c";
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "translateY(0)";
        event.currentTarget.style.boxShadow = "none";
      }}
    >
      {children}
    </article>
  );
}

function ApplianceImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{
          width: "100%",
          height: "100%",
          display: "grid",
          placeItems: "center",
          background: "#e9e9e9",
          color: "#999999",
        }}
      >
        <ImageIcon size={42} strokeWidth={1.2} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setImageFailed(true)}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  );
}

/* =========================================================
   HOME PAGE
========================================================= */

export default function Home() {
  return (
    <main
      style={{
        width: "100%",
        overflow: "hidden",
        background: theme.paper,
        color: theme.black,
        fontFamily: "inherit",
      }}
    >
      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        aria-labelledby="home-heading"
        style={{
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          background: theme.black,
          color: theme.white,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            zIndex: -1,
            width: "min(650px, 75vw)",
            aspectRatio: "1",
            border: "1px solid #ffffff12",
            borderRadius: "50%",
            right: "-15%",
            top: "-45%",
            boxShadow: "0 0 0 65px #ffffff05, 0 0 0 130px #ffffff03",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            ...container,
            minHeight: "min(690px, calc(100svh - 72px))",
            paddingTop: "clamp(65px, 9vw, 115px)",
            paddingBottom: "clamp(65px, 9vw, 110px)",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 390px), 1fr))",
            alignItems: "center",
            gap: "clamp(40px, 7vw, 90px)",
          }}
        >
          <div style={{ maxWidth: 650 }}>
            <div
              style={{
                ...eyebrow,
                color: "#aaaaaa",
                padding: "9px 13px",
                border: "1px solid #ffffff24",
                borderRadius: 100,
                background: "#ffffff08",
              }}
            >
              <Sparkles size={14} aria-hidden="true" />
              HOME APPLIANCE CARE
            </div>

            <h1
              id="home-heading"
              style={{
                fontSize: "clamp(43px, 6.2vw, 76px)",
                lineHeight: 0.99,
                letterSpacing: "-0.075em",
                fontWeight: 900,
                margin: "29px 0 23px",
                maxWidth: 680,
              }}
            >
              Your home deserves
              <span
                style={{
                  display: "block",
                  color: "#888888",
                }}
              >
                appliances that work.
              </span>
            </h1>

            <p
              style={{
                color: "#aaaaaa",
                fontSize: "clamp(14px, 1.4vw, 16px)",
                lineHeight: 1.9,
                maxWidth: 490,
                margin: 0,
              }}
            >
              From everyday appliance issues to servicing needs,
              StarVolt Solutions makes it easier to request the repair
              support your home needs.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 34,
              }}
            >
              <Link to="/request-service" style={primaryButton}>
                Book a service
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact StarVolt Solutions on WhatsApp"
                style={secondaryButton}
              >
                <MessageCircle size={17} aria-hidden="true" />
                WhatsApp us
              </a>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "13px 25px",
                marginTop: 38,
                color: "#999999",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                Simple service requests
              </span>

              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                Direct communication
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}

          <div
            aria-label="StarVolt Solutions appliance care"
            role="img"
            style={{
              minHeight: "clamp(310px, 38vw, 470px)",
              display: "grid",
              placeItems: "center",
              position: "relative",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "min(390px, 78vw)",
                aspectRatio: "1",
                borderRadius: "50%",
                border: "1px solid #ffffff1c",
                boxShadow: "0 0 0 38px #ffffff05, 0 0 0 76px #ffffff03",
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "min(285px, 72vw)",
                aspectRatio: "0.91",
                padding: 23,
                borderRadius: 17,
                background: "linear-gradient(145deg, #ffffff, #dcdcdc)",
                color: theme.black,
                boxShadow: "0 35px 100px #00000080",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    fontWeight: 900,
                    fontSize: 12,
                    letterSpacing: "0.12em",
                  }}
                >
                  <Zap size={17} aria-hidden="true" />
                  StarVolt
                </div>

                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: "#777777",
                  }}
                >
                  SOLUTIONS
                </span>
              </div>

              <div
                aria-hidden="true"
                style={{
                  width: 150,
                  height: 150,
                  maxWidth: "75%",
                  alignSelf: "center",
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "#111111",
                  color: "#ffffff",
                  boxShadow: "0 15px 40px #00000025",
                }}
              >
                <Wrench size={75} strokeWidth={1.2} />
              </div>

              <div>
                <div
                  style={{
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.17em",
                    color: "#777777",
                  }}
                >
                  REPAIR. CARE. RELIABILITY.
                </div>

                <div
                  style={{
                    fontSize: 23,
                    fontWeight: 900,
                    letterSpacing: "-0.06em",
                    marginTop: 7,
                  }}
                >
                  Made simpler.
                </div>
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                zIndex: 2,
                right: 0,
                bottom: "8%",
                display: "flex",
                alignItems: "center",
                gap: 11,
                padding: "14px 17px",
                border: "1px solid #ffffff1c",
                borderRadius: 10,
                background: "#171717",
                boxShadow: "0 15px 45px #00000055",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "#ffffff",
                  color: "#000000",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <ShieldCheck size={19} />
              </div>

              <div>
                <div style={{ fontSize: 11, fontWeight: 800 }}>
                  Service made simple
                </div>

                <div
                  style={{
                    color: "#999999",
                    fontSize: 10,
                    marginTop: 4,
                  }}
                >
                  Start with a request
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP */}

        <div
          style={{
            borderTop: "1px solid #ffffff18",
            background: "#ffffff05",
          }}
        >
          <div
            style={{
              ...container,
              paddingTop: 17,
              paddingBottom: 17,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 15,
              color: "#999999",
              fontSize: 10,
              fontWeight: 750,
              letterSpacing: "0.12em",
            }}
          >
            <span>AIR CONDITIONERS</span>
            <span>LED / LCD & Smart TV</span>
            <span>WASHING MACHINES</span>
            <span>REFRIGERATORS</span>
            <span>GEYSERS</span>
          </div>
        </div>
      </section>


       {/* =====================================================
          SPECIALITY / ACHIEVEMENTS
       ===================================================== */}

      <Speciality />
        

      {/* =====================================================
          SERVICE OVERVIEW
      ===================================================== */}

      <section
        id="services"
        aria-labelledby="services-heading"
        style={{
          background: theme.paper,
          padding: "clamp(70px, 9vw, 110px) 0",
          scrollMarginTop: 90,
        }}
      >
        <div style={container}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 25,
              marginBottom: 38,
            }}
          >
            <div style={{ maxWidth: 590 }}>
              <SectionLabel>OUR SERVICES</SectionLabel>

              <h2 id="services-heading" style={sectionTitle}>
                Expert attention for
                <br />
                everyday essentials.
              </h2>

              <p
                style={{
                  color: theme.muted,
                  fontSize: 14,
                  lineHeight: 1.8,
                  maxWidth: 470,
                  margin: 0,
                }}
              >
                Explore our appliance service categories and
                tell us what needs attention.
              </p>
            </div>

            <Link
              to="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                color: theme.black,
                fontSize: 13,
                fontWeight: 800,
                textDecoration: "none",
                paddingBottom: 5,
              }}
            >
              View price catalogue
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div
            style={{
              ...gridAutoFit(235),
              gap: 15,
            }}
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <HoverCard
                  key={service.id}
                  style={{
                    minHeight: 255,
                    display: "flex",
                    flexDirection: "column",
                    padding: "25px 23px",
                    background: theme.white,
                    color: theme.black,
                    border: `1px solid ${theme.border}`,
                    borderRadius: 11,
                    boxShadow: "none",
                  }}
                >
                  <Link
                    to={`/request-service?appliance=${encodeURIComponent(
                      service.id
                    )}`}
                    aria-label={`Request ${service.name} service`}
                    style={{
                      display: "flex",
                      flex: 1,
                      flexDirection: "column",
                      color: "inherit",
                      textDecoration: "none",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          width: 49,
                          height: 49,
                          display: "grid",
                          placeItems: "center",
                          background: theme.black,
                          color: theme.white,
                          borderRadius: 9,
                        }}
                      >
                        <Icon size={23} strokeWidth={1.6} />
                      </div>

                      <span
                        style={{
                          color: "#b5b5b5",
                          fontSize: 11,
                          fontWeight: 800,
                          letterSpacing: "0.12em",
                        }}
                      >
                        {service.number}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: 17,
                        fontWeight: 850,
                        letterSpacing: "-0.035em",
                        margin: "23px 0 9px",
                      }}
                    >
                      {service.name}
                    </h3>

                    <p
                      style={{
                        color: theme.muted,
                        fontSize: 12,
                        lineHeight: 1.8,
                        margin: "0 0 22px",
                      }}
                    >
                      {service.detail}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "auto",
                        paddingTop: 15,
                        borderTop: `1px solid ${theme.border}`,
                        fontSize: 11,
                        fontWeight: 800,
                      }}
                    >
                      Request service
                      <ArrowRight size={16} aria-hidden="true" />
                    </div>
                  </Link>
                </HoverCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          FULL PRICE CATALOGUE
      ===================================================== */}

      <ServicePriceCatalog />

      {/* =====================================================
          TESTIMONIALS / REPAIR GALLERY
      ===================================================== */}

      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        style={{
          background: theme.paper,
          padding: "clamp(70px, 9vw, 110px) 0",
          scrollMarginTop: 90,
        }}
      >
        <div style={container}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 25,
              marginBottom: 38,
            }}
          >
            <div style={{ maxWidth: 610 }}>
              <SectionLabel>OUR WORK & EXPERIENCES</SectionLabel>

              <h2 id="testimonials-heading" style={sectionTitle}>
                Real work.
                <br />
                Better experiences.
              </h2>

              <p
                style={{
                  color: theme.muted,
                  fontSize: 14,
                  lineHeight: 1.8,
                  maxWidth: 490,
                  margin: 0,
                }}
              >
                A look at the appliance services we offer and
                the experiences we aim to create for our customers.
              </p>
            </div>

            <Link
              to="/request-service"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                color: theme.black,
                fontSize: 13,
                fontWeight: 800,
                textDecoration: "none",
                paddingBottom: 5,
              }}
            >
              Book a service
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div
            style={{
              ...gridAutoFit(245),
              gap: 17,
            }}
          >
            {testimonials.map((item, index) => (
              <HoverCard
                key={item.id}
                style={{
                  overflow: "hidden",
                  background: theme.white,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 12,
                  boxShadow: "none",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16 / 10",
                    overflow: "hidden",
                    background: "#e9e9e9",
                  }}
                >
                  <ApplianceImage
                    src={item.image}
                    alt={`${item.appliance} repair and servicing`}
                  />

                  <span
                    style={{
                      position: "absolute",
                      left: 12,
                      bottom: 12,
                      padding: "7px 10px",
                      background: "#080808dd",
                      color: theme.white,
                      borderRadius: 5,
                      fontSize: 9,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.appliance}
                  </span>
                </div>

                <div style={{ padding: "19px 19px 21px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      marginBottom: 13,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#777777",
                      }}
                    >
                      {item.service}
                    </span>

                    {/* <span
                      style={{
                        fontSize: 9,
                        color: "#888888",
                        fontWeight: 700,
                      }}
                    >
                      SAMPLE
                    </span> */}
                  </div>

                  <p
                    style={{
                      color: "#444444",
                      fontSize: 12,
                      lineHeight: 1.85,
                      margin: "0 0 18px",
                      minHeight: 88,
                    }}
                  >
                    "{item.review}"
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      paddingTop: 14,
                      borderTop: `1px solid ${theme.border}`,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{
                        width: 33,
                        height: 33,
                        flexShrink: 0,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: "50%",
                        background: theme.black,
                        color: theme.white,
                        fontSize: 12,
                        fontWeight: 800,
                      }}
                    >
                      {index + 1}
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          color: theme.black,
                        }}
                      >
                        {/* Sample customer */}
                      </div>

                      <div
                        style={{
                          fontSize: 10,
                          color: theme.muted,
                          marginTop: 3,
                        }}
                      >
                        feedback
                      </div>
                    </div>
                  </div>
                </div>
              </HoverCard>
            ))}
          </div>

          <p
            style={{
              color: theme.muted,
              fontSize: 11,
              lineHeight: 1.7,
              textAlign: "center",
              margin: "25px 0 0",
            }}
          >
            Illustrative sample content. Replace these examples with verified
            customer reviews and actual service photographs before publishing.
          </p>
        </div>
      </section>

      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section
        aria-labelledby="how-it-works-heading"
        style={{
          background: theme.white,
          padding: "clamp(70px, 9vw, 105px) 0",
        }}
      >
        <div style={container}>
          <div
            style={{
              maxWidth: 620,
              margin: "0 auto 48px",
              textAlign: "center",
            }}
          >
            <SectionLabel>HOW IT WORKS</SectionLabel>

            <h2 id="how-it-works-heading" style={sectionTitle}>
              Getting help shouldn't
              <br />
              be complicated.
            </h2>

            <p
              style={{
                color: theme.muted,
                fontSize: 14,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              A straightforward process from your first message
              to the next step in your service request.
            </p>
          </div>

          <div
            style={{
              ...gridAutoFit(250),
              gap: 16,
            }}
          >
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  style={{
                    position: "relative",
                    padding: "28px 25px",
                    minHeight: 225,
                    background: theme.paper,
                    border: `1px solid ${theme.border}`,
                    borderRadius: 11,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Icon size={25} strokeWidth={1.5} aria-hidden="true" />

                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 850,
                        color: "#aaaaaa",
                        letterSpacing: "0.14em",
                      }}
                    >
                      STEP {step.number}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 850,
                      letterSpacing: "-0.035em",
                      margin: "27px 0 9px",
                    }}
                  >
                    {step.title}
                  </h3>

                  <p
                    style={{
                      color: theme.muted,
                      fontSize: 12,
                      lineHeight: 1.85,
                      margin: 0,
                    }}
                  >
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY STARVOLT
      ===================================================== */}

      <section
        id="why-us"
        aria-labelledby="why-us-heading"
        style={{
          background: theme.black,
          color: theme.white,
          padding: "clamp(70px, 9vw, 110px) 0",
          scrollMarginTop: 90,
        }}
      >
        <div
          style={{
            ...container,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            alignItems: "center",
            gap: "clamp(40px, 8vw, 100px)",
          }}
        >
          <div>
            <SectionLabel light>WHY CHOOSE STARVOLT</SectionLabel>

            <h2
              id="why-us-heading"
              style={{
                ...sectionTitle,
                fontSize: "clamp(34px, 4.5vw, 53px)",
                maxWidth: 530,
              }}
            >
              Good service starts with listening.
            </h2>

            <p
              style={{
                color: "#999999",
                fontSize: 14,
                lineHeight: 1.9,
                maxWidth: 460,
                margin: "18px 0 28px",
              }}
            >
              We believe appliance service should feel clear,
              convenient and customer-focused. That's the
              experience we aim to create with every request.
            </p>

            <Link to="/request-service" style={primaryButton}>
              Get started
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 17,
                    padding: 21,
                    background: "#ffffff08",
                    border: "1px solid #ffffff18",
                    borderRadius: 10,
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      flexShrink: 0,
                      width: 44,
                      height: 44,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 9,
                      background: theme.white,
                      color: theme.black,
                    }}
                  >
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3
                      style={{
                        margin: "1px 0 6px",
                        fontSize: 14,
                        fontWeight: 800,
                      }}
                    >
                      {reason.title}
                    </h3>

                    <p
                      style={{
                        color: "#999999",
                        fontSize: 12,
                        lineHeight: 1.8,
                        margin: 0,
                      }}
                    >
                      {reason.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section
        aria-labelledby="final-cta-heading"
        style={{
          background: theme.paper,
          padding: "clamp(65px, 8vw, 95px) 0",
        }}
      >
        <div
          style={{
            ...container,
            position: "relative",
            overflow: "hidden",
            padding: "clamp(30px, 6vw, 65px)",
            background: theme.white,
            border: `1px solid ${theme.border}`,
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 30,
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              width: 250,
              aspectRatio: "1",
              border: "1px solid #eeeeee",
              borderRadius: "50%",
              right: -90,
              bottom: -160,
              boxShadow: "0 0 0 35px #f7f7f7",
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", maxWidth: 580 }}>
            <SectionLabel>LET'S GET STARTED</SectionLabel>

            <h2
              id="final-cta-heading"
              style={{
                fontSize: "clamp(30px, 4.5vw, 48px)",
                lineHeight: 1.08,
                letterSpacing: "-0.055em",
                fontWeight: 900,
                margin: "16px 0 12px",
              }}
            >
              Need help with an appliance?
            </h2>

            <p
              style={{
                color: theme.muted,
                fontSize: 13,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              Tell us what's happening. Start your service
              request with StarVolt Solutions today.
            </p>
          </div>

          <div
            style={{
              position: "relative",
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <Link
              to="/request-service"
              style={{
                ...primaryButton,
                background: theme.black,
                color: theme.white,
                borderColor: theme.black,
              }}
            >
              Request a repair
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <a
              href={PHONE_NUMBER ? `tel:${PHONE_NUMBER}` : undefined}
              aria-label="Call StarVolt Solutions"
              style={{
                ...primaryButton,
                background: theme.white,
                color: theme.black,
                borderColor: theme.border,
              }}
            >
              <Phone size={16} aria-hidden="true" />
              Call us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
