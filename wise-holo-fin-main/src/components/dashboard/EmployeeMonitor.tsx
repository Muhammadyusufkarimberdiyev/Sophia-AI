import { Clock, TrendingUp, Award, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const employees = [
  {
    id: 1,
    name: "Aziz Karimov",
    role: "Senior Developer",
    avatar: "AK",
    productivity: 95,
    contribution: 12500,
    status: "excellent",
    attendance: "On Time",
    checkIn: "08:45",
  },
  {
    id: 2,
    name: "Nilufar Rahimova",
    role: "Product Manager",
    avatar: "NR",
    productivity: 88,
    contribution: 10200,
    status: "good",
    attendance: "On Time",
    checkIn: "09:02",
  },
  {
    id: 3,
    name: "Sardor Alimov",
    role: "Designer",
    avatar: "SA",
    productivity: 72,
    contribution: 7800,
    status: "average",
    attendance: "Late",
    checkIn: "09:35",
  },
  {
    id: 4,
    name: "Madina Yusupova",
    role: "Marketing Lead",
    avatar: "MY",
    productivity: 91,
    contribution: 11000,
    status: "excellent",
    attendance: "On Time",
    checkIn: "08:30",
  },
  {
    id: 5,
    name: "Bobur Toshmatov",
    role: "Sales Rep",
    avatar: "BT",
    productivity: 65,
    contribution: 5500,
    status: "needs improvement",
    attendance: "Absent",
    checkIn: "-",
  },
];

const EmployeeMonitor = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-success bg-success/20";
      case "good":
        return "text-primary bg-primary/20";
      case "average":
        return "text-warning bg-warning/20";
      default:
        return "text-destructive bg-destructive/20";
    }
  };

  const getAttendanceColor = (attendance: string) => {
    switch (attendance) {
      case "On Time":
        return "text-success";
      case "Late":
        return "text-warning";
      default:
        return "text-destructive";
    }
  };

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Xodimlar Samaradorligi</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Real vaqt rejimida</span>
        </div>
      </div>

      <div className="space-y-4">
        {employees.map((emp) => (
          <div key={emp.id} className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground shrink-0">
                {emp.avatar}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium truncate">{emp.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(emp.status)}`}>
                    {emp.status === "excellent" ? "A'lo" :
                     emp.status === "good" ? "Yaxshi" :
                     emp.status === "average" ? "O‘rta" :
                     "Takomillashtirish kerak"}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">{emp.role}</div>
                
                {/* Productivity Bar */}
                <div className="mt-2 flex items-center gap-3">
                  <Progress value={emp.productivity} className="h-2 flex-1" />
                  <span className="text-sm font-mono text-muted-foreground w-12">{emp.productivity}%</span>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right shrink-0">
                <div className="flex items-center gap-1 text-success mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-mono font-medium">${emp.contribution.toLocaleString()}</span>
                </div>
                <div className={`text-sm ${getAttendanceColor(emp.attendance)}`}>
                  {emp.attendance === "On Time" ? "Vaqtida" :
                   emp.attendance === "Late" ? "Kecha" :
                   "Davom etmagan"} {emp.checkIn !== "-" && `(${emp.checkIn})`}
                </div>
              </div>
            </div>

            {/* AI Recommendation */}
            {emp.status === "needs improvement" && (
              <div className="mt-3 p-2 rounded bg-warning/10 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  AI Tavsiya: Samaradorlikni oshirish bo‘yicha uchrashuvni rejalashtiring
                </span>
              </div>
            )}
            {emp.status === "excellent" && (
              <div className="mt-3 p-2 rounded bg-success/10 flex items-start gap-2">
                <Award className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  AI Tavsiya: Bonus yoki lavozim ko‘tarish haqida o‘ylang
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeMonitor;
