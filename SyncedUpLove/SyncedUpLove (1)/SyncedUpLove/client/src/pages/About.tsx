import { motion } from "framer-motion";
import { Stars, Heart, Users, Target, Compass } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50">
      {/* Hero Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-6"
            >
              <Stars className="h-16 w-16 text-primary mx-auto" />
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-primary">SyncedUp</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Connecting hearts through the wisdom of the stars. Discover how ancient astrological knowledge meets modern relationship science.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                At SyncedUp, we believe that understanding cosmic compatibility can transform relationships. Our mission is to provide accurate, insightful, and actionable astrological guidance that helps people build stronger, more harmonious connections.
              </p>
              <p className="text-lg text-gray-600">
                We combine traditional astrological wisdom with modern relationship psychology to offer comprehensive compatibility analysis that goes beyond simple sun sign matching.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary/20 to-yellow-500/20 rounded-3xl p-8 text-center">
                <Heart className="h-24 w-24 text-primary mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Scores, Seamless Sync</h3>
                <p className="text-gray-600">
                  Our tagline reflects our commitment to providing intelligent compatibility scores that create seamless synchronization between partners.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Makes Us Different
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive approach to astrological compatibility sets us apart from simple horoscope matching.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Precision Analysis",
                description: "We analyze multiple astrological factors including sun, moon, rising signs, and planetary positions for accurate compatibility assessment."
              },
              {
                icon: Users,
                title: "Relationship Focus",
                description: "Our insights are specifically designed to help couples understand each other better and improve their relationship dynamics."
              },
              {
                icon: Compass,
                title: "Actionable Guidance",
                description: "Beyond compatibility scores, we provide practical suggestions and strategies for enhancing your relationship connection."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-lg bg-white shadow-lg"
              >
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Story
            </h2>
            
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-6">
                SyncedUp was born from a simple observation: while astrology has guided relationships for thousands of years, 
                most compatibility tools only scratch the surface. We wanted to create something deeper, more meaningful, 
                and truly helpful for modern relationships.
              </p>
              
              <p className="mb-6">
                Our team of astrologists and relationship experts spent years developing algorithms that consider not just 
                basic zodiac compatibility, but the complex interplay of celestial influences that shape our personalities 
                and relationship dynamics.
              </p>
              
              <p>
                Today, SyncedUp helps thousands of couples understand their cosmic connection and build stronger, 
                more harmonious relationships through the wisdom of the stars.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🎯",
                title: "Accuracy",
                description: "We strive for the most precise astrological calculations and interpretations."
              },
              {
                icon: "💝",
                title: "Empathy",
                description: "We understand that relationships are deeply personal and treat each reading with care."
              },
              {
                icon: "🌟",
                title: "Growth",
                description: "We believe every relationship has the potential for growth and improvement."
              },
              {
                icon: "🔒",
                title: "Privacy",
                description: "Your personal information and readings are completely confidential and secure."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}