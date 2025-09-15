import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { zodiacSigns } from "@/lib/zodiac";
import { Calendar, Star, Sun, Moon } from "lucide-react";

// Daily horoscope data structure
interface DailyHoroscope {
  sign: string;
  date: string;
  general: string;
  love: string;
  career: string;
  health: string;
  luckyNumber: number;
  luckyColor: string;
  compatibility: string;
}

// Generate daily horoscopes based on current date and sign characteristics
function generateDailyHoroscope(sign: string): DailyHoroscope {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  
  // Use deterministic generation based on sign and date
  const signIndex = zodiacSigns.findIndex(z => z.name === sign);
  const seed = dayOfYear + signIndex;
  
  const horoscopes = {
    general: [
      "Today brings new opportunities for growth and self-discovery. Trust your intuition as you navigate the day's challenges.",
      "The cosmic energies are aligned in your favor today. Focus on communication and building meaningful connections.",
      "A day of reflection and inner wisdom awaits. Take time to appreciate the beauty around you and within yourself.",
      "Dynamic energy surrounds you today. Channel this power into creative pursuits and personal projects.",
      "Balance is key today. Find harmony between your professional responsibilities and personal desires.",
      "Your natural leadership qualities shine bright today. Others will look to you for guidance and inspiration.",
      "Emotional depth and sensitivity are highlighted today. Trust your feelings and embrace vulnerability as strength.",
      "Adventure calls to you today. Be open to new experiences and unexpected journeys, both literal and metaphorical.",
      "Practical matters require your attention today. Focus on organization and building solid foundations for the future.",
      "Innovation and originality are your superpowers today. Think outside the box and embrace your unique perspective.",
      "Creativity flows through you like a river today. Express yourself through art, music, or any form of creative outlet.",
      "Compassion and empathy guide your interactions today. Your gentle nature will bring healing to those around you."
    ],
    love: [
      "Romance is in the air for committed relationships. Single? A meaningful encounter may be on the horizon.",
      "Communication is key in your relationships today. Express your feelings openly and listen with your heart.",
      "Deep emotional connections are favored today. Share your dreams and vulnerabilities with someone special.",
      "Passion and excitement energize your love life. Plan something adventurous with your partner.",
      "Stability and commitment themes emerge in relationships. It's a good day for serious conversations about the future.",
      "Your charm and magnetism are irresistible today. Use this energy to strengthen existing bonds or attract new love.",
      "Nurturing and caring for loved ones brings you joy today. Small gestures of kindness make a big impact.",
      "Freedom and independence in relationships are highlighted. Give your partner space while maintaining connection.",
      "Traditional values and long-term commitment are favored. Consider taking your relationship to the next level.",
      "Unexpected romantic surprises may come your way. Stay open to unconventional expressions of love.",
      "Artistic and creative collaboration with your partner brings you closer. Share your inspirations together.",
      "Emotional healing in relationships is possible today. Forgiveness and understanding open new doors to intimacy."
    ],
    career: [
      "Leadership opportunities present themselves today. Step up and show your capabilities to superiors.",
      "Networking and collaboration lead to exciting possibilities. Reach out to colleagues and industry contacts.",
      "Research and analysis are favored today. Dig deep into projects and pay attention to important details.",
      "Creative problem-solving is your strength today. Approach challenges with innovation and fresh perspective.",
      "Financial matters require careful consideration. Review budgets and investment opportunities thoroughly.",
      "Your natural talents shine in the workplace today. Confidence and competence open doors to advancement.",
      "Team collaboration and emotional intelligence drive success today. Support your colleagues and build alliances.",
      "Big picture thinking and strategic planning are highlighted. Focus on long-term goals and expansion.",
      "Steady progress and methodical work pay off today. Persistence and dedication lead to recognition.",
      "Technology and innovation play key roles in your work today. Embrace new tools and modern approaches.",
      "Artistic and creative projects receive special favor today. Your imagination and vision inspire others.",
      "Service to others through your work brings deep satisfaction today. Focus on how you can help and heal."
    ],
    health: [
      "High energy levels support physical activities today. Consider trying a new workout or sport.",
      "Mental clarity and focus are enhanced today. It's an excellent time for meditation or mindfulness practices.",
      "Emotional balance contributes to overall wellness today. Practice stress-reduction techniques and self-care.",
      "Vitality and strength are your allies today. Push yourself physically but remember to rest and recover.",
      "Digestive health is highlighted today. Pay attention to nutrition and choose nourishing, wholesome foods.",
      "Cardiovascular health benefits from moderate exercise today. Take a walk or engage in heart-healthy activities.",
      "Emotional eating patterns may surface today. Practice mindful eating and honor your body's true needs.",
      "Adventure and outdoor activities boost your physical and mental health today. Connect with nature.",
      "Bone and joint health require attention today. Consider yoga, stretching, or other flexibility exercises.",
      "Nervous system balance is important today. Avoid overstimulation and create calming environments.",
      "Creative expression supports mental health today. Engage in art, music, or other therapeutic activities.",
      "Holistic healing approaches are especially effective today. Consider alternative wellness practices."
    ]
  };
  
  const luckyNumbers = [1, 3, 7, 9, 11, 13, 17, 21, 23, 27, 31, 37];
  const luckyColors = ["Golden Yellow", "Emerald Green", "Royal Blue", "Deep Purple", "Crimson Red", "Silver White", "Sunset Orange", "Ocean Teal", "Rose Pink", "Forest Green", "Midnight Blue", "Warm Amber"];
  const compatibleSigns = zodiacSigns.map(z => z.name);
  
  return {
    sign,
    date: today.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    general: horoscopes.general[seed % horoscopes.general.length],
    love: horoscopes.love[seed % horoscopes.love.length],
    career: horoscopes.career[seed % horoscopes.career.length],
    health: horoscopes.health[seed % horoscopes.health.length],
    luckyNumber: luckyNumbers[seed % luckyNumbers.length],
    luckyColor: luckyColors[seed % luckyColors.length],
    compatibility: compatibleSigns[(seed + 3) % compatibleSigns.length]
  };
}

