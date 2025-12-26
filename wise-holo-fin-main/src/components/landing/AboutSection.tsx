
import sophiaImage from "@/assets/sophia.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Fon bezagi */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Chap tomonda — rasm */}
          <div className="relative flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl rounded-full" />
              <img
                src={sophiaImage}
                alt="Sophia Sun’iy Intellekt Yordamchisi"
                className="relative w-64 md:w-80 hologram-glow"
                  style={{ borderRadius: "20px" }}
              />
            </div>
          </div>

          {/* O‘ng tomonda — matn */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-gradient">Sophia</span> haqida
            </h2>
            
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
               Sophia — bu 
                moliyani boshqarish jarayonini tubdan o‘zgartiradigan ilg‘or sun’iy intellekt va 
                golografik interfeyslarni birlashtirgan inqilobiy platformadir.
              </p>
              
              <p className="leading-relaxed">
                Platforma aynan O‘zbekiston bozori uchun yaratilgan bo‘lib, mahalliy soliq 
                qonun-qoidalarini biladi, Humo va Uzcard kabi to‘lov tizimlari bilan integratsiyalashgan, 
                shuningdek, sizning ona tilingizda tavsiyalar beradi.
              </p>
              
              <p className="leading-relaxed">
                Agar siz kichik biznes egasi bo‘lib, ish jarayonlarini optimallashtirmoqchi bo‘lsangiz yoki 
                shunchaki shaxsiy moliyangizni nazorat ostiga olmoqchi bo‘lsangiz, H-FSAI sizga 
                zarur vosita va tahliliy yechimlarni taqdim etadi.
              </p>
            </div>

            {/* Statistikalar */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="stat-card">
                <div className="text-3xl font-bold text-gradient mb-1">$10M+</div>
                <div className="text-sm text-muted-foreground">Boshqarilayotgan aktivlar</div>
              </div>
              <div className="stat-card">
                <div className="text-3xl font-bold text-gradient mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">Doimiy AI yordam</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
