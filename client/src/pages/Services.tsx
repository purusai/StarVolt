
import { Link } from "react-router-dom";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Snowflake,
  Tv,
  WashingMachine,
  Refrigerator,
  Droplets,
  IndianRupee,
} from "lucide-react";

const C = {
  black: "#080808",
  dark: "#111111",
  white: "#ffffff",
  background: "#f7f7f7",
  muted: "#777777",
  border: "#e8e8e8",
};

type Service = {
  name: string;
  price: string;
  description?: string;
  available?: boolean;
};

type Appliance = {
  id: string;
  number: string;
  name: string;
  shortName: string;
  description: string;
  icon: typeof Snowflake;
  services: Service[];
  note?: string;
};

const appliances: Appliance[] = [
  {
    id: "air-conditioner",
    number: "01",
    name: "Air Conditioner",
    shortName: "AC",
    description:
      "Complete AC maintenance, repair, installation, cleaning and gas-related services.",
    icon: Snowflake,
    services: [
      {
        name: "AC Repair & Fault Diagnosis",
        price: "Available",
        available: true,
      },
      { name: "Visiting Charges", price: "₹199" },
      { name: "AC Jet Service", price: "₹450" },
      { name: "AC Foam Jet Service", price: "₹550" },
      { name: "AC Installation", price: "₹1,150" },
      { name: "AC Uninstallation", price: "₹500 – ₹1,000" },
      {
        name: "Combined Installation & Uninstallation",
        price: "₹2,000",
      },
      {
        name: "Gas Charging & Leakage Testing",
        price: "₹4,000",
        description: "R22 / R32 / R410",
      },
    ],
    note:
      "Charges may vary depending on the situation and site accessibility.",
  },
  {
    id: "television",
    number: "02",
    name: "LED / LCD & Smart TV",
    shortName: "TV",
    description:
      "TV repair, installation, uninstallation, checking and comprehensive diagnostics.",
    icon: Tv,
    services: [
      {
        name: "TV Repair & Fault Diagnosis",
        price: "Available",
        available: true,
      },
      { name: "TV Checking / Visiting Charge", price: "₹199" },
      {
        name: "TV Installation (up to 42 inch)",
        price: "₹399 – ₹599",
      },
      {
        name: "TV Uninstallation (up to 42 inch)",
        price: "₹299 – ₹499",
      },
      {
        name: "Comprehensive TV Services & Diagnostics",
        price: "Available",
        available: true,
      },
    ],
  },
  {
    id: "washing-machine",
    number: "03",
    name: "Washing Machine",
    shortName: "Washing",
    description:
      "Reliable washing machine repair, installation and deep cleaning.",
    icon: WashingMachine,
    services: [
      {
        name: "Washing Machine Repair & Fault Diagnosis",
        price: "Available",
        available: true,
      },
      { name: "Visiting Charge", price: "₹199" },
      { name: "Installation", price: "₹450" },
      { name: "Deep Clean Service", price: "₹500" },
    ],
  },
  {
    id: "refrigerator",
    number: "04",
    name: "Refrigerator",
    shortName: "Fridge",
    description:
      "Professional refrigerator repair and cleaning for single-door and double-door models.",
    icon: Refrigerator,
    services: [
      {
        name: "Refrigerator Repair & Fault Diagnosis",
        price: "Available",
        available: true,
      },
      { name: "Single Door Cleaning", price: "₹350" },
      { name: "Double Door Cleaning", price: "₹450" },
    ],
  },
  {
    id: "geyser",
    number: "05",
    name: "Geyser / Water Heater",
    shortName: "Geyser",
    description:
      "Water heater repair, inspection and deep cleaning services.",
    icon: Droplets,
    services: [
      {
        name: "Geyser Repair & Fault Diagnosis",
        price: "Available",
        available: true,
      },
      { name: "Visiting Charge", price: "₹199" },
      { name: "Deep Clean", price: "₹460" },
    ],
  },
];

const container: CSSProperties = {
  width: "min(1160px, calc(100% - 40px))",
  margin: "0 auto",
};

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        marginBottom: 17,
        color: C.muted,
        fontSize: 10,
        fontWeight: 850,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
      }}
    >
      <span style={{ width: 22, height: 2, background: C.black }} />
      {children}
    </div>
  );
}

