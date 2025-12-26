import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Zap, User, Briefcase, ArrowRight, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import sophiaImage from "@/assets/sophia.jpg"; 
import logoImage from "@/assets/logo.jpg";
type AuthMode = "login" | "signup" | "role";

const AuthPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMode("role"); // Login yoki Signup tugagandan keyin role tanlashga o'tadi
  };

  const handleRoleSelect = (role: "user" | "business") => {
    toast({
      title: "Sophia ga xush kelibsiz!",
      description: `Siz endi ${role === "user" ? "Shaxsiy foydalanuvchi" : "Biznes egasi"} sifatida tizimga kirdingiz.`,
    });
    navigate(role === "user" ? "/user/dashboard" : "/business/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Chap tomondagi form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
        <img
    src={logoImage}
    alt="Sophia"
    className="w-10 h-10 rounded-full"
  />
            <span className="text-xl font-bold">Sophia</span>
          </div>

          {/* Login yoki Signup formasi */}
          {mode !== "role" ? (
            <>
              <h1 className="text-3xl font-bold mb-2">
                {mode === "login" ? "Xush kelibsiz" : "Hisob yaratish"}
              </h1>
              <p className="text-muted-foreground mb-8">
                {mode === "login" 
                  ? "Dashboardga kirish uchun ma'lumotlaringizni kiriting" 
                  : "AI yordamida moliyaviy boshqaruvni boshlang"}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="To‘liq ism"
                    className="bg-secondary border-border h-12"
                    required
                  />
                )}

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@misol.uz"
                    className="bg-secondary border-border h-12 pl-10"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    className="bg-secondary border-border h-12 pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <Button type="submit" className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 glow-sm flex items-center justify-center gap-2">
                  {mode === "login" ? "Kirish" : "Hisob yaratish"} <ArrowRight className="w-4 h-4"/>
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                {mode === "login" ? "Hisobingiz yo‘qmi?" : "Allaqachon hisobingiz bormi?"}
                <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="text-primary hover:underline ml-1">
                  {mode === "login" ? "Ro‘yxatdan o‘tish" : "Kirish"}
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-2">Rolni tanlang</h1>
              <p className="text-muted-foreground mb-8">Sophia dan qanday foydalanishni tanlang</p>

              <div className="space-y-4">
                <button
                  onClick={() => handleRoleSelect("user")}
                  className="w-full stat-card text-left group hover:border-primary/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Shaxsiy foydalanuvchi</h3>
                      <p className="text-muted-foreground text-sm">
                        Shaxsiy xarajatlarni kuzatish, tejash maqsadlari va AI tavsiyalarini olish
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"/>
                  </div>
                </button>

                <button
                  onClick={() => handleRoleSelect("business")}
                  className="w-full stat-card text-left group hover:border-primary/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Biznes egasi</h3>
                      <p className="text-muted-foreground text-sm">
                        Xodimlarni boshqarish, biznes tahlillari, buxgalteriya va naqd pul oqimini kuzatish
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"/>
                  </div>
                </button>

                <button onClick={() => setMode("login")} className="mt-6 text-sm text-muted-foreground hover:text-foreground">
                  ← Login sahifasiga qaytish
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* O‘ng tomondagi vizual */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-card/30 relative overflow-hidden">
  <div className="absolute inset-0 opacity-20"
       style={{
         backgroundImage: `linear-gradient(hsl(var(--primary)/0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)/0.1) 1px, transparent 1px)`,
         backgroundSize: '40px 40px',
       }}
  />
  
  <div className="relative z-10 flex flex-col items-center justify-center text-center">
    <div className="relative mb-8">
      <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"/>
      <img 
        src={sophiaImage} 
        alt="AI Moliyaviy Maslahatchi" 
        className="relative w-72 hologram-glow float-animation rounded-xl"
      />
    </div>
    <h2 className="text-2xl font-bold mb-2">Sizning AI Moliyaviy Maslahatchingiz</h2>
    <p className="text-muted-foreground max-w-sm mx-auto">
      24/7 shaxsiy moliyaviy tavsiyalarni taqdim etuvchi ilg‘or AI texnologiyasi
    </p>
  </div>
</div>

      </div>
 
  );
};

export default AuthPage;
