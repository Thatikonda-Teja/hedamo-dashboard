import { BarChart3, Package, AlertTriangle, Award } from "lucide-react";

const StatsCards = ({ stats }) => (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
    {[
      { label: "Avg Score", value: stats.avgScore, icon: <BarChart3 className="w-5 h-5 text-blue-500" />, note: "↑ 12% from last month", noteColor: "text-green-600" },
      { label: "Total Products", value: stats.totalProducts, icon: <Package className="w-5 h-5 text-purple-500" />, note: `${stats.activeProducts} active`, noteColor: "text-gray-500" },
      { label: "Risk Flags", value: stats.totalFlags, icon: <AlertTriangle className="w-5 h-5 text-red-500" />, note: "Requires attention", noteColor: "text-red-600" },
      { label: "Certifications", value: 12, icon: <Award className="w-5 h-5 text-green-500" />, note: "Verified badges", noteColor: "text-green-600" },
    ].map((card, i) => (
      <div key={i} className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">{card.label}</span>
          {card.icon}
        </div>
        <div className="text-3xl font-bold text-gray-900">{card.value}</div>
        <div className={`text-xs mt-1 ${card.noteColor}`}>{card.note}</div>
      </div>
    ))}
  </div>
);

export default StatsCards;
