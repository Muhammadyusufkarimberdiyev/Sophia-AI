import { Link } from "react-router-dom";
import { Zap, Github, Twitter, Linkedin, Mail } from "lucide-react";
import sophiaLogo from "@/assets/logo.jpg";

const Footer = () => {
  const footerLinks = {
    product: [
      { name: "Imkoniyatlar", href: "#features" },
      { name: "Narxlar", href: "#" },
      { name: "Xavfsizlik", href: "#" },
      { name: "Yo‘l xaritasi", href: "#" },
    ],
    company: [
      { name: "Biz haqimizda", href: "#about" },
      { name: "Jamoa", href: "#team" },
      { name: "Karyera", href: "#" },
      { name: "Matbuot", href: "#" },
    ],
    resources: [
      { name: "Hujjatlar", href: "#" },
      { name: "API ma’lumotnomasi", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Yordam", href: "#contact" },
    ],
    legal: [
      { name: "Maxfiylik siyosati", href: "#" },
      { name: "Foydalanish shartlari", href: "#" },
      { name: "Cookie siyosati", href: "#" },
    ],
  };

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brend qismi */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
           <img
    src={sophiaLogo}
    alt="Sophia Logo"
    className="w-10 h-10 rounded-xl object-cover"
  />
              <span className="text-xl font-bold">Sophia</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              Secure, Omni-Aware, Personalized Holographic Intelligence Assistant —
xavfsiz, vaziyatdan xabardor, foydalanuvchiga moslashgan va golografik ko‘rinishda ishlaydigan aqlli sun’iy intellekt yordamchisi.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Havolalar bo‘limlari */}
          <div>
            <h3 className="font-semibold mb-4">Mahsulot</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Kompaniya</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resurslar</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Huquqiy</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pastki qism */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Sophia. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-muted-foreground text-sm">
            Myu tomonidan O‘zbekistonda yaratilgan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
