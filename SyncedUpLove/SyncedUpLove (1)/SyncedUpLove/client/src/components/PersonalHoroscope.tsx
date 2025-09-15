import { motion } from "framer-motion";
import { PersonHoroscope } from "@shared/schema";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Zodiac icons mapping
const zodiacIcons: Record<string, string> = {
  "Aries": "fire",
  "Taurus": "leaf",
  "Gemini": "wind",
  "Cancer": "droplet",
  "Leo": "sun",
  "Virgo": "mountain-snow",
  "Libra": "balance-scale",
  "Scorpio": "hurricane",
  "Sagittarius": "target",
  "Capricorn": "pyramid",
  "Aquarius": "waves",
  "Pisces": "fish"
};

type Props = {
  person: PersonHoroscope;
  color: "primary" | "secondary";
};

export default function PersonalHoroscopeCard({ person, color }: Props) {
  const headerBgColor = color === "primary" ? "bg-primary" : "bg-[#D4B06A]";
  const iconBgColor = color === "primary" ? "bg-primary/20" : "bg-[#D4B06A]/20";
  const iconTextColor = color === "primary" ? "text-primary" : "text-[#D4B06A]";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white rounded-xl shadow-md overflow-hidden h-full">
        <CardHeader className={`${headerBgColor} text-white px-6 py-4`}>
          <h3 className="font-serif text-xl">{person.name}'s Horoscope</h3>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className={`rounded-full ${iconBgColor} p-3`}>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className={`${iconTextColor}`}
              >
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 2v20"/>
                <path d="M12 12h8.4"/>
                <path d="M12 12 7 6.6"/>
              </svg>
            </div>
            <div>
              <h4 className="font-medium">{person.sign.name}</h4>
              <p className="text-sm text-gray-500">
                {person.sign.element} Sign • {person.sign.quality} • Ruled by {person.sign.ruler}
              </p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">{person.description}</p>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Moon Sign:</span>
              <span className="font-medium">{person.moonSign}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Rising Sign:</span>
              <span className="font-medium">{person.risingSign}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Venus:</span>
              <span className="font-medium">{person.venus}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Mars:</span>
              <span className="font-medium">{person.mars}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
