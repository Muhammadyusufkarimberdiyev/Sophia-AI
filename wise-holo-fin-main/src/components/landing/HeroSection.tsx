import { ArrowRight, Sparkles, Shield, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.png";
import aiHologram from "@/assets/ai-hologram.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Fon rasmi */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Animatsiyali panjara */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--primary) / 0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Chap tomonda – matn */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-slide-up">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">
                Sun’iy intellekt asosidagi moliyaviy tahlil
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-slide-up delay-100">
              Moliyaning kelajagi{" "}
              <span className="text-gradient">sizning qo‘lingizda</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-slide-up delay-200">
              Bizning golografik sun’iy intellekt yordamchimiz orqali
              shaxsiylashtirilgan moliyaviy tahlillarni his eting. 
              Real vaqtli tahlil — shaxsiy va biznes moliyangizni boshqarishda.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up delay-300">
              <Link to="/auth">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow group"
                >
                  Bepul sinovni boshlash
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-secondary"
                >
                  Imkoniyatlarni ko‘rish
                </Button>
              </a>
            </div>

            {/* Statistikalar */}
            <div className="grid grid-cols-3 gap-6 mt-12 animate-slide-up delay-400">
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-gradient">
                  99.9%
                </div>
                <div className="text-sm text-muted-foreground">Aniqlik darajasi</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-gradient">
                  50K+
                </div>
                <div className="text-sm text-muted-foreground">Faol foydalanuvchilar</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-gradient">
                  6 qatlamli
                </div>
                <div className="text-sm text-muted-foreground">Xavfsizlik tizimi</div>
              </div>
            </div>
          </div>

          {/* O‘ng tomonda – gologramma */}
          <div className="relative flex justify-center items-center animate-fade-in delay-300">
            <div className="relative">
              {/* Orqa fon nuri */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full transform scale-75" />

              {/* Gologramma rasmi */}
              <img
                src={aiHologram}
                alt="Sun’iy intellekt yordamchisi"
                className="relative w-64 md:w-80 lg:w-96 hologram-glow float-animation"
                  style={{ borderRadius: "20px" }}
              />

              {/* Yon belgilar */}
              <div className="absolute -left-4 top-1/4 glass rounded-lg p-3 animate-slide-up delay-400">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">6 bosqichli xavfsizlik</span>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 glass rounded-lg p-3 animate-slide-up delay-500">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-success" />
                  <span className="text-sm font-medium">Real vaqtli tahlil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pastdagi skroll indikatori */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