function PriceRow({ service }: { service: Service }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        padding: "14px 0",
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            color: C.dark,
            fontSize: 12,
            fontWeight: 700,
            lineHeight: 1.55,
          }}
        >
          {service.name}
        </div>

        {service.description && (
          <div style={{ color: C.muted, fontSize: 10, marginTop: 4 }}>
            {service.description}
          </div>
        )}
      </div>

      <div
        style={{
          flexShrink: 0,
          color: service.available ? "#555555" : C.black,
          fontSize: service.available ? 10 : 13,
          fontWeight: 900,
          textAlign: "right",
          whiteSpace: "nowrap",
          paddingTop: 1,
        }}
      >
        {service.price}
      </div>
    </div>
  );
}

function ApplianceCard({ appliance }: { appliance: Appliance }) {
  const Icon = appliance.icon;

  return (
    <article
      id={appliance.id}
      style={{
        display: "flex",
        flexDirection: "column",
        background: C.white,
        border: `1px solid ${C.border}`,
        borderRadius: 12,
        overflow: "hidden",
        minWidth: 0,
        transition: "transform 180ms ease, box-shadow 180ms ease",
      }}
    >
      <div
        style={{
          padding: "23px 23px 19px",
          background: "#fafafa",
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 47,
              height: 47,
              display: "grid",
              placeItems: "center",
              color: C.white,
              background: C.black,
              borderRadius: 9,
            }}
          >
            <Icon size={22} strokeWidth={1.7} />
          </div>

          <span
            style={{
              color: "#aaaaaa",
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: "0.1em",
            }}
          >
            {appliance.number}
          </span>
        </div>

        <h3
          style={{
            margin: "20px 0 7px",
            color: C.black,
            fontSize: 21,
            fontWeight: 900,
            letterSpacing: "-0.045em",
          }}
        >
          {appliance.name}
        </h3>

        <p
          style={{
            margin: 0,
            maxWidth: 330,
            color: C.muted,
            fontSize: 11,
            lineHeight: 1.8,
          }}
        >
          {appliance.description}
        </p>
      </div>

      <div style={{ padding: "5px 23px 20px", flex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "13px 0 5px",
            color: "#999999",
            fontSize: 9,
            fontWeight: 850,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <span>Service description</span>
          <span>Rate</span>
        </div>

        {appliance.services.map((service) => (
          <PriceRow key={service.name} service={service} />
        ))}

        {appliance.note && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              marginTop: 15,
              padding: 12,
              background: "#f5f5f5",
              borderRadius: 7,
            }}
          >
            <CheckCircle2
              size={14}
              color="#555555"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <span style={{ color: "#666666", fontSize: 10, lineHeight: 1.7 }}>
              {appliance.note}
            </span>
          </div>
        )}
      </div>

      <div style={{ padding: "0 23px 23px" }}>
        <Link
          to={`/request-service?appliance=${encodeURIComponent(appliance.id)}`}
          style={{
            minHeight: 45,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 9,
            background: C.black,
            color: C.white,
            borderRadius: 7,
            textDecoration: "none",
            fontSize: 11,
            fontWeight: 800,
          }}
        >
          Book {appliance.shortName} Service
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}

export default function ServicePriceCatalog() {
  return (
    <section
      id="service-catalog"
      style={{
        width: "100%",
        padding: "clamp(55px, 7vw, 85px) 0",
        background: C.background,
        color: C.black,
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
            gap: 20,
            marginBottom: 38,
          }}
        >
          <div style={{ maxWidth: 570 }}>
            <SectionLabel>Our service catalogue</SectionLabel>

            <h2
              style={{
                margin: 0,
                fontSize: "clamp(29px, 4.5vw, 45px)",
                lineHeight: 1.12,
                fontWeight: 950,
                letterSpacing: "-0.055em",
              }}
            >
              Everything your home needs.
            </h2>

            <p
              style={{
                margin: "13px 0 0",
                color: C.muted,
                fontSize: 13,
                lineHeight: 1.8,
              }}
            >
              Browse our appliance-wise services and their standard charges.
            </p>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "11px 14px",
              background: C.white,
              border: `1px solid ${C.border}`,
              borderRadius: 6,
              color: "#555555",
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            <IndianRupee size={14} />
            Prices in INR
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 310px), 1fr))",
            gap: 19,
            alignItems: "stretch",
          }}
        >
          {appliances.map((appliance) => (
            <ApplianceCard key={appliance.id} appliance={appliance} />
          ))}
        </div>
      </div>
    </section>
  );
}
