import { 
  BarChart3, 
  Shield, 
  Users, 
  Wallet, 
  BrainCircuit, 
  LineChart,
  Fingerprint,
  Globe
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI asosidagi tahlil",
    description: "Ilg‘or mashinaviy o‘rganish algoritmlari sizning moliyaviy ma’lumotlaringizni real vaqt rejimida tahlil qilib, foydali tavsiyalar va prognozlar beradi.",
    color: "text-primary",
  },
  {
    icon: Shield,
    title: "6 qatlamli biometrik xavfsizlik",
    description: "Harbiy darajadagi himoya: barmoq izi, yuz, iris, ovoz, imzo va parol orqali autentifikatsiya.",
    color: "text-success",
  },
  {
    icon: LineChart,
    title: "Real vaqtli pul oqimi",
    description: "Daromad va xarajatlaringizni onlayn kuzating. G‘ayrioddiy faoliyat yoki byudjet oshishlari haqida darhol ogohlantirish oling.",
    color: "text-warning",
  },
  {
    icon: Users,
    title: "Xodimlarni nazorat qilish",
    description: "AI asosidagi ko‘rsatkichlar orqali jamoangiz samaradorligi, davomati va hissasini kuzating.",
    color: "text-accent",
  },
  {
    icon: Wallet,
    title: "Shaxsiy moliya boshqaruvi",
    description: "Kundalik xarajatlarni boshqaring, jamg‘arma maqsadlarini belgilang va daromadni oshirish bo‘yicha shaxsiy tavsiyalar oling.",
    color: "text-primary",
  },
  {
    icon: BarChart3,
    title: "Biznes tahlil paneli",
    description: "Foyda/zarar tahlili, soliq hisobotlari va moliyaviy prognozlar uchun keng qamrovli boshqaruv panellari.",
    color: "text-success",
  },
  {
    icon: Fingerprint,
    title: "Xavfsiz autentifikatsiya",
    description: "Oxirigacha shifrlash va tokenli biometrik saqlash yordamida maxfiy ma’lumotlaringizni himoya qiling.",
    color: "text-warning",
  },
  {
    icon: Globe,
    title: "Ko‘p tilli qo‘llab-quvvatlash",
    description: "O‘zbek, rus va ingliz tillarida to‘liq interfeys hamda madaniy jihatdan moslashtirilgan moliyaviy maslahatlar.",
    color: "text-accent",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Sarlavha */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Zamonaviy moliya</span> uchun kuchli imkoniyatlar
          </h2>
          <p className="text-muted-foreground text-lg">
            Moliyaviy kelajagingizni boshqarish uchun kerak bo‘lgan barcha vositalar — ilg‘or sun’iy intellekt va korporativ darajadagi xavfsizlik bilan.
          </p>
        </div>

        {/* Imkoniyatlar jadvali */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="stat-card group cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
