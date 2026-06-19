import { Activity, Database, Sparkles, AlertTriangle, Hash, Zap, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function TheoryCard() {
  return (
    <div className="space-y-6">
      {/* Visualizing Figure 1 & 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Figure 1 Block */}
        <div className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 bg-black text-white flex items-center justify-center font-serif font-black text-xs rounded-none">
              F1
            </span>
            <h3 className="font-serif font-bold text-base text-black uppercase tracking-wide">
              Phân Loại Loại Hình Vị Trí (Figure 1)
            </h3>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed mb-4 font-sans font-light">
            Khảo sát phân chia vị trí người dùng trên Twitter thành 3 nhánh cốt lõi phục vụ các bài toán thu thập thông tin và tiếp thị định hướng:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <motion.div
              whileHover={{ y: -3, borderColor: "#1A1A1A" }}
              className="p-4 bg-[#F1EFEA]/80 border border-[#1A1A1A]/10 rounded-none transition-all duration-150"
            >
              <span className="font-bold text-black block mb-1">1. Nơi Ở Chính (Home Residence)</span>
              <p className="text-[11px] text-neutral-600 leading-normal font-sans font-light">
                Địa điểm sinh sống dài hạn của người dùng, thường khai báo tự do hoặc suy đoán qua thói quen hoạt động chu kỳ đêm/ngày.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -3, borderColor: "#1A1A1A" }}
              className="p-4 bg-[#EAE8E2] border border-[#1A1A1A]/10 rounded-none transition-all duration-150"
            >
              <span className="font-bold text-black block mb-1">2. Tọa độ Gốc Post (Tweeting Location)</span>
              <p className="text-[11px] text-neutral-600 leading-normal font-sans font-light">
                Tọa độ GPS thực tế (khoảng sai số dưới 1km) nơi người dùng đăng Tweet đó, trích xuất tức thời qua thiết bị di động.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -3, borderColor: "#1A1A1A" }}
              className="p-4 bg-[#E4E2DC] border border-[#1A1A1A]/10 rounded-none transition-all duration-150"
            >
              <span className="font-bold text-black block mb-1">3. Nội dung Nhắc Tới (Message Context)</span>
              <p className="text-[11px] text-neutral-600 leading-normal font-sans font-light">
                Địa điểm danh tiếng nhắc trực tiếp trong văn bản (ví dụ "Tôi đang ngắm tháp Eiffel" lúc đang ngồi tại Hà Nội).
              </p>
            </motion.div>
          </div>
        </div>

        {/* Figure 2 Block */}
        <div className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 bg-black text-white flex items-center justify-center font-serif font-black text-xs rounded-none">
              F2
            </span>
            <h3 className="font-serif font-bold text-base text-black uppercase tracking-wide">
              Các Chỉ Số Không Gian (Spatial Indicators - Figure 2)
            </h3>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed mb-4 font-sans font-light">
            7 thuộc tính vật lý của tài khoản được thuật toán khai thác trực tiếp nhằm tìm kiếm sự đồng bộ về địa điểm địa lý:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px]">
            {[
              { title: "Nội Dung Gốc", icon: Sparkles, color: "text-black" },
              { title: "Mạng Lưới Bạn", icon: Database, color: "text-black" },
              { title: "Múi Giờ Hệ Thống", icon: Zap, color: "text-black" },
              { title: "Mã Geotags GPS", icon: Activity, color: "text-black" },
              { title: "Địa Chỉ IP Host", icon: Hash, color: "text-black" },
              { title: "Trường Ô Trắc Địa", icon: HelpCircle, color: "text-black" },
              { title: "Liên Kết Ngoài URL", icon: Database, color: "text-black" },
              { title: "Liên Kết Đối Tác", icon: AlertTriangle, color: "text-black" },
            ].map((ind, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, borderColor: "#1A1A1A" }}
                className="p-2.5 border border-[#1A1A1A]/10 bg-white rounded-none flex items-center gap-2 cursor-default transition-all duration-150"
              >
                <ind.icon className={`w-3.5 h-3.5 ${ind.color} shrink-0`} />
                <span className="font-bold text-neutral-800">{ind.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Methods & Formulas Card */}
      <div className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-6 shadow-sm space-y-4">
        <h3 className="text-base font-serif font-bold text-black flex items-center gap-2 uppercase tracking-wide">
          <Activity className="w-4 h-4 text-black animate-pulse shrink-0" /> Đong đếm Chỉ số Đánh giá Thuật toán (Evaluation Metrics)
        </h3>
        <p className="text-xs text-neutral-600 font-sans font-light">
          Chương 5 của bài khảo sát nhấn mạnh 3 chỉ số vàng đặc thù từ lý thuyết Truy xuất thông tin (Information Retrieval) dùng để đo đếm sai phân sai biệt của mô hình:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Formula 1 */}
          <motion.div
            whileHover={{ y: -5, borderColor: "#1A1A1A" }}
            className="border border-[#1A1A1A]/10 bg-white rounded-none p-5 flex flex-col justify-between transition-all duration-150"
          >
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#1A1A1A]/50 font-bold">Độ chuẩn xác (Precision)</span>
            <div className="my-4 text-center">
              <div className="inline-block border-b-2 border-black px-4 pb-1.5 font-mono text-xs font-bold text-black">
                True Positives
              </div>
              <div className="pt-2 font-mono text-xs text-neutral-600">
                True Positives + False Positives
              </div>
            </div>
            <p className="text-[10px] text-neutral-500 leading-normal font-sans pt-1">
              (Phương trình 2) Đo lường tỉ lệ dữ liệu định vị được suy đoán chính xác trên tổng lượng dự đoán phát ra.
            </p>
          </motion.div>

          {/* Formula 2 */}
          <motion.div
            whileHover={{ y: -5, borderColor: "#1A1A1A" }}
            className="border border-[#1A1A1A]/10 bg-white rounded-none p-5 flex flex-col justify-between transition-all duration-150"
          >
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#1A1A1A]/50 font-bold">Độ nhạy bao phủ (Recall)</span>
            <div className="my-4 text-center">
              <div className="inline-block border-b-2 border-black px-4 pb-1.5 font-mono text-xs font-bold text-black">
                True Positives
              </div>
              <div className="pt-2 font-mono text-xs text-neutral-600">
                True Positives + False Negatives
              </div>
            </div>
            <p className="text-[10px] text-neutral-500 leading-normal font-sans pt-1">
              (Phương trình 3) Thu nhặt tỉ lệ định vị chuẩn xác được thu hồi trên tổng phân số các Tweet thực sự tồn tại đặc tính địa dư.
            </p>
          </motion.div>

          {/* Formula 3 */}
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            className="border border-[#1A1A1A]/10 bg-black text-white rounded-none p-5 flex flex-col justify-between transition-all duration-150 shadow-md"
          >
            <span className="text-[10px] uppercase font-mono tracking-widest text-white/50 font-bold">Trọng số phối hợp (F - Measure)</span>
            <div className="my-4 text-center">
              <div className="inline-block border-b-2 border-white px-4 pb-1.5 font-mono text-xs font-bold text-white">
                2 * Precision * Recall
              </div>
              <div className="pt-2 font-mono text-xs text-white/80">
                Precision + Recall
              </div>
            </div>
            <p className="text-[10px] text-neutral-300 leading-normal font-sans pt-1">
              (Phương trình 4) Chỉ số F-measure bình hòa trung bình điều hòa của cả Precision và Recall để tìm điểm cực đại tối ưu.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
