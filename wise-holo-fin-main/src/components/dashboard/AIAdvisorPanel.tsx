import { useState } from "react";
import { Send, Lightbulb } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import aiHologram from "@/assets/sophia.jpg";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIAdvisorPanelProps {
  type: "user" | "business";
}

const AIAdvisorPanel = ({ type }: AIAdvisorPanelProps) => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        type === "user"
          ? "Salom! Ushbu oyda sizning xarajatlaringiz byudjetdan 5,2% ko‘p bo‘ldi. Transport va ovqatlanish xarajatlarini 15% ga kamaytirish orqali oyiga taxminan $65 tejashingiz mumkin! 🎯"
          : "Xayrli tong! Sizning biznes daromadingiz o‘tgan oyga nisbatan 12,3% ga oshgan. 3 nafar xodim alohida yuqori samaradorlik ko‘rsatgan. Ularning bonuslarini ko‘rib chiqishni tavsiya qilaman.",
    },
  ]);

  const tips =
    type === "user"
      ? [
          "Maslahat: Haftasiga 2 kun uyda ovqat tayyorlash orqali $40 tejashingiz mumkin!",
          "Maslahat: Obuna xarajatlaringiz o‘rtacha qiymatdan 20% yuqori. Ularni ko‘rib chiqing.",
        ]
      : [
          "Ogohlantirish: Naqd oqim prognozida keyingi oyda mablag‘ yetishmovchiligi ehtimoli mavjud.",
          "Maslahat: 23-xodim jamoa o‘rtacha ko‘rsatkichidan 15% samaraliroq ishlamoqda.",
        ];

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: "user", content: input }]);
    setInput("");

    // Sun'iy intellekt javobini simulyatsiya qilish
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "So‘rovingiz tahlil qilinmoqda. Moliyaviy ma’lumotlaringiz asosida, avvalo doimiy xarajatlarni optimallashtirishga e’tibor qaratishni tavsiya qilaman. Batafsil tahlilni ko‘rishni xohlaysizmi?",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="stat-card h-full flex flex-col">
      <h3 className="text-lg font-semibold mb-4">AI Shaxsiy Maslahatchi</h3>

      {/* Gologramma avatori */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
          <img
            src={aiHologram}
            alt="AI Maslahatchi"
            className="relative w-50 h-50 hologram-glow"
               style={{ borderRadius: "40px" }}
          />
        </div>
      </div>

      {/* Xabarlar */}
      <div className="flex-1 overflow-auto space-y-3 mb-4 max-h-64">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg text-sm ${
              msg.role === "assistant"
                ? "bg-secondary text-foreground"
                : "bg-primary/20 text-foreground ml-4"
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      {/* Maslahatlar */}
      <div className="space-y-2 mb-4">
        {tips.map((tip, i) => (
          <div
            key={i}
            className="flex items-start gap-2 p-2 rounded bg-warning/10 text-sm"
          >
            <Lightbulb className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{tip}</span>
          </div>
        ))}
      </div>

      {/* Foydalanuvchi kiritishi */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="AI maslahatchingizdan so‘rang..."
          className="bg-secondary border-border"
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
        />
        <Button
          onClick={handleSend}
          size="icon"
          className="bg-primary text-primary-foreground shrink-0"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default AIAdvisorPanel;
