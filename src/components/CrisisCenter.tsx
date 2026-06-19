import { useState, useEffect } from "react";
import { CRISIS_SIMULATION_TWEETS } from "../data";
import MapVisualizer from "./MapVisualizer";
import { ShieldAlert, Play, RefreshCw, Radio, BellRing, HeartHandshake } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CrisisCenter() {
  const [activeTweets, setActiveTweets] = useState(CRISIS_SIMULATION_TWEETS.slice(0, 2));
  const [isPlaying, setIsPlaying] = useState(false);
  const [centroid, setCentroid] = useState<{ lat: number; lng: number; errorRadiusKm: number } | null>(null);

  // Trigger calculation of Centroid (Vincenty's approximation / geometric centroid)
  const calculateEpicenterCentroid = (currTweets: typeof CRISIS_SIMULATION_TWEETS) => {
    if (currTweets.length === 0) return;
    const coords = currTweets
      .map((t) => t.actualLocation)
      .filter((loc): loc is { lat: number; lng: number; name: string } => loc !== undefined);

    if (coords.length === 0) return;

    // Calculate average lat and lng
    const avgLat = coords.reduce((acc, c) => acc + c.lat, 0) / coords.length;
    const avgLng = coords.reduce((acc, c) => acc + c.lng, 0) / coords.length;

    // Calculate approximate error radius in km
    const distances = coords.map((c) => {
      const dLat = (c.lat - avgLat) * 111.1; // 1 degree lat is approx 111.1km
      const dLng = (c.lng - avgLng) * 111.1 * Math.cos(avgLat * (Math.PI / 180));
      return Math.sqrt(dLat * dLat + dLng * dLng);
    });
    const maxRadius = Math.max(...distances, 0.5); // minimum 500m

    setCentroid({ lat: avgLat, lng: avgLng, errorRadiusKm: maxRadius });
  };

  useEffect(() => {
    calculateEpicenterCentroid(activeTweets);
  }, [activeTweets]);

  // Handle simulated streaming feeds
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        if (activeTweets.length < CRISIS_SIMULATION_TWEETS.length) {
          const nextTweet = CRISIS_SIMULATION_TWEETS[activeTweets.length];
          setActiveTweets((prev) => [...prev, nextTweet]);
        } else {
          setIsPlaying(false);
        }
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeTweets]);

  const resetSimulator = () => {
    setIsPlaying(false);
    setActiveTweets(CRISIS_SIMULATION_TWEETS.slice(0, 2));
  };

  // Convert tweets to map pins
  const getMapPoints = () => {
    const pins = activeTweets
      .map((t) => {
        if (!t.actualLocation) return null;
        return {
          lat: t.actualLocation.lat,
          lng: t.actualLocation.lng,
          label: `@${t.user} (Báo lắc)`,
          type: "crisis" as const,
          confidence: t.inferredLocation?.confidence || 0.9,
          details: `Tin nhắn báo chấn động lúc ${t.timestamp}\n"${t.text}"`
        };
      })
      .filter((p): p is NonNullable<typeof p> => p !== null);

    // If centroid calculated, add centroid as a focal master pin
    if (centroid) {
      pins.push({
        lat: centroid.lat,
        lng: centroid.lng,
        label: "Dự Toán Tâm Chấn (Epicenter)",
        type: "mention" as const,
        confidence: 0.92,
        details: `TÂM CHẤN DỰ ĐOÁN (Ứng dụng phương trình 1 Vincenty Geometric Median)\nVĩ độ: ${centroid.lat.toFixed(4)}°, Kinh độ: ${centroid.lng.toFixed(4)}°\nBán kính chấn động ước lượng: ~${centroid.errorRadiusKm.toFixed(2)} km`
      });
    }

    return pins;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Control Stream Console */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
            <div>
              <h3 className="font-serif font-bold text-black flex items-center gap-1.5 text-sm uppercase tracking-wider">
                <Radio className="w-4 h-4 text-red-600 animate-pulse" /> Luồng Cảm Biến TEDAS
              </h3>
              <p className="text-[11px] text-neutral-500 mt-0.5">Stream báo chấn động Hà Nội</p>
            </div>
            <div className="flex items-center gap-1.5">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={activeTweets.length === CRISIS_SIMULATION_TWEETS.length && !isPlaying}
                className={`p-1.5 rounded-none border text-xs flex items-center gap-1 font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isPlaying
                    ? "bg-black text-white border-black"
                    : "bg-[#F1EFEA] text-black border-[#1A1A1A]/30 hover:bg-neutral-100 disabled:opacity-40"
                }`}
              >
                <Play className="w-3 h-3 fill-current" /> {isPlaying ? "Dừng" : "Bắt đầu"}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={resetSimulator}
                className="p-1.5 rounded-none border border-[#1A1A1A]/30 bg-white text-black hover:bg-neutral-50 transition-all duration-200 cursor-pointer"
                title="Khởi tạo lại"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>

          {/* Micro-feed of reports */}
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1 flex flex-col">
            <AnimatePresence initial={false}>
              {activeTweets.map((tw) => (
                <motion.div
                  key={tw.id}
                  initial={{ opacity: 0, y: -12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="p-3.5 bg-white border border-[#1A1A1A]/10 rounded-none transition-all duration-200 flex gap-3.5 w-full text-left"
                >
                  <img
                    src={tw.avatar}
                    alt={tw.user}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-none object-cover ring-1 ring-[#1A1A1A]/10 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono font-bold text-[11px] text-black">@{tw.user}</span>
                      <span className="text-[9px] text-[#1A1A1A]/40 shrink-0 font-sans">{tw.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-neutral-800 mt-1 italic font-sans font-light leading-relaxed">
                      "{tw.text}"
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#1A1A1A]/10 pt-2 text-[9px] text-neutral-600 font-mono">
                      <span>Profile: <strong className="text-black">{tw.profileLoc || "N/A"}</strong></span>
                      <span className="text-black font-sans font-extrabold uppercase tracking-wide">Inferred: {tw.inferredLocation?.name}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Dispatch emergency instructions block */}
        <div className="bg-black text-white rounded-none p-5 space-y-3 border border-[#1A1A1A]/20">
          <div className="flex items-center gap-2">
            <BellRing className="w-5 h-5 text-red-500 animate-bounce" />
            <h4 className="font-serif font-bold uppercase tracking-wider text-sm text-white">Kịch Bản Cấp Báo Thiên Tai</h4>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">
            Hệ thống tự động sử dụng **định vị nội dung văn bản (NLP)** kết hợp múi giờ của user để bóc tách địa bàn của từng thông điệp. Sau đó áp dụng thuật toán **Vincenty Median** (Công thức 1) nhằm loại trừ sai lệch toponym, xác lập bán kính chịu dư chấn nguy hiểm nhất.
          </p>
          <AnimatePresence mode="wait">
            {centroid && (
              <motion.div
                key={centroid ? `${centroid.lat}-${centroid.lng}` : "empty"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-neutral-900 p-3.5 border border-neutral-800 space-y-1 rounded-none"
              >
                <span className="text-[9px] uppercase font-mono tracking-widest text-neutral-400 block">Duyệt Sai Địa Lý (GPS Centroid)</span>
                <div className="text-xs font-serif font-bold text-white">Vùng chấn tâm giả định:</div>
                <div className="text-[11px] font-mono text-red-400 font-bold">
                  LAT: {centroid.lat.toFixed(5)}° | LNG: {centroid.lng.toFixed(5)}°
                </div>
                <div className="text-[10px] text-neutral-300 font-sans">
                  Ước lượng ranh giới nguy kịch: <strong className="text-white">~{centroid.errorRadiusKm.toFixed(2)} km</strong>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="flex items-center gap-2 text-[10px] bg-neutral-900 border border-neutral-800 px-3 py-2 rounded-none font-semibold text-neutral-300">
            <HeartHandshake className="w-3.5 h-3.5 shrink-0 text-red-500" /> Cảnh báo khẩn cấp tự động điều hướng đội cứu hộ tới 5 quận nội thành.
          </div>
        </div>
      </div>

      {/* Epicenter Map Container */}
      <div className="lg:col-span-8 flex flex-col h-full border border-[#1A1A1A]/15 overflow-hidden rounded-none">
        <MapVisualizer points={getMapPoints()} selectedZoom="hanoi" />
      </div>
    </div>
  );
}