export default function Horoscopes() {
  const [selectedSign, setSelectedSign] = useState<string>("Aries");
  const [horoscope, setHoroscope] = useState<DailyHoroscope | null>(null);

  useEffect(() => {
    setHoroscope(generateDailyHoroscope(selectedSign));
  }, [selectedSign]);

  const signColors = {
    "Aries": "bg-red-100 text-red-800",
    "Taurus": "bg-green-100 text-green-800",
    "Gemini": "bg-yellow-100 text-yellow-800",
    "Cancer": "bg-blue-100 text-blue-800",
    "Leo": "bg-orange-100 text-orange-800",
    "Virgo": "bg-gray-100 text-gray-800",
    "Libra": "bg-pink-100 text-pink-800",
    "Scorpio": "bg-purple-100 text-purple-800",
    "Sagittarius": "bg-indigo-100 text-indigo-800",
    "Capricorn": "bg-stone-100 text-stone-800",
    "Aquarius": "bg-cyan-100 text-cyan-800",
    "Pisces": "bg-teal-100 text-teal-800"
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Daily Horoscopes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover what the stars have in store for you today. Get personalized insights 
            for love, career, health, and general guidance based on your zodiac sign.
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <Calendar className="w-5 h-5" />
            <span>{new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
        </section>

        {/* Zodiac Sign Selector */}
        <section className="mb-12">
          <h2 className="font-serif text-2xl text-center text-primary mb-8">Choose Your Zodiac Sign</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-4">
            {zodiacSigns.map((sign) => (
              <motion.button
                key={sign.name}
                onClick={() => setSelectedSign(sign.name)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedSign === sign.name
                    ? "border-primary bg-primary text-white shadow-lg"
                    : "border-gray-200 bg-white hover:border-primary/50 hover:bg-primary/5"
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">
                    {sign.name === "Aries" && "♈"}
                    {sign.name === "Taurus" && "♉"}
                    {sign.name === "Gemini" && "♊"}
                    {sign.name === "Cancer" && "♋"}
                    {sign.name === "Leo" && "♌"}
                    {sign.name === "Virgo" && "♍"}
                    {sign.name === "Libra" && "♎"}
                    {sign.name === "Scorpio" && "♏"}
                    {sign.name === "Sagittarius" && "♐"}
                    {sign.name === "Capricorn" && "♑"}
                    {sign.name === "Aquarius" && "♒"}
                    {sign.name === "Pisces" && "♓"}
                  </div>
                  <div className="text-xs font-medium">{sign.name}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Daily Horoscope Display */}
        {horoscope && (
          <motion.section
            key={selectedSign}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <Card className="bg-white rounded-xl shadow-lg overflow-hidden">
              <CardHeader className="bg-primary text-white px-8 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-3xl md:text-4xl mb-2">{horoscope.sign}</h2>
                    <p className="text-green-100">{horoscope.date}</p>
                  </div>
                  <div className="text-6xl opacity-80">
                    {selectedSign === "Aries" && "♈"}
                    {selectedSign === "Taurus" && "♉"}
                    {selectedSign === "Gemini" && "♊"}
                    {selectedSign === "Cancer" && "♋"}
                    {selectedSign === "Leo" && "♌"}
                    {selectedSign === "Virgo" && "♍"}
                    {selectedSign === "Libra" && "♎"}
                    {selectedSign === "Scorpio" && "♏"}
                    {selectedSign === "Sagittarius" && "♐"}
                    {selectedSign === "Capricorn" && "♑"}
                    {selectedSign === "Aquarius" && "♒"}
                    {selectedSign === "Pisces" && "♓"}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                {/* General Horoscope */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-5 h-5 text-[#D4B06A]" />
                    <h3 className="font-semibold text-xl text-primary">General Outlook</h3>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed">{horoscope.general}</p>
                </div>

                {/* Specific Areas */}
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  {/* Love */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                        <span className="text-pink-600">💖</span>
                      </div>
                      <h4 className="font-semibold text-primary">Love & Relationships</h4>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{horoscope.love}</p>
                  </div>

                  {/* Career */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-600">💼</span>
                      </div>
                      <h4 className="font-semibold text-primary">Career & Finance</h4>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{horoscope.career}</p>
                  </div>

                  {/* Health */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <span className="text-green-600">🌿</span>
                      </div>
                      <h4 className="font-semibold text-primary">Health & Wellness</h4>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{horoscope.health}</p>
                  </div>
                </div>

                {/* Lucky Elements */}
                <div className="bg-[#F5F0E5] rounded-lg p-6">
                  <h4 className="font-semibold text-primary mb-4">Today's Lucky Elements</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🔢</div>
                      <p className="text-sm text-gray-500 mb-1">Lucky Number</p>
                      <p className="font-semibold text-[#D4B06A]">{horoscope.luckyNumber}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl mb-1">🎨</div>
                      <p className="text-sm text-gray-500 mb-1">Lucky Color</p>
                      <p className="font-semibold text-[#D4B06A]">{horoscope.luckyColor}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl mb-1">💫</div>
                      <p className="text-sm text-gray-500 mb-1">Compatible Sign</p>
                      <Badge className={signColors[horoscope.compatibility as keyof typeof signColors]}>
                        {horoscope.compatibility}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>
        )}

        {/* Zodiac Information Grid */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-center text-primary mb-12">
            Zodiac Sign Guide
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zodiacSigns.map((sign, index) => (
              <motion.div
                key={sign.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-white rounded-xl shadow-md h-full hover:shadow-lg transition-shadow duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-3xl">
                        {sign.name === "Aries" && "♈"}
                        {sign.name === "Taurus" && "♉"}
                        {sign.name === "Gemini" && "♊"}
                        {sign.name === "Cancer" && "♋"}
                        {sign.name === "Leo" && "♌"}
                        {sign.name === "Virgo" && "♍"}
                        {sign.name === "Libra" && "♎"}
                        {sign.name === "Scorpio" && "♏"}
                        {sign.name === "Sagittarius" && "♐"}
                        {sign.name === "Capricorn" && "♑"}
                        {sign.name === "Aquarius" && "♒"}
                        {sign.name === "Pisces" && "♓"}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-primary">{sign.name}</h3>
                        <p className="text-sm text-gray-500">
                          {sign.start.month}/{sign.start.day} - {sign.end.month}/{sign.end.day}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Element:</span>
                        <Badge className={signColors[sign.name as keyof typeof signColors]}>
                          {sign.name === "Aries" || sign.name === "Leo" || sign.name === "Sagittarius" ? "Fire" :
                           sign.name === "Taurus" || sign.name === "Virgo" || sign.name === "Capricorn" ? "Earth" :
                           sign.name === "Gemini" || sign.name === "Libra" || sign.name === "Aquarius" ? "Air" : "Water"}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Quality:</span>
                        <span className="font-medium">
                          {sign.name === "Aries" || sign.name === "Cancer" || sign.name === "Libra" || sign.name === "Capricorn" ? "Cardinal" :
                           sign.name === "Taurus" || sign.name === "Leo" || sign.name === "Scorpio" || sign.name === "Aquarius" ? "Fixed" : "Mutable"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Ruler:</span>
                        <span className="font-medium">
                          {sign.name === "Aries" ? "Mars" :
                           sign.name === "Taurus" || sign.name === "Libra" ? "Venus" :
                           sign.name === "Gemini" || sign.name === "Virgo" ? "Mercury" :
                           sign.name === "Cancer" ? "Moon" :
                           sign.name === "Leo" ? "Sun" :
                           sign.name === "Scorpio" ? "Pluto" :
                           sign.name === "Sagittarius" ? "Jupiter" :
                           sign.name === "Capricorn" ? "Saturn" :
                           sign.name === "Aquarius" ? "Uranus" : "Neptune"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-primary/10 to-[#D4B06A]/10 rounded-xl shadow-md">
            <CardContent className="p-8">
              <h2 className="font-serif text-2xl md:text-3xl text-primary mb-4">
                Want More Personalized Insights?
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                While daily horoscopes provide general guidance, our compatibility calculator 
                offers deep, personalized insights based on your specific birth details and 
                those of your partner.
              </p>
              <button 
                onClick={() => window.location.href = '/'}
                className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-200"
              >
                Calculate Your Compatibility
              </button>
            </CardContent>
          </Card>
        </section>
      </motion.div>
    </div>
  );
}