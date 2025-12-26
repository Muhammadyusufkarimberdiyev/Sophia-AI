import { Wallet, TrendingUp, TrendingDown, Users, DollarSign, Clock } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import BusinessChart from "@/components/dashboard/BusinessChart";
import EmployeeMonitor from "@/components/dashboard/EmployeeMonitor";
import AIAdvisorPanel from "@/components/dashboard/AIAdvisorPanel";

const BusinessDashboard = () => {
  const today = new Date().toLocaleDateString("uz-UZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <DashboardLayout type="business">
      <div className="p-8">
        {/* Sarlavha */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Biznes Dashboard 📊</h1>
          <p className="text-muted-foreground">{today}</p>
        </div>

        {/* Statistika kartochkalari */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Umumiy Daromad"
            value="$2,450,000"
            change="+15.2% so‘nggi chorak bilan"
            changeType="positive"
            icon={DollarSign}
            iconColor="text-success"
          />
          <StatCard
            title="Sof Foyda"
            value="$850,000"
            change="+22.5% so‘nggi oy bilan"
            changeType="positive"
            icon={TrendingUp}
            iconColor="text-primary"
          />
          <StatCard
            title="Ishlab Chiqarish Xarajatlari"
            value="$425,000"
            change="-3.2% optimallashtirilgan"
            changeType="positive"
            icon={TrendingDown}
            iconColor="text-warning"
          />
          <StatCard
            title="Faol Xodimlar"
            value="48"
            change="Bugun 4 ta dam olishda"
            changeType="neutral"
            icon={Users}
            iconColor="text-accent"
          />
        </div>

        {/* Asosiy mazmun grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <BusinessChart type="cashflow" />
            <BusinessChart type="profit" />
          </div>
          <div className="lg:col-span-1">
            <AIAdvisorPanel type="business" />
          </div>
        </div>

        {/* Xodim monitoringi */}
        <EmployeeMonitor />

        {/* Tezkor amallar */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="stat-card hover:border-primary/50 cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Hisobot tayyorlash</h3>
                <p className="text-sm text-muted-foreground">Moliyaviy hisobotlarni eksport qilish</p>
              </div>
            </div>
          </div>

          <div className="stat-card hover:border-primary/50 cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Xodim maoshlarini to‘lash</h3>
                <p className="text-sm text-muted-foreground">Xodimlar maoshlarini hisoblash va to‘lash</p>
              </div>
            </div>
          </div>

          <div className="stat-card hover:border-primary/50 cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Davomat</h3>
                <p className="text-sm text-muted-foreground">Xodimlarning davomatini ko‘rish</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BusinessDashboard;
