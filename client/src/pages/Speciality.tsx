
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  CheckCircle2,
  Star,
  Users,
  MapPin,
} from "lucide-react";

const stats = [
  {
    id: "completed",
    value: 500,
    suffix: "+",
    label: "Services Completed",
    icon: CheckCircle2,
  },
  {
    id: "rating",
    value: 4.8,
    suffix: "/5",
    label: "Customer Rating",
    icon: Star,
    decimal: true,
  },
  {
    id: "technicians",
    value: 10,
    suffix: "+",
    label: "Expert Technicians",
    icon: Users,
  },
  {
    id: "cities",
    value: 3,
    suffix: "",
    label: "Cities Served",
    icon: MapPin,
  },
];

const container: CSSProperties = {
  width: "min(1160px, calc(100% - 40px))",
  margin: "0 auto",
};

export default function Speciality() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    const targets = stats.map((item) => item.value);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setCounts(targets);
      return;
    }

    const duration = 2000;
    const start = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 4);

      setCounts(
        targets.map((target) =>
          Number((target * eased).toFixed(1))
        )
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [visible]);

  return (
   <section
  id="why-us"
  ref={sectionRef}
  aria-label="StarVolt service achievements"
  style={{
    position: "relative",
    overflow: "hidden",
    background: "#F7F7F5",
    color: "#000000",
    padding: "clamp(48px, 7vw, 82px) 0",
  }}
>
      <style>{`
        @keyframes statReveal {
          0% {
            opacity: 0;
            transform: translateY(35px) scale(.94);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes statFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes statShimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        @keyframes statStar {
          0%, 100% {
            opacity: .6;
            transform: scale(.85);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        .stat-card {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: #000000;
          border: 1px solid #222222;
          border-radius: 13px;
          padding: 32px 14px;
          text-align: center;
          opacity: 0;
          transform: translateY(30px);
          box-shadow: 0 8px 25px #00000012;
          transition:
            transform .4s ease,
            background .4s ease,
            border-color .4s ease,
            box-shadow .4s ease;
        }

        .stat-card.stat-show {
          animation: statReveal .8s cubic-bezier(.2,.8,.2,1) both;
        }

        .stat-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background: linear-gradient(
            110deg,
            transparent 20%,
            #ffffff08 45%,
            #ffffff25 50%,
            #ffffff08 55%,
            transparent 80%
          );
          background-size: 200% 100%;
          opacity: 0;
        }

        .stat-card.stat-show::before {
          opacity: 1;
          animation: statShimmer 2.5s ease-in-out 1.2s both;
        }

        .stat-card:hover {
          transform: translateY(-9px) !important;
          background: #111111;
          border-color: #777777;
          box-shadow: 0 18px 40px #00000025;
        }

        .stat-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 21px;
          color: #ffffff;
          animation: statFloat 3.5s ease-in-out infinite;
        }

        .stat-card:nth-child(2) .stat-icon {
          animation-delay: .4s;
        }

        .stat-card:nth-child(3) .stat-icon {
          animation-delay: .8s;
        }

        .stat-card:nth-child(4) .stat-icon {
          animation-delay: 1.2s;
        }

        .stat-number {
          font-size: clamp(35px, 4.5vw, 49px);
          font-weight: 950;
          line-height: 1;
          letter-spacing: -.055em;
          font-variant-numeric: tabular-nums;
          color: #ffffff;
          text-shadow: 0 0 25px #ffffff20;
        }

        .stat-label {
          margin-top: 15px;
          color: #cccccc;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.5;
        }

        .stat-stars {
          display: flex;
          justify-content: center;
          gap: 5px;
          margin-top: 13px;
        }

        .stat-stars svg {
          animation: statStar 1.8s ease-in-out infinite;
        }

        .stat-stars svg:nth-child(2) {
          animation-delay: .15s;
        }

        .stat-stars svg:nth-child(3) {
          animation-delay: .3s;
        }

        .stat-stars svg:nth-child(4) {
          animation-delay: .45s;
        }

        .stat-stars svg:nth-child(5) {
          animation-delay: .6s;
        }

        @media (max-width: 600px) {
          .stat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px !important;
          }

          .stat-card {
            padding: 26px 8px !important;
            border-radius: 10px !important;
          }

          .stat-number {
            font-size: clamp(32px, 8vw, 40px) !important;
          }

          .stat-label {
            font-size: 11px !important;
            margin-top: 12px !important;
          }

          .stat-icon {
            margin-bottom: 17px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .stat-card,
          .stat-card.stat-show,
          .stat-card::before,
          .stat-icon,
          .stat-stars svg {
            animation: none !important;
            transition: none !important;
          }

          .stat-card {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div style={container}>
        <div
          className="stat-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 17,
          }}
        >
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className={`stat-card ${visible ? "stat-show" : ""}`}
                style={{
                  animationDelay: `${index * 160}ms`,
                }}
              >
                <div className="stat-icon">
                  <Icon
                    size={30}
                    strokeWidth={1.8}
                    fill={item.id === "rating" ? "#ffffff" : "none"}
                  />
                </div>

                <div className="stat-number">
                  {item.decimal
                    ? counts[index].toFixed(1)
                    : Math.round(counts[index]).toLocaleString("en-IN")}
                  {item.suffix}
                </div>

                <div className="stat-label">
                  {item.label}
                </div>

                {item.id === "rating" && (
                  <div
                    className="stat-stars"
                    aria-label="4.8 out of 5 stars"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={13}
                        color="#ffffff"
                        fill={star <= 4 ? "#ffffff" : "none"}
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
