import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor: string;
}

const StatCard = ({ title, value, change, changeType, icon: Icon, iconColor }: StatCardProps) => {
  const changeColors = {
    positive: "text-success",
    negative: "text-destructive",
    neutral: "text-muted-foreground",
  };

  const changeSymbols = {
    positive: "↑",
    negative: "↓",
    neutral: "→",
  };

  return (
    <div className="stat-card p-5 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between">
      {/* Header: title and icon */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted-foreground uppercase tracking-wide">{title}</span>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconColor} bg-opacity-10`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {/* Value */}
      <div className="text-3xl md:text-4xl font-bold font-mono text-foreground mb-2">
        {value}
      </div>

      {/* Change */}
      <div className={`flex items-center gap-1 text-sm font-medium ${changeColors[changeType]}`}>
        <span>{changeSymbols[changeType]}</span>
        <span>{change}</span>
      </div>
    </div>
  );
};

export default StatCard;
