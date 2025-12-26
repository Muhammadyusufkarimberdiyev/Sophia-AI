import { Linkedin, Twitter, Github } from "lucide-react";

const team = [
  {
    name: "Muhammad Yusuf",
    role: "Asoschi va Bosh direktor (CEO)",
    bio: "Sun’iy intellekt va moliyaviy texnologiyalar bo‘yicha tajribaga ega ilg‘or tadbirkor.",
    avatar: "MY",
    social: { linkedin: "#", twitter: "#" },
  },
  {
    name: "Muhammad yusuf Karimberdiyev",
    role: "Texnik direktor (CTO)",
    bio: "10 yildan ortiq mashinaviy o‘rganish sohasidagi tajribasi bilan texnik yangiliklarga yetakchilik qiladi.",
    avatar: "AK",
    social: { linkedin: "#", github: "#" },
  },
  {
    name: "Sardor Alimov",
    role: "Xavfsizlik bo‘limi rahbari",
    bio: "Biometrik autentifikatsiya tizimlarida ixtisoslashgan kiberxavfsizlik mutaxassisi.",
    avatar: "SA",
    social: { linkedin: "#", twitter: "#" },
  },
  {
    name: "Nilufar Rahimova",
    role: "Mahsulot dizayneri",
    bio: "Murakkab ma’lumotlarni qulay va tushunarli interfeyslar orqali foydalanuvchiga yetkazadi.",
    avatar: "NR",
    social: { linkedin: "#", twitter: "#" },
  },
];

const TeamSection = () => {
  return (
    <section id="team" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Sarlavha */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Bizning <span className="text-gradient">Jamoamiz</span> bilan tanishing
          </h2>
          <p className="text-muted-foreground text-lg">
            Moliyaviy texnologiyalar sohasida inqilob yaratishga bel bog‘lagan fidoyi innovatorlar jamoasi.
          </p>
        </div>

        {/* Jamoa kartalari */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={member.name}
              className="stat-card text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Avatar */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground group-hover:scale-110 transition-transform duration-300">
                {member.avatar}
              </div>

              <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
              <p className="text-primary text-sm mb-3">{member.role}</p>
              <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>

              {/* Ijtimoiy tarmoqlar */}
              <div className="flex justify-center gap-3">
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {member.social.twitter && (
                  <a
                    href={member.social.twitter}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
                {member.social.github && (
                  <a
                    href={member.social.github}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
