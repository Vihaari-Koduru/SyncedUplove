import { useState } from "react";
import { motion } from "framer-motion";
import { Stars, Heart, Sparkles } from "lucide-react";
import CompatibilityForm from "../components/CompatibilityForm";
import CompatibilityResults from "../components/CompatibilityResults";
import { CompatibilityResponse } from "@shared/schema";

export default function Home() {
  const [results, setResults] = useState<CompatibilityResponse | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculationStart = () => {
    setIsCalculating(true);
  };

  const handleCalculationSubmit = (result: CompatibilityResponse) => {
    setResults(result);
    setIsCalculating(false);
  };

  const handleStartOver = () => {
    setResults(null);
    setIsCalculating(false);
  };

  if (results) {
    return <CompatibilityResults results={results} onStartOver={handleStartOver} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-yellow-600/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-6"
            >
              <Stars className="h-16 w-16 text-primary mx-auto" />
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-primary">SyncedUp</span> Compatibility
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover your relationship compatibility through the ancient wisdom of astrology. 
              Get personalized insights and guidance for your cosmic connection.
            </p>

            <div className="flex items-center justify-center space-x-8 mb-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="flex items-center space-x-2 text-primary"
              >
                <Heart className="h-6 w-6" />
                <span className="font-medium">Relationship Insights</span>
              </motion.div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="flex items-center space-x-2 text-primary"
              >
                <Sparkles className="h-6 w-6" />
                <span className="font-medium">Personalized Guidance</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CompatibilityForm 
              onCalculationStart={handleCalculationStart}
              onCalculationComplete={handleCalculationSubmit}
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SyncedUp?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our advanced astrological algorithm considers multiple cosmic factors to provide you with the most accurate compatibility insights.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Comprehensive Analysis",
                description: "We analyze sun signs, moon signs, rising signs, and planetary positions for complete compatibility assessment.",
                icon: "🌟"
              },
              {
                title: "Personalized Insights",
                description: "Get tailored advice and improvement suggestions based on your unique astrological profiles.",
                icon: "💫"
              },
              {
                title: "Expert Guidance",
                description: "Our readings are based on traditional astrological principles refined with modern relationship psychology.",
                icon: "🔮"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-lg bg-white shadow-lg"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}