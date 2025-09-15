import { motion } from "framer-motion";
import { ImprovementSuggestion } from "@shared/schema";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MessageSquare, Heart, Scale, RefreshCw, HeartHandshake, Leaf } from "lucide-react";

// Map suggestion icons to Lucide icons
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "comments":
      return <MessageSquare className="text-[#D4B06A]" />;
    case "heart":
      return <Heart className="text-[#D4B06A]" />;
    case "balance-scale":
      return <Scale className="text-[#D4B06A]" />;
    case "sync":
      return <RefreshCw className="text-[#D4B06A]" />;
    case "hand-holding-heart":
      return <HeartHandshake className="text-[#D4B06A]" />;
    case "seedling":
      return <Leaf className="text-[#D4B06A]" />;
    default:
      return <MessageSquare className="text-[#D4B06A]" />;
  }
};

type Props = {
  suggestions: ImprovementSuggestion[];
};

export default function ImprovementSuggestions({ suggestions }: Props) {
  return (
    <Card className="bg-white rounded-xl shadow-md overflow-hidden">
      <CardHeader className="bg-[#8C7651] text-white px-6 py-4">
        <h3 className="font-serif text-xl">Ways to Improve Your Relationship</h3>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {suggestions.map((suggestion, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0 rounded-full bg-[#D4B06A]/20 p-3 h-min">
                {getIconComponent(suggestion.icon)}
              </div>
              <div>
                <h4 className="font-medium text-primary mb-1">{suggestion.title}</h4>
                <p className="text-gray-600">{suggestion.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-4">
            These suggestions are based on your astrological profiles and compatibility assessment. 
            Small adjustments can lead to significant improvements in your relationship harmony.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
