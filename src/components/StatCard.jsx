
import { TrendingUp } from "lucide-react";

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  iconBg,
  iconColor,
  cardBg,
}) => {
  return (
    <div
      className="relative overflow-hidden p-5 sm:p-6 rounded-2xl border border-white/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
      style={{ backgroundColor: cardBg }}
    >
      <div className="flex items-center justify-between">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: iconBg }}
        >
          <Icon size={23} style={{ color: iconColor }} />
        </div>

        <span
          className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1"
          style={{
            backgroundColor: iconBg,
            color: iconColor,
          }}
        >
          <TrendingUp size={13} />
          {change}
        </span>
      </div>

      <div className="mt-7">
        <p className="text-sm font-medium text-[#77768C]">
          {title}
        </p>

        <h2 className="text-3xl font-bold text-[#25243A] mt-2">
          {value}
        </h2>
      </div>

      <div
        className="absolute -right-7 -bottom-9 w-28 h-28 rounded-full opacity-20 pointer-events-none"
        style={{ backgroundColor: iconColor }}
      />
    </div>
  );
};

export default StatCard;
