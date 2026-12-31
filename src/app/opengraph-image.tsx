import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ho jao online — Web Development by Brij Singla";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: "72px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Dot grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.09) 1.2px, transparent 1.2px)",
            backgroundSize: "32px 32px",
            display: "flex",
          }}
        />

        {/* Ghost background word */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontSize: 340,
              fontWeight: 800,
              color: "#ffffff",
              opacity: 0.04,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              lineHeight: 1,
              display: "flex",
            }}
          >
            ONLINE
          </span>
        </div>

        {/* Viewfinder corner brackets */}
        {[
          { top: 40, left: 40, borderTop: true, borderLeft: true },
          { top: 40, right: 40, borderTop: true, borderRight: true },
          { bottom: 40, left: 40, borderBottom: true, borderLeft: true },
          { bottom: 40, right: 40, borderBottom: true, borderRight: true },
        ].map((pos, i) => {
          const style: React.CSSProperties = {
            position: "absolute",
            width: 44,
            height: 44,
            display: "flex",
          };
          if (pos.top !== undefined) style.top = pos.top;
          if (pos.left !== undefined) style.left = pos.left;
          if (pos.right !== undefined) style.right = pos.right;
          if (pos.bottom !== undefined) style.bottom = pos.bottom;
          if (pos.borderTop) style.borderTop = "2px solid #ffffff";
          if (pos.borderLeft) style.borderLeft = "2px solid #ffffff";
          if (pos.borderRight) style.borderRight = "2px solid #ffffff";
          if (pos.borderBottom) style.borderBottom = "2px solid #ffffff";
          return <div key={i} style={style} />;
        })}

        {/* Top row — wordmark + live readout */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 2,
              fontSize: 36,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.03em",
            }}
          >
            <span>ho jao online</span>
            <span style={{ color: "#ffffff" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 15,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#ffffff",
                display: "flex",
              }}
            />
            <span>Rec · Portfolio</span>
          </div>
        </div>

        {/* Center — big headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.65)",
              display: "flex",
            }}
          >
            Freelance Full-Stack Developer, India · 8+ years
          </div>
          <div
            style={{
              fontSize: 148,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Building</span>
            <span style={{ display: "flex", alignItems: "baseline" }}>
              websites
              <span style={{ color: "#ffffff" }}>.</span>
            </span>
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.85)",
              maxWidth: 820,
              display: "flex",
            }}
          >
            Full-stack web development for founders and businesses. React, Next.js, Node.js.
          </div>
        </div>

        {/* Bottom — tech stack + URL */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 20,
              fontSize: 18,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            <span>React</span>
            <span>/</span>
            <span>Next.js</span>
            <span>/</span>
            <span>TypeScript</span>
            <span>/</span>
            <span>Node.js</span>
            <span>/</span>
            <span>Supabase</span>
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#ffffff",
              letterSpacing: "0.06em",
              display: "flex",
            }}
          >
            brijsingla.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
