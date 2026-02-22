import { useEffect, useId, useRef, useState } from "react";

// Noise texture — exact same asset that liquid-glass-react uses as displacement source
const DM =
  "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";

interface PillSize { w: number; h: number }

function LiquidGlassPill({
  children,
  height = 82,
}: {
  children: React.ReactNode;
  height?: number;
}) {
  const rawId = useId();
  const filterId = `lg${rawId.replace(/:/g, "")}`;
  const pillRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<PillSize>({ w: 1369, h: height });

  useEffect(() => {
    if (!pillRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setSize({ w: Math.round(entry.contentRect.width), h: Math.round(entry.contentRect.height) });
    });
    ro.observe(pillRef.current);
    return () => ro.disconnect();
  }, []);

  const s = 58; // displacement scale

  return (
    <div
      ref={pillRef}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 999,
        height,
        boxShadow: "0 12px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.12)",
      }}
    >
      {/* SVG filter definition — sized to match the pill so feImage tiles correctly */}
      <svg
        aria-hidden
        style={{ position: "absolute", width: size.w, height: size.h, pointerEvents: "none", zIndex: 0 }}
      >
        <defs>
          <filter id={filterId} x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
            {/* Noise texture used as refractive displacement source */}
            <feImage
              x="0" y="0" width="100%" height="100%"
              result="DISPLACEMENT_MAP"
              href={`data:image/jpeg;base64,${DM}`}
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Edge intensity from texture luminance */}
            <feColorMatrix in="DISPLACEMENT_MAP" type="matrix"
              values="0.3 0.3 0.3 0 0  0.3 0.3 0.3 0 0  0.3 0.3 0.3 0 0  0 0 0 1 0"
              result="EDGE_INTENSITY" />
            <feComponentTransfer in="EDGE_INTENSITY" result="EDGE_MASK">
              <feFuncA type="discrete" tableValues="0 0.1 1" />
            </feComponentTransfer>
            {/* Clean centre */}
            <feOffset in="SourceGraphic" dx="0" dy="0" result="CENTER_ORIGINAL" />
            {/* Red channel displaced */}
            <feDisplacementMap in="SourceGraphic" in2="DISPLACEMENT_MAP"
              scale={-s} xChannelSelector="R" yChannelSelector="B" result="RED_DISPLACED" />
            <feColorMatrix in="RED_DISPLACED" type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="RED_CHANNEL" />
            {/* Green channel — slightly more displacement → chromatic fringe */}
            <feDisplacementMap in="SourceGraphic" in2="DISPLACEMENT_MAP"
              scale={-(s * 1.1)} xChannelSelector="R" yChannelSelector="B" result="GREEN_DISPLACED" />
            <feColorMatrix in="GREEN_DISPLACED" type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="GREEN_CHANNEL" />
            {/* Blue channel — most displacement */}
            <feDisplacementMap in="SourceGraphic" in2="DISPLACEMENT_MAP"
              scale={-(s * 1.2)} xChannelSelector="R" yChannelSelector="B" result="BLUE_DISPLACED" />
            <feColorMatrix in="BLUE_DISPLACED" type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="BLUE_CHANNEL" />
            {/* Recombine RGB */}
            <feBlend in="GREEN_CHANNEL"  in2="BLUE_CHANNEL" mode="screen" result="GB_COMBINED" />
            <feBlend in="RED_CHANNEL"    in2="GB_COMBINED"  mode="screen" result="RGB_COMBINED" />
            {/* Soft blur on aberrated area */}
            <feGaussianBlur in="RGB_COMBINED" stdDeviation="0.3" result="ABERRATED_BLURRED" />
            {/* Only apply aberration at edges */}
            <feComposite in="ABERRATED_BLURRED" in2="EDGE_MASK" operator="in" result="EDGE_ABERRATION" />
            {/* Invert mask for centre */}
            <feComponentTransfer in="EDGE_MASK" result="INVERTED_MASK">
              <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feComposite in="CENTER_ORIGINAL" in2="INVERTED_MASK" operator="in" result="CENTER_CLEAN" />
            {/* Final compose */}
            <feComposite in="EDGE_ABERRATION" in2="CENTER_CLEAN" operator="over" />
          </filter>
        </defs>
      </svg>

      {/* Glass layer: displacement refraction + backdrop blur */}
      <span style={{
        position: "absolute", inset: 0,
        filter: `url("#${filterId}")`,
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
        zIndex: 1,
      }} />

      {/* Dark tint overlay */}
      <span style={{
        position: "absolute", inset: 0,
        background: "rgba(11,18,32,0.42)",
        zIndex: 2,
      }} />

      {/* Content — above all glass layers */}
      <div style={{ position: "relative", zIndex: 3, height: "100%" }}>
        {children}
      </div>
    </div>
  );
}

export default function Header() {
  const navItems = ["آکادمی", "محصولات", "پروژه ها", "درباره ما", "تماس با ما"];

  return (
    <header
      className="fixed top-0 z-50 pointer-events-none"
      style={{ left: 0, right: 0 }}
    >
      <div
        className="pointer-events-none"
        style={{ maxWidth: 1440, margin: "0 auto", padding: "16px 28px 0" }}
      >
        <LiquidGlassPill height={82}>
          <div
            className="pointer-events-auto"
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 28px",
            }}
          >
            {/* Logo — right in RTL */}
            <div style={{ width: 52, height: 52, flexShrink: 0 }}>
              <img
                src="/logo/Toloo-logo.png"
                alt="Toloo"
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
              />
            </div>

            {/* Nav */}
            <nav style={{ display: "flex", alignItems: "center", gap: 32 }}>
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-kalameh"
                  style={{
                    fontSize: 16,
                    whiteSpace: "nowrap",
                    color: "#E5E7EB",
                    textDecoration: "none",
                    fontWeight: 400,
                    textShadow: "0 1px 8px rgba(0,0,0,0.6)",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#93C5FD")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#E5E7EB")}
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* CTA — left in RTL */}
            <button
              className="font-kalameh font-medium"
              style={{
                fontSize: 14,
                borderRadius: 99,
                height: 46,
                padding: "0 24px",
                background: "#3B82F6",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                flexShrink: 0,
                boxShadow: "0 2px 12px rgba(59,130,246,0.35)",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#60A5FA")}
              onMouseLeave={e => (e.currentTarget.style.background = "#3B82F6")}
            >
              ثبت سفارش
            </button>
          </div>
        </LiquidGlassPill>
      </div>
    </header>
  );
}
