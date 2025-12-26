import { useState } from "react";
import { Send, MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Xabar yuborildi!",
      description: "Biz sizga 24 soat ichida javob beramiz.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Manzil",
      content: "Toshkent, O‘zbekiston",
    },
    {
      icon: Mail,
      title: "Elektron pochta",
      content: "contact@hfsai.uz",
    },
    {
      icon: Phone,
      title: "Telefon",
      content: "+998 90 123 45 67",
    },
  ];

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Sarlavha */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Biz bilan <span className="text-gradient">aloqa qiling</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Savollaringiz bormi? Biz sizdan xabar olishdan mamnunmiz. Xabar yuboring, iloji boricha tezroq javob beramiz.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Aloqa formasi */}
          <div className="stat-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Ism</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ismingizni kiriting"
                    className="bg-secondary border-border"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sizning@email.com"
                    className="bg-secondary border-border"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Mavzu</label>
                <Input
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Qanday yordam bera olamiz?"
                  className="bg-secondary border-border"
                  required
                />
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Xabar</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Xabaringizni yozing..."
                  className="bg-secondary border-border min-h-[150px]"
                  required
                />
              </div>
              
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-sm">
                Xabarni yuborish
                <Send className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </div>

          {/* Aloqa ma'lumotlari */}
          <div className="space-y-6">
            {contactInfo.map((item) => (
              <div key={item.title} className="stat-card flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.content}</p>
                </div>
              </div>
            ))}

            {/* Xarita joyi (hozircha qo‘shimcha) */}
            <div className="stat-card h-48 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p>Interaktiv xarita tez orada qo‘shiladi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
