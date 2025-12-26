import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import ExpenseChart from "@/components/dashboard/ExpenseChart";
import AIAdvisorPanel from "@/components/dashboard/AIAdvisorPanel";

const UserDashboard = () => {
  const today = new Date().toLocaleDateString("uz-UZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <DashboardLayout type="user">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Xayrli tong! 👋</h1>
          <p className="text-muted-foreground">{today}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <StatCard
            title="Umumiy Balans"
            value="$1,245,000"
            change="+8.5% bu oy"
            changeType="positive"
            icon={Wallet}
            iconColor="text-primary"
          />
          <StatCard
            title="Oylik Daromad"
            value="$850,000"
            change="+12.3% o‘tgan oyga nisbatan"
            changeType="positive"
            icon={TrendingUp}
            iconColor="text-success"
          />
          <StatCard
            title="Oylik Xarajatlar"
            value="$425,000"
            change="+5.2% byudjetdan oshgan"
            changeType="negative"
            icon={TrendingDown}
            iconColor="text-destructive"
          />
          <StatCard
            title="Jamg‘arma Maqsadi"
            value="$75,000"
            change="68% maqsadga yetdi"
            changeType="neutral"
            icon={PiggyBank}
            iconColor="text-warning"
          />
        </div>

        {/* Charts and AI Panel */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ExpenseChart type="area" />
            <ExpenseChart type="bar" />
          </div>
          <div className="lg:col-span-1">
            <AIAdvisorPanel type="user" />
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="mt-8 stat-card">
          <h3 className="text-lg font-semibold mb-4">So‘nggi Tranzaksiyalar</h3>
          <div className="space-y-3">
            {[
              { name: "Oziq-ovqat do‘koni", amount: -85.50, date: "Bugun", category: "Oziq-ovqat" },
              { name: "Ish Haqi", amount: 3500.00, date: "Kecha", category: "Daromad" },
              { name: "Netflix Obuna", amount: -15.99, date: "18 Dek", category: "Ko‘ngilochar" },
              { name: "Elektr To‘lovi", amount: -120.00, date: "17 Dek", category: "Hisoblar" },
              { name: "Freelance To‘lov", amount: 500.00, date: "16 Dek", category: "Daromad" },
            ].map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.amount > 0 ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                  }`}>
                    {tx.amount > 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="font-medium">{tx.name}</div>
                    <div className="text-sm text-muted-foreground">{tx.category}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-mono font-medium ${tx.amount > 0 ? "text-success" : "text-foreground"}`}>
                    {tx.amount > 0 ? "+" : ""}{tx.amount.toLocaleString("uz-UZ", { style: "currency", currency: "USD" })}
                  </div>
                  <div className="text-sm text-muted-foreground">{tx.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
