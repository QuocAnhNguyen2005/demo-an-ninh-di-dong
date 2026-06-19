import React, { useState, useEffect } from "react";
import { MapPin, ZoomIn, ZoomOut, Compass, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Point {
  lat: number;
  lng: number;
  label: string;
  type: "home" | "tweet" | "mention" | "crisis";
  confidence?: number;
  details?: string;
}

interface MapVisualizerProps {
  points: Point[];
  selectedZoom?: "world" | "hanoi" | "belfast" | "usa";
}

export default function MapVisualizer({ points, selectedZoom = "world" }: MapVisualizerProps) {
  const [zoomMode, setZoomMode] = useState<"world" | "hanoi" | "belfast" | "usa">(selectedZoom);
  const [hoveredPoint, setHoveredPoint] = useState<Point | null>(null);

  useEffect(() => {
    setZoomMode(selectedZoom);
  }, [selectedZoom]);

  // Map limits definitions
  const bounds = {
    world: { minLng: -180, maxLng: 180, minLat: -90, maxLat: 90, title: "Bản Đồ Toàn Cầu (World Mercator)" },
    hanoi: { minLng: 105.70, maxLng: 105.95, minLat: 20.92, maxLat: 21.08, title: "Zoom: Hà Nội, Việt Nam" },
    belfast: { minLng: -6.05, maxLng: -5.85, minLat: 54.52, maxLat: 54.68, title: "Zoom: Belfast, Northern Ireland" },
    usa: { minLng: -125.0, maxLng: -67.0, minLat: 24.0, maxLat: 49.5, title: "Zoom: Hợp Chủng Quốc Hoa Kỳ (USA)" }
  };

  const activeBounds = bounds[zoomMode] || bounds.world;

  // Coordinate projection mapping to percentage coordinate
  const projectCoords = (lat: number, lng: number) => {
    const { minLng, maxLng, minLat, maxLat } = activeBounds;
    // Handle wrap-arounds or clamping
    const clampedLng = Math.max(minLng, Math.min(maxLng, lng));
    const clampedLat = Math.max(minLat, Math.min(maxLat, lat));

    const x = ((clampedLng - minLng) / (maxLng - minLng)) * 100;
    const y = (1 - (clampedLat - minLat) / (maxLat - minLat)) * 100; // Invert for SVG viewport

    return { x, y, outOfBounds: lng < minLng || lng > maxLng || lat < minLat || lat > maxLat };
  };

  // Minimalist outlines simulation inside the SVG for geographical realism
  const renderBackgroundLandscapes = () => {
    if (zoomMode === "world") {
      return (
        <>
          {/* North America */}
          <path d="M 12 20 Q 15 15 22 25 T 32 35 T 25 55 T 15 45 Z" fill="rgba(24, 24, 27, 0.05)" stroke="rgba(26, 26, 26, 0.15)" />
          {/* South America */}
          <path d="M 28 58 Q 33 65 31 82 T 26 90 T 22 75 Z" fill="rgba(24, 24, 27, 0.05)" stroke="rgba(26, 26, 26, 0.15)" />
          {/* Eurasia */}
          <path d="M 45 22 Q 55 18 70 20 T 85 28 T 88 45 T 75 52 T 55 45 Z" fill="rgba(24, 24, 27, 0.05)" stroke="rgba(26, 26, 26, 0.15)" />
          {/* Africa */}
          <path d="M 46 48 Q 58 46 62 60 T 55 80 T 48 70 Z" fill="rgba(24, 24, 27, 0.05)" stroke="rgba(26, 26, 26, 0.15)" />
          {/* Australia */}
          <path d="M 78 72 Q 85 70 88 80 T 80 85 Z" fill="rgba(24, 24, 27, 0.05)" stroke="rgba(26, 26, 26, 0.15)" />
        </>
      );
    }
    if (zoomMode === "hanoi") {
      return (
        <>
          {/* West Lake */}
          <ellipse cx="64" cy="38" rx="8" ry="6" fill="rgba(26, 26, 26, 0.08)" stroke="rgba(26, 26, 26, 0.3)" strokeWidth="0.5" />
          <text x="64" y="39" className="text-[2px] font-sans font-bold fill-black/60 text-center select-none" textAnchor="middle">Hồ Tây</text>
          {/* Hoan Kiem Lake */}
          <ellipse cx="70" cy="52" rx="3" ry="1.5" fill="rgba(26, 26, 26, 0.08)" stroke="rgba(26, 26, 26, 0.3)" strokeWidth="0.5" />
          <text x="70" y="52.5" className="text-[1.5px] font-sans font-bold fill-black/60 select-none" textAnchor="middle">Hồ Gươm</text>
          {/* Red River */}
          <path d="M 20 10 Q 40 25 68 46 T 95 85" fill="none" stroke="rgba(26, 26, 26, 0.12)" strokeWidth="2.5" />
          <text x="45" y="27" className="text-[2px] font-sans fill-black/40 italic font-medium select-none transform rotate-12">Sông Hồng</text>
          {/* Districts annotations */}
          <text x="35" y="48" className="text-[3px] font-sans fill-black/40 font-bold select-none">Cầu Giấy</text>
          <text x="50" y="78" className="text-[3px] font-sans fill-black/40 font-bold select-none">Thanh Xuân</text>
          <text x="25" y="85" className="text-[3px] font-sans fill-black/40 font-bold select-none">Hà Đông</text>
          <text x="75" y="65" className="text-[3px] font-sans fill-black/40 font-bold select-none">Hai Bà Trưng</text>
        </>
      );
    }
    if (zoomMode === "belfast") {
      return (
        <>
          {/* Belfast Lough / River Lagan */}
          <path d="M 90 10 Q 75 35 60 52 T 40 90" fill="none" stroke="rgba(26, 26, 26, 0.12)" strokeWidth="3" />
          <text x="75" y="32" className="text-[2.2px] font-sans fill-black/40 italic select-none">Belfast Lough</text>
          <text x="55" y="62" className="text-[2.2px] font-sans fill-black/40 select-none">River Lagan</text>
          {/* Landmarks annotation */}
          <text x="45" y="45" className="text-[2.5px] font-sans fill-black/40 select-none">City Centre</text>
          <text x="32" y="72" className="text-[2.5px] font-sans fill-black/40 select-none">Queen's University</text>
        </>
      );
    }
    if (zoomMode === "usa") {
      return (
        <>
          {/* Seattle area */}
          <ellipse cx="15" cy="21" rx="2" ry="1.5" fill="none" stroke="rgba(26, 26, 26, 0.15)" />
          {/* Great Lakes */}
          <ellipse cx="78" cy="30" rx="3" ry="2.2" fill="rgba(26, 26, 26, 0.08)" stroke="none" />
          <ellipse cx="85" cy="32" rx="4" ry="2" fill="rgba(26, 26, 26, 0.08)" stroke="none" />
          {/* Regions annotation */}
          <text x="18" y="25" className="text-[2.5px] font-sans fill-black/40 select-none">West Coast</text>
          <text x="82" y="48" className="text-[2.5px] font-sans fill-black/40 select-none">East Coast</text>
          <text x="50" y="38" className="text-[2.5px] font-sans fill-black/40 select-none">Central Midwest</text>
        </>
      );
    }
    return null;
  };

  return (
    <div className="relative bg-[#FAF8F5] border border-[#1A1A1A]/20 rounded-none overflow-hidden p-0.5 flex flex-col h-full min-h-[380px] shadow-sm">
      {/* Map Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 bg-[#FAF8F5] border-b border-[#1A1A1A]/10 shrink-0 select-none gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Compass className="w-4 h-4 text-black shrink-0 animate-spin-slow" />
          <span className="font-serif font-bold text-xs uppercase text-black tracking-wider truncate">
            {activeBounds.title}
          </span>
        </div>
        <div className="flex items-center gap-1 bg-[#F1EFEA] p-1 border border-[#1A1A1A]/10 rounded-none shrink-0">
          {(["world", "usa", "belfast", "hanoi"] as const).map((m) => {
            const isActive = zoomMode === m;
            return (
              <button
                key={m}
                onClick={() => setZoomMode(m)}
                className={`px-3 py-1.5 text-[9px] uppercase tracking-wider font-mono font-bold rounded-none transition-all duration-200 relative cursor-pointer ${
                  isActive
                    ? "bg-black text-white"
                    : "text-black/60 hover:text-black hover:bg-black/5"
                }`}
              >
                {m === "world" ? "Global" : m}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map Stage */}
      <div className="relative flex-1 bg-white overflow-hidden min-h-0">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-zinc-100 font-sans cursor-crosshair select-none"
          preserveAspectRatio="none"
        >
          {/* Coordinates Gridlines */}
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((grid) => (
            <React.Fragment key={grid}>
              <line
                x1={grid}
                y1="0"
                x2={grid}
                y2="100"
                stroke="rgba(0,0,0,0.03)"
                strokeWidth="0.1"
                strokeDasharray="1,1"
              />
              <line
                x1="0"
                y1={grid}
                x2="100"
                y2={grid}
                stroke="rgba(0,0,0,0.03)"
                strokeWidth="0.1"
                strokeDasharray="1,1"
              />
            </React.Fragment>
          ))}

          {/* Render Background Landscapes */}
          {renderBackgroundLandscapes()}

          {/* Render Inferred Points */}
          {points.map((pt, idx) => {
            const projected = projectCoords(pt.lat, pt.lng);
            if (projected.outOfBounds) return null;

            // Decide marker coloring based on category
            let color = "fill-neutral-900";
            let ringColor = "stroke-neutral-800";
            if (pt.type === "home") {
              color = "fill-black";
              ringColor = "stroke-neutral-800";
            } else if (pt.type === "mention") {
              color = "fill-neutral-800";
              ringColor = "stroke-neutral-600";
            } else if (pt.type === "crisis") {
              color = "fill-red-600";
              ringColor = "stroke-red-500";
            }

            return (
              <motion.g
                key={`${pt.label}-${idx}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: idx * 0.03 }}
                transform={`translate(${projected.x}, ${projected.y})`}
                onMouseEnter={() => setHoveredPoint(pt)}
                onMouseLeave={() => setHoveredPoint(null)}
                className="cursor-pointer group"
              >
                {/* Outer dynamic breathing pulse ring */}
                <circle
                  r="2.5"
                  className={`animate-ping opacity-30 fill-none stroke-[0.3] ${ringColor}`}
                />
                {/* Secondary core ring */}
                <circle
                  r="1.5"
                  fill="none"
                  className={`stroke-[0.3] ${ringColor}`}
                />
                {/* Center marker point */}
                <circle
                  r="0.8"
                  className={`${color} hover:r-1.2 transition-all duration-150`}
                />
                {/* Inlaid Label */}
                <text
                  y="-1.8"
                  className="text-[2.2px] font-sans font-bold stroke-white stroke-3 fill-black drop-shadow-sm select-none"
                  textAnchor="middle"
                >
                  {pt.label}
                </text>
              </motion.g>
            );
          })}
        </svg>

        {/* Hover Coordinate Label Info Overlay */}
        <AnimatePresence>
          {hoveredPoint ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="absolute bottom-3 left-3 right-3 bg-black text-white px-4 py-3.5 rounded-none shadow-xl flex items-start gap-3 text-xs border border-white/10 z-50"
            >
              <div className="bg-white/15 p-2 rounded-none shrink-0 text-white mt-0.5">
                <MapPin className="w-4 h-4 text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold uppercase tracking-[0.2em] text-white/50 text-[9px]">
                    {hoveredPoint.type === "home"
                      ? "Home Residence Target"
                      : hoveredPoint.type === "tweet"
                      ? "Tweeting Location origin"
                      : hoveredPoint.type === "crisis"
                      ? "Early warning CDE event"
                      : "Tweet Content Mention"}
                  </span>
                  {hoveredPoint.confidence !== undefined && (
                    <span className="text-[9px] font-mono font-bold text-white bg-white/20 px-2 py-0.5 rounded-none border border-white/10">
                      CONFIDENCE: {Math.round(hoveredPoint.confidence * 100)}%
                    </span>
                  )}
                </div>
                <h4 className="font-serif font-bold text-sm text-white mt-1 uppercase tracking-wide">{hoveredPoint.label}</h4>
                <p className="text-[11px] text-neutral-300 leading-relaxed mt-1 font-light italic font-sans">
                  {hoveredPoint.details || `Coordinates: ${hoveredPoint.lat.toFixed(4)}°, ${hoveredPoint.lng.toFixed(4)}°`}
                </p>
                <div className="text-[10px] text-neutral-400 font-mono mt-2 pt-1 border-t border-white/5 flex gap-4">
                  <span>LAT: {hoveredPoint.lat.toFixed(5)}</span>
                  <span>LNG: {hoveredPoint.lng.toFixed(5)}</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="absolute bottom-3 left-3 bg-[#F1EFEA] border border-[#1A1A1A]/15 px-3 py-1.5 rounded-none shadow-sm text-[10px] font-mono font-bold text-black flex items-center gap-2">
              <Navigation className="w-3 h-3 text-black/60 rotate-45 animate-pulse" /> HOVER PINS FOR GIS SUMMARY
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Legend Block */}
      <div className="px-4 py-3 bg-[#F1EFEA] border-t border-[#1A1A1A]/15 rounded-none flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0 text-[10px] font-mono font-bold text-[#1A1A1A]/70 uppercase">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-black border border-[#1A1A1A]/20" />
          <span>Home Residence</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-neutral-800 border border-[#1A1A1A]/20" />
          <span>Origin Tweet Location</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-neutral-600 border border-[#1A1A1A]/20" />
          <span>Text Mentions</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-red-600 border border-white animate-pulse" />
          <span>TEDAS Shock Wave</span>
        </div>
      </div>
    </div>
  );
}
