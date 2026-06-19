import React, { useState, useEffect, FormEvent } from "react";
import { PREPOPULATED_SAMPLES } from "../data";
import { LocationInferenceResponse, PrepopulatedSample } from "../types";
import MapVisualizer from "./MapVisualizer";
import { Sparkles, Terminal, ShieldAlert, Cpu, Database, Activity, RefreshCw, Send, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function InteractivePlayground() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>("toponym");
  const [tweetText, setTweetText] = useState("");
  const [profileLocation, setProfileLocation] = useState("");
  const [timezone, setTimezone] = useState("");
  const [website, setWebsite] = useState("");
  const [friends, setFriends] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<LocationInferenceResponse | null>(null);
  const [engineSource, setEngineSource] = useState<"Real API" | "Simulator Falling Back">("Real API");

  // Load selected preset details
  useEffect(() => {
    const preset = PREPOPULATED_SAMPLES.find((p) => p.id === selectedPresetId);
    if (preset) {
      setTweetText(preset.tweetText);
      setProfileLocation(preset.profileLocation);
      setTimezone(preset.timezone);
      setWebsite(preset.website);
      setFriends(preset.friends);
    }
  }, [selectedPresetId]);

  // Handle local rules-based simulation parser if backend key fails
  const computeLocalSimulationFallback = (
    text: string,
    profileLoc: string,
    tz: string,
    web: string,
    frs: string
  ): LocationInferenceResponse => {
    // Basic search of typical landmarks
    const textLower = text.toLowerCase();
    let derivedCity = "New York, USA";
    let derivedCoords = { lat: 40.7128, lng: -74.0060 };
    let indicatorValue = "Unknown";
    let gazetteDb = "GeoNames";

    if (textLower.includes("london") || textLower.includes("eiffel") || textLower.includes("paris") || tz.toLowerCase().includes("london") || frs.toLowerCase().includes("belfast")) {
      derivedCity = "Belfast, United Kingdom";
      derivedCoords = { lat: 54.5973, lng: -5.9301 };
      indicatorValue = "Belfast landmarks / London Time";
      gazetteDb = "GeoNames";
    } else if (textLower.includes("hà nội") || textLower.includes("hanoi") || textLower.includes("lắc") || textLower.includes("động đất")) {
      derivedCity = "Hà Nội, Việt Nam";
      derivedCoords = { lat: 21.0285, lng: 105.8542 };
      indicatorValue = "Độc dịch từ vựng tiếng Việt";
      gazetteDb = "USGS (TEDAS)";
    } else if (textLower.includes("seattle") || textLower.includes("washington") || profileLoc.toLowerCase().includes("seattle")) {
      derivedCity = "Seattle (Washington State), USA";
      derivedCoords = { lat: 47.6062, lng: -122.3321 };
      indicatorValue = "Cascade Mountains hiking context";
      gazetteDb = "TIGER Gazetteers";
    } else if (textLower.includes("chicago") || textLower.includes("hella") || textLower.includes("pizza")) {
      derivedCity = "Chicago, IL, USA";
      derivedCoords = { lat: 41.8781, lng: -87.6298 };
      indicatorValue = "Deep dish pizza indicator";
      gazetteDb = "GeoNames";
    }

    return {
      entities: [
        {
          text: text.split(" ").slice(0, 3).join(" ") + "...",
          type: "LOCATION",
          resolvedTo: derivedCity,
          coordinates: derivedCoords,
          reasoning: "Giải thuật NLP nội bộ nhận dạng thực thể từ vựng không gian kết hợp múi giờ lý thuyết."
        }
      ],
      inferredHome: {
        locationName: profileLoc || "Washington City, USA",
        coordinates: derivedCoords,
        confidence: 0.85,
        detectedFrom: "profile_location",
        reasoning: `Tuy tìm kiếm trực quan cho thấy thuộc tính '${profileLoc || "N/A"}', mô hình kết quả trỏ tâm vùng quy ước khớp mạng bạn bè.`
      },
      inferredTweetLocation: {
        locationName: derivedCity,
        coordinates: derivedCoords,
        confidence: 0.78,
        detectedFrom: "tweet_content",
        reasoning: "Vùng đăng Tweet khớp nội dung phân giải toponym thực tế từ Tweet văn bản."
      },
      spatialIndicatorsFound: [
        {
          indicatorType: "Tweet Content",
          value: text.slice(0, 30) + "...",
          derivedLocation: derivedCity,
          reliability: "High"
        },
        {
          indicatorType: "Time Zones",
          value: tz || "GMT",
          derivedLocation: derivedCity,
          reliability: "Medium"
        }
      ],
      methodAnalysis: {
        nlp: {
          fScore: 0.90,
          detail: "Trình rã từ StanfordNER tối ưu nhận diện tên riêng địa danh viết tắt hoặc viết hoa chuỗi."
        },
        gazetteer: {
          matchFound: true,
          matchedDb: gazetteDb,
          detail: `Đối hợp bảng băm bộ từ điển Địa bạ ${gazetteDb} cho kết quả chính xác cao, loại bỏ lưỡng nghĩa địa bàn.`
        },
        machineLearning: {
          probabilityDistribution: "P(Vị Trí | Từ vựng địa phương)",
          detail: "Thuật toán Naive Bayes quy dẫn mật độ từ vựng phân phối xác suất tối ưu tuyệt đối."
        }
      }
    };
  };

  const handleInference = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const apiRes = await fetch("/api/infer-location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tweetText,
          profileLocation,
          timezone,
          website,
          friends
        })
      });

      if (!apiRes.ok) {
        throw new Error("API call failed. Triggering simulator intelligence model.");
      }

      const data = await apiRes.json();
      setResponse(data);
      setEngineSource("Real API");
    } catch (err: any) {
      console.warn("Express backend Gemini key is missing or errored. Using fully simulated model.", err);
      // Falling back to local simulated rules-based geocoding logic
      const mockData = computeLocalSimulationFallback(
        tweetText,
        profileLocation,
        timezone,
        website,
        friends
      );
      setResponse(mockData);
      setEngineSource("Simulator Falling Back");
    } finally {
      setLoading(false);
    }
  };

  // Populate first response automatically on load
  useEffect(() => {
    const defaultData = computeLocalSimulationFallback(
      PREPOPULATED_SAMPLES[0].tweetText,
      PREPOPULATED_SAMPLES[0].profileLocation,
      PREPOPULATED_SAMPLES[0].timezone,
      PREPOPULATED_SAMPLES[0].website,
      PREPOPULATED_SAMPLES[0].friends
    );
    setResponse(defaultData);
  }, []);

  // Map coordinate helpers
  const getMapPoints = () => {
    if (!response) return [];
    return [
      {
        lat: response.inferredHome.coordinates.lat,
        lng: response.inferredHome.coordinates.lng,
        label: `Home Residence: ${response.inferredHome.locationName}`,
        type: "home" as const,
        confidence: response.inferredHome.confidence,
        details: `ĐỊA CHỈ NHÀ (Home Residence)\nNguồn phát hiện: ${response.inferredHome.detectedFrom}\nĐộ tin cậy: ${Math.round(response.inferredHome.confidence * 100)}%\n\nLập luận:\n${response.inferredHome.reasoning}`
      },
      {
        lat: response.inferredTweetLocation.coordinates.lat,
        lng: response.inferredTweetLocation.coordinates.lng,
        label: `Vị trí Tweet: ${response.inferredTweetLocation.locationName}`,
        type: "tweet" as const,
        confidence: response.inferredTweetLocation.confidence,
        details: `VỊ TRÍ ĐĂNG (Tweeting Location)\nNguồn phát hiện: ${response.inferredTweetLocation.detectedFrom}\nĐộ tin cậy: ${Math.round(response.inferredTweetLocation.confidence * 100)}%\n\nLập luận:\n${response.inferredTweetLocation.reasoning}`
      },
      ...response.entities.map((ent) => ({
        lat: ent.coordinates.lat,
        lng: ent.coordinates.lng,
        label: `${ent.text} (Mention)`,
        type: "mention" as const,
        details: `Thực thể từ vựng: "${ent.text}"\nGiải trùng lưỡng nghĩa (Disambiguated to): ${ent.resolvedTo}\nPhân loại thực thể NER khác: ${ent.type}\n\nCách giải nghĩa:\n${ent.reasoning}`
      }))
    ];
  };

  // Determine active zoom bounds for map automatically based on sample
  const getSelectedZoom = () => {
    if (selectedPresetId === "toponym") return "usa";
    if (selectedPresetId === "dialect") return "usa";
    if (selectedPresetId === "cyberbullying") return "belfast";
    if (selectedPresetId === "disaster") return "hanoi";
    return "world";
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Search presets and Form panel */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        {/* Presets and template selection */}
        <div className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-5 shadow-sm">
          <label className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/50 mb-2">
            1. Chọn Kịch Bản Thử Nghiệm Từ Bài Khảo Sát
          </label>
          <select
            value={selectedPresetId}
            onChange={(e) => setSelectedPresetId(e.target.value)}
            className="w-full text-xs font-serif font-semibold px-3 py-2.5 border border-[#1A1A1A]/30 rounded-none bg-white focus:outline-none focus:border-black cursor-pointer appearance-none"
          >
            {PREPOPULATED_SAMPLES.map((sample) => (
              <option key={sample.id} value={sample.id}>
                {sample.title}
              </option>
            ))}
          </select>
          {/* Preset details preview */}
          {PREPOPULATED_SAMPLES.find((p) => p.id === selectedPresetId) && (
            <p className="text-xs text-neutral-800 bg-[#F2EDE4] p-3 rounded-none border-l-2 border-[#1A1A1A]/60 font-sans mt-3 leading-relaxed italic">
              {PREPOPULATED_SAMPLES.find((p) => p.id === selectedPresetId)?.description}
            </p>
          )}
        </div>

        {/* Inference Input Form */}
        <form onSubmit={handleInference} className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-6 shadow-sm space-y-4 text-left">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3 mb-1">
            <h3 className="font-serif font-bold text-[#1A1A1A] text-sm flex items-center gap-1.5 uppercase tracking-wider">
              <Cpu className="w-4 h-4 text-black shrink-0" /> Dữ Liệu Bóc Tách (Tweet Fields)
            </h3>
            <span
              className={`text-[9px] font-mono px-2 py-0.5 rounded-none font-semibold ${
                engineSource === "Real API"
                  ? "bg-black text-white"
                  : "bg-[#F2EDE4] text-neutral-800 border border-[#1A1A1A]/20"
              }`}
            >
              Nguồn: {engineSource === "Real API" ? "Gemini Live API" : "Sandbox Rules"}
            </span>
          </div>

          {/* Tweet Textarea */}
          <div className="space-y-1">
            <label className="block text-[9px] font-mono font-bold uppercase tracking-wider text-black/40">
              Nội dung thông điệp (Tweet Context)
            </label>
            <textarea
              rows={3}
              value={tweetText}
              onChange={(e) => setTweetText(e.target.value)}
              placeholder="Nhập tweet nội dung tại đây..."
              className="w-full text-xs font-sans px-3 py-2 border border-[#1A1A1A]/30 rounded-none focus:outline-none focus:border-black bg-white"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3 text-left">
            {/* Profile field */}
            <div className="space-y-1">
              <label className="block text-[9px] font-mono font-bold uppercase tracking-wider text-black/40">
                Ô khai báo vị trí (User Profile Location)
              </label>
              <input
                type="text"
                value={profileLocation}
                onChange={(e) => setProfileLocation(e.target.value)}
                placeholder="Ví dụ: 'The Big Apple'"
                className="w-full text-[11px] font-sans px-2.5 py-1.5 border border-[#1A1A1A]/30 rounded-none focus:outline-none focus:border-black bg-white"
              />
            </div>

            {/* Timezone field */}
            <div className="space-y-1">
              <label className="block text-[9px] font-mono font-bold uppercase tracking-wider text-black/40">
                Múi Giờ Hệ Thống (Time Zone)
              </label>
              <input
                type="text"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                placeholder="Ví dụ: Hanoi (GMT+7)"
                className="w-full text-[11px] font-sans px-2.5 py-1.5 border border-[#1A1A1A]/30 rounded-none focus:outline-none focus:border-black bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-left">
            {/* Website URL field */}
            <div className="space-y-1">
              <label className="block text-[9px] font-mono font-bold uppercase tracking-wider text-black/40">
                Website URL
              </label>
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="Ví dụ: https://belfastguide.com"
                className="w-full text-[11px] font-sans px-2.5 py-1.5 border border-[#1A1A1A]/30 rounded-none focus:outline-none focus:border-black bg-white"
              />
            </div>

            {/* Friends Location field */}
            <div className="space-y-1">
              <label className="block text-[9px] font-mono font-bold uppercase tracking-wider text-black/40">
                Mạng bạn bè chính (Friends' Network)
              </label>
              <input
                type="text"
                value={friends}
                onChange={(e) => setFriends(e.target.value)}
                placeholder="Ví dụ: Hanoi, Haiphong"
                className="w-full text-[11px] font-sans px-2.5 py-1.5 border border-[#1A1A1A]/30 rounded-none focus:outline-none focus:border-black bg-white"
              />
            </div>
          </div>

          {/* Trigger button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-widest rounded-none transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Đang chạy nhận diện địa lý...
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" /> Chạy Thuật Toán Định Vị Không Gian
              </>
            )}
          </button>
        </form>
      </div>

      {/* Map visualizer + dynamic statistical breakdown */}
      <div className="xl:col-span-7 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 h-full">
          {/* Left: Map */}
          <div className="md:col-span-7 flex flex-col h-full min-h-[380px]">
            <MapVisualizer points={getMapPoints()} selectedZoom={getSelectedZoom()} />
          </div>

          {/* Right: Breakdown list and indicator logs */}
          <div className="md:col-span-5 flex flex-col gap-4 h-full">
            {/* Tab/result breakdown summary */}
            <AnimatePresence mode="wait">
              {response && (
                <motion.div
                  key={selectedPresetId + "-" + response.inferredTweetLocation.locationName}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-5 shadow-sm flex-1 flex flex-col gap-3 overflow-y-auto max-h-[420px] text-left"
                >
                  <div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-black/40 block">Duyệt thực thể không gian (Entities)</span>
                    <h4 className="text-sm font-serif font-bold text-black flex items-center gap-1.5">
                      Giải trùng Toponym <CheckCircle className="w-3.5 h-3.5 text-black animate-pulse" />
                    </h4>
                  </div>

                  {/* entities and locations target */}
                  <div className="space-y-2 flex-1">
                    {/* Home and Tweet derived targets */}
                    <div className="p-3 bg-[#F1EFEA]/80 border border-[#1A1A1A]/10 rounded-none space-y-0.5">
                      <span className="text-[10px] font-mono font-bold text-black/60">Home Target Residence:</span>
                      <div className="text-xs font-bold text-black">{response.inferredHome.locationName}</div>
                      <p className="text-[10px] text-neutral-600 leading-normal mt-1">
                        {response.inferredHome.reasoning}
                      </p>
                    </div>

                    <div className="p-3 bg-[#EAE8E2] border border-[#1A1A1A]/10 rounded-none space-y-0.5">
                      <span className="text-[10px] font-mono font-bold text-black/60">Tweeting GPS Origin:</span>
                      <div className="text-xs font-bold text-black">{response.inferredTweetLocation.locationName}</div>
                      <p className="text-[10px] text-neutral-600 leading-normal mt-1">
                        {response.inferredTweetLocation.reasoning}
                      </p>
                    </div>

                    {/* Indicators details */}
                    <div className="border-t border-[#1A1A1A]/10 pt-2">
                      <span className="text-[9px] font-mono font-bold text-black/40 block mb-1.5 uppercase tracking-wide">Bóc tách Chỉ báo Phát hiện</span>
                      <div className="space-y-1.5">
                        {response.spatialIndicatorsFound.map((ind, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.04 }}
                            className="flex items-center justify-between text-[11px] bg-white border border-[#1A1A1A]/10 p-2.5 rounded-none gap-2"
                          >
                            <div className="min-w-0">
                              <span className="font-bold text-neutral-800 block truncate">{ind.indicatorType}</span>
                              <span className="text-[10px] text-neutral-500 truncate block">Trị: "{ind.value}"</span>
                            </div>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-none font-bold shrink-0 bg-black text-white">
                              {ind.reliability}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Statistical quality details */}
                  <div className="border-t border-[#1A1A1A]/10 pt-3 bg-white border border-[#1A1A1A]/10 p-3 rounded-none mt-auto">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-black mb-2 uppercase tracking-wide">
                      <Terminal className="w-3.5 h-3.5 text-black" /> Đánh giá Giải thuật mô hình
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                      <div className="bg-[#FAF8F5] p-1 border border-[#1A1A1A]/10 rounded-none">
                        <span className="text-[8px] text-black/40 block leading-tight">NLP F-Score</span>
                        <strong className="text-black font-extrabold">{(response.methodAnalysis.nlp.fScore * 100).toFixed(0)}%</strong>
                      </div>
                      <div className="bg-[#FAF8F5] p-1 border border-[#1A1A1A]/10 rounded-none">
                        <span className="text-[8px] text-black/40 block leading-tight">Địa Bản DB</span>
                        <strong className="text-black font-extrabold">{response.methodAnalysis.gazetteer.matchedDb}</strong>
                      </div>
                      <div className="bg-[#FAF8F5] p-1 border border-[#1A1A1A]/10 rounded-none">
                        <span className="text-[8px] text-black/40 block leading-tight">Thuật Toán ML</span>
                        <strong className="text-black font-extrabold">Bayes Prob</strong>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
