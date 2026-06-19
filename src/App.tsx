import { useState } from "react";
import InteractivePlayground from "./components/InteractivePlayground";
import CrisisCenter from "./components/CrisisCenter";
import MetricTable from "./components/MetricTable";
import TheoryCard from "./components/TheoryCard";
import { Compass, Cpu, Database, BookOpen, Info, Sparkles, MessageSquare, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"playground" | "crisis" | "theory">("playground");

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] flex flex-col font-sans selection:bg-amber-100 selection:text-black">
      {/* Top Main Academic Hero Header (Bold Typography Theme) */}
      <header className="border-b border-[#1A1A1A]/10 bg-[#FDFCFB] sticky top-0 z-50 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo Title Block - Matches quality audit card style */}
          <div className="flex items-center gap-3.5 min-w-0 select-none">
            <div className="w-10 h-10 bg-black flex items-center justify-center text-white font-serif font-black rounded-sm shadow-sm">
              T
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-[0.25em] font-mono font-bold text-black/50 block leading-tight">
                Quality Sensing & Spatial Intelligence
              </span>
              <h1 className="text-base font-serif font-bold text-[#1A1A1A] tracking-tight leading-tight uppercase">
                Location Inference Simulator
              </h1>
            </div>
          </div>

          {/* Paper Context Credits */}
          <div className="flex items-center gap-3 text-xs text-[#1A1A1A]/60 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 px-3.5 py-2 rounded-sm font-medium shrink-0">
            <span className="font-mono text-black font-extrabold">[AJAO ET AL. 2015]</span>
            <span className="hidden md:inline">University Audit Project / Belfast Survey Repo</span>
          </div>
        </div>
      </header>

      {/* Hero Header Presentation Banner & Title */}
      <section className="bg-[#FAF8F5] border-b border-[#1A1A1A]/10 py-12 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/40 block">Survey Benchmarking Overview</span>
            <h2 className="text-3xl sm:text-5.5xl font-serif leading-[1.1] font-medium text-black tracking-tight">
              A survey of <span className="italic font-normal">location inference</span> techniques on Twitter
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 leading-normal max-w-xl font-sans font-light">
              Mô phỏng thử nghiệm thực tế dựa trên bài viết khoa học khảo sát toàn diện các phương pháp định vị không gian địa lý: Natural Language Processing (NLP), Gazetteers địa danh, và Machine Learning xác suất.
            </p>
          </div>

          {/* Unified dynamic action tabs - Matches Option D button grid */}
          <div className="flex bg-[#F1EFEA]/80 p-1.5 rounded-none border border-[#1A1A1A]/20 shrink-0 select-none">
            {[
              { id: "playground", label: "Sandbox Thử Nghiệm", icon: Cpu },
              { id: "crisis", label: "TEDAS Crisis Sensor", icon: Database },
              { id: "theory", label: "Tổng Quan Lý Thuyết", icon: BookOpen },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-none flex items-center gap-1.5 transition-all duration-200 relative cursor-pointer ${
                    isActive ? "text-white" : "text-[#1A1A1A] hover:opacity-80"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 bg-black rounded-none -z-0"
                      transition={{ type: "tween", duration: 0.15 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main interactive viewport panels */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-0">
        <AnimatePresence mode="wait">
          {activeTab === "playground" && (
            <motion.div
              key="playground"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <div className="space-y-6">
                {/* Introduction info tip */}
                <div className="p-4 bg-[#F2EDE4] border-l-4 border-black rounded-none flex items-start gap-3 max-w-3xl text-left shadow-sm">
                  <Info className="w-4 h-4 text-black shrink-0 mt-0.5" />
                  <p className="text-xs text-neutral-800 leading-normal font-sans font-medium">
                    <strong>Sử dụng Sandbox:</strong> Có hơn 300 triệu người dùng tạo hơn 500 triệu Tweets mỗi ngày. Hãy chọn một kịch bản lưỡng nghĩa địa lý được nghiên cứu trong bài báo hoặc nhập dữ liệu tự do để trắc nghiệm mô phỏng.
                  </p>
                </div>
                <InteractivePlayground />
              </div>
            </motion.div>
          )}

          {activeTab === "crisis" && (
            <motion.div
              key="crisis"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <div className="space-y-6">
                <div className="p-4 bg-[#F8EAE7] border-l-4 border-red-600 rounded-none flex items-start gap-3 max-w-3xl text-left shadow-sm">
                  <MessageSquare className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  <p className="text-xs text-neutral-800 leading-normal font-sans font-medium">
                    <strong>Hệ Thống Trực Tuyến TEDAS:</strong> Minh họa hoạt động cảm biến đám đông trực tuyến phát hiện động đất. Các tweets báo rung chuyển ở nhiều quận nội thành Hà Nội được bóc tách định vị cục bộ và dồn tâm tính toán vùng Epicenter theo công thức Vincenty Geometric Median.
                  </p>
                </div>
                <CrisisCenter />
              </div>
            </motion.div>
          )}

          {activeTab === "theory" && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <TheoryCard />
              <MetricTable />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Academy and authors credit blocks footnote footer */}
      <footer className="border-t border-[#1A1A1A]/10 bg-[#FAF8F5] text-neutral-500 text-xs py-10 mt-16 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1.5">
            <div className="text-black font-serif font-black uppercase tracking-wider">Sheffield Hallam University Research Archive (SHURA)</div>
            <div className="text-[11px] text-neutral-500 font-sans font-light">A survey of location inference techniques on Twitter - Journal of Information Science</div>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <a
              href="https://shura.shu.ac.uk/23769/"
              target="_blank"
              rel="noreferrer"
              className="text-black hover:underline font-bold flex items-center gap-1 transition-all"
            >
              Xem Thư mục gốc <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
