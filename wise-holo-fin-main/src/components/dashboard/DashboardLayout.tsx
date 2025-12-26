import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import sophiaImage from "@/assets/logo.jpg";
import {
  Home,
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Target,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
  type: "user" | "business";
}

const userNavItems = [
  { name: "Boshqaruv paneli", icon: Home, href: "/user/dashboard" },
  { name: "Daromad", icon: ArrowDownLeft, href: "/user/income" },
  { name: "Xarajatlar", icon: ArrowUpRight, href: "/user/expenses" },
  { name: "Maqsadlar", icon: Target, href: "/user/goals" },
  { name: "Tahlil", icon: BarChart3, href: "/user/analytics" },
  { name: "Bildirishnomalar", icon: Bell, href: "/user/alerts" },
  { name: "Sozlamalar", icon: Settings, href: "/user/settings" },
];

const businessNavItems = [
  { name: "Boshqaruv paneli", icon: Home, href: "/business/dashboard" },
  { name: "Hisob-kitob", icon: Wallet, href: "/business/accounting" },
  { name: "Xodimlar", icon: User, href: "/business/employees" },
  { name: "Naqd pul oqimi", icon: ArrowDownLeft, href: "/business/cashflow" },
  { name: "Tahlil", icon: BarChart3, href: "/business/analytics" },
  { name: "Bildirishnomalar", icon: Bell, href: "/business/alerts" },
  { name: "Sozlamalar", icon: Settings, href: "/business/settings" },
];

const DashboardLayout = ({ children, type }: DashboardLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = type === "user" ? userNavItems : businessNavItems;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed md:static inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={sophiaImage} alt="Sophia" className="w-10 h-10 rounded-full" />
            <span className="text-xl font-bold">Sophia</span>
          </Link>

          {/* Close button (mobile) */}
          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "nav-link",
                  isActive && "active"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Profile + Logout */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground">
              {type === "user" ? "MY" : "BO"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm truncate">
                {type === "user" ? "Muhammad Yusuf" : "Biznes Egasi"}
              </div>
              <div className="text-xs text-muted-foreground truncate">
                {type === "user" ? "Shaxsiy Hisob" : "Biznes Hisob"}
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-2 w-full nav-link text-destructive hover:bg-destructive/10"
          >
            <LogOut className="w-5 h-5" />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Mobile header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu />
          </button>
          <span className="font-bold">Sophia</span>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
