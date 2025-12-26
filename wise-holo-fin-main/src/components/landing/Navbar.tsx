import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import sophiaImage from "@/assets/logo.jpg";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Imkoniyatlar", href: "#features" },
    { name: "Biz haqimizda", href: "#about" },
    { name: "Jamoa", href: "#team" },
    { name: "Aloqa", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
  <img
  src={sophiaImage}
  alt="Sophia Sun’iy Intellekt Yordamchisi"
  className="relative w-10 md:w-10 hologram-glow rounded-full"
      style={{ borderRadius: "50%" }}
/>
  <span className="text-xl font-bold text-foreground">Sophia</span>
</Link>


        {/* Kompyuter uchun navigatsiya */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Tugmalar */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/auth">
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground"
            >
              Kirish
            </Button>
          </Link>
          <Link to="/auth">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-sm">
              Boshlash
            </Button>
          </Link>
        </div>

        {/* Mobil menyu tugmasi */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobil menyu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong mt-2 mx-4 rounded-xl p-6 animate-scale-in">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Link to="/auth" className="pt-4 border-t border-border">
              <Button className="w-full bg-primary text-primary-foreground">
                Boshlash
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
