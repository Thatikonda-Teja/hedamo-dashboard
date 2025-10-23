import { useEffect, useState } from "react";
import { Plus, TrendingUp } from "lucide-react";

const ActivityItem = ({ action, product, date, score, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`flex items-start gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all duration-500 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
        } cursor-pointer group`}
    >
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${action === "Product Added"
            ? "bg-green-100 text-green-600"
            : "bg-blue-100 text-blue-600"
          } group-hover:scale-110 transition-transform`}
      >
        {action === "Product Added" ? (
          <Plus className="w-5 h-5" />
        ) : (
          <TrendingUp className="w-5 h-5" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{action}</p>
        <p className="text-sm text-gray-600 truncate">{product}</p>
        <p className="text-xs text-gray-400 mt-1">{date}</p>
      </div>

      <div
        className={`text-lg font-bold ${score >= 80
            ? "text-green-500"
            : score >= 60
              ? "text-yellow-500"
              : "text-red-500"
          }`}
      >
        {score}
      </div>
    </div>
  );
};

export default ActivityItem;
