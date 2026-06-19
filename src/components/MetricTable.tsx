import { useState } from "react";
import { METHOD_ACCURACIES } from "../data";
import { Search, Calendar, SlidersHorizontal, Activity, ArrowUpRight } from "lucide-react";

export default function MetricTable() {
  const [search, setSearch] = useState("");
  const [minYear, setMinYear] = useState(2010);
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredData = METHOD_ACCURACIES.filter((item) => {
    const matchesSearch =
      item.method.toLowerCase().includes(search.toLowerCase()) ||
      item.coverage.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());
    const matchesYear = item.year >= minYear;
    const matchesType = selectedType === "All" || item.type === selectedType;

    return matchesSearch && matchesYear && matchesType;
  });

  const locationTypes = ["All", ...Array.from(new Set(METHOD_ACCURACIES.map((d) => d.type)))];

  return (
    <div className="bg-[#FAF8F5] border border-[#1A1A1A]/10 rounded-none p-6 shadow-sm">
      <div className="flex flex-col gap-4 border-b border-[#1A1A1A]/10 pb-5 mb-5">
        <div>
          <div className="flex items-center gap-1.5 text-black font-mono text-xs font-bold uppercase tracking-widest">
            <Activity className="w-3.5 h-3.5" /> Thống Kê Điểm Đi chuẩn (Benchmark Bench)
          </div>
          <h3 className="text-xl font-serif font-black text-black tracking-tight mt-1.5">
            Bảng Tiêu Chí & Chất Lượng Bản Chất Thuật Toán (Table 2)
          </h3>
          <p className="text-xs text-neutral-600 mt-2 font-sans font-light leading-relaxed">
            Minh hoạ quá trình tiến hóa và mức cải thiện về độ chính xác (Accuracy) lẫn độ phân giải bán kính địa lý (Coverage Radius) qua khảo sát nghiên cứu giai đoạn 2010 - 2014.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-neutral-400" />
            <input
              type="text"
              placeholder="Tìm kiếm phương pháp..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs font-sans border border-[#1A1A1A]/20 bg-white focus:outline-none focus:border-black rounded-none"
            />
          </div>

          {/* Location Type Filter */}
          <div className="relative">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full pl-3 pr-8 py-2 text-xs font-sans border border-[#1A1A1A]/20 bg-white focus:outline-none focus:border-black rounded-none appearance-none cursor-pointer font-medium"
            >
              {locationTypes.map((t) => (
                <option key={t} value={t}>
                  Phạm vi: {t === "All" ? "Tất cả vị trí" : t}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-black">
              <span className="text-[9px]">▼</span>
            </div>
          </div>

          {/* Timeline slider */}
          <div className="flex flex-col gap-1 px-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-wider font-bold">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Năm từ: {minYear}</span>
              <span>2014</span>
            </div>
            <input
              type="range"
              min="2010"
              max="2014"
              value={minYear}
              onChange={(e) => setMinYear(Number(e.target.value))}
              className="w-full accent-black h-1 bg-neutral-200 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto border border-[#1A1A1A]/10 bg-white">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#1A1A1A]/20 text-black font-semibold uppercase tracking-wider bg-[#F1EFEA]/80">
              <th className="py-3 px-4 font-serif">Phương pháp / Thuật toán</th>
              <th className="py-3 px-3 text-center">Năm</th>
              <th className="py-3 px-3 text-center font-bold text-white bg-black">Độ chính xác</th>
              <th className="py-3 px-4">Sai số Bán kính</th>
              <th className="py-3 px-4">Loại vị trí dự đoán</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A1A1A]/5">
            {filteredData.length > 0 ? (
              filteredData.map((item, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-neutral-50 transition-all duration-150"
                >
                  <td className="py-3.5 px-4 font-serif font-bold text-black text-sm">
                    {item.method}
                  </td>
                  <td className="py-3.5 px-3 text-center font-mono font-medium text-neutral-600">
                    {item.year}
                  </td>
                  <td className="py-3.5 px-3 text-center font-mono font-bold text-black bg-neutral-50 border-r border-[#1A1A1A]/5">
                    {item.accuracy.toFixed(1)}%
                  </td>
                  <td className="py-3.5 px-4 font-sans text-neutral-800">
                    <span className="inline-block px-2.5 py-0.5 rounded-none bg-[#F1EFEA] text-[10px] font-bold uppercase tracking-wider border border-[#1A1A1A]/10">
                      {item.coverage}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-neutral-600 italic">
                    {item.type}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-8 text-center text-neutral-400 font-serif italic">
                  Không tìm thấy phương pháp nào phù hợp bộ lọc.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Accuracy evolution comment */}
      <div className="mt-5 p-4 bg-white border border-[#1A1A1A]/10 rounded-none flex items-start gap-4">
        <div className="bg-black p-1 font-serif text-white font-black text-xs shrink-0 px-2 rounded-none">
          INSIGHT
        </div>
        <div>
          <h4 className="font-serif font-bold text-xs text-black flex items-center gap-1 uppercase tracking-wider">
            Góc Nhìn Khảo Sát <ArrowUpRight className="w-3.5 h-3.5 text-black" />
          </h4>
          <p className="text-[11px] text-neutral-600 leading-relaxed mt-1 font-sans font-light">
            Dữ liệu thống kê gốc cho thấy bước nhảy vọt quan trọng: Vào năm 2010, định vị chỉ đạt **51%** độ chính xác trong vòng kính **160 km** (dựa thuần túy trên từ vựng địa bàn). Tới năm 2014, việc kết hợp NLP kết hợp mạng lưới quan hệ bạn bè (Friends' Network) và các trạm Check-in địa điểm giúp nâng độ chính xác lên **60%** trong bán kính nhỏ cực kì ấn tượng chỉ **10 km**.
          </p>
        </div>
      </div>
    </div>
  );
}
