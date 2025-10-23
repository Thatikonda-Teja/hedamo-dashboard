import { useState, useEffect } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

const AnimatedMetricCard = ({ title, value, subtitle, icon: Icon, gradient, trend, delay = 0, }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`${gradient} rounded-xl p-6 text-white transform transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        } hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-white/80 text-sm font-medium">{title}</span>
        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>

      <div
        className={`text-4xl font-bold mb-2 transition-all duration-1000 ${isVisible ? "scale-100" : "scale-0"
          }`}
      >
        {value}
      </div>

      {trend && (
        <div className="flex items-center gap-2 text-sm text-white/90">
          {trend.direction === "up" ? (
            <ArrowUp className="w-4 h-4" />
          ) : (
            <ArrowDown className="w-4 h-4" />
          )}
          <span>{trend.value}</span>
        </div>
      )}

      {subtitle && <div className="text-sm text-white/80 mt-1">{subtitle}</div>}
    </div>
  );
};

export default AnimatedMetricCard;
