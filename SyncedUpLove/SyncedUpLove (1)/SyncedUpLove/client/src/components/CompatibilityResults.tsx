import { useState } from "react";
import { motion } from "framer-motion";
import { CompatibilityResponse } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PersonalHoroscope from "./PersonalHoroscope";
import ImprovementSuggestions from "./ImprovementSuggestions";
import { Download, Share2, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Props = {
  results: CompatibilityResponse;
  onStartOver: () => void;
};

export default function CompatibilityResults({ results, onStartOver }: Props) {
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();
  
  // Calculate the stroke offset for the compatibility circle
  const calculateStrokeDashoffset = (score: number) => {
    const circumference = 2 * Math.PI * 45;
    return circumference - (score / 100) * circumference;
  };

  const handleShare = () => {
    toast({
      title: "Share feature",
      description: "Sharing functionality would be implemented in a production environment."
    });
  };

  const handleDownload = () => {
    toast({
      title: "Download report",
      description: "PDF report download would be implemented in a production environment."
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Loading Animation - would be shown while calculating */}
      {false && (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Calculating your compatibility...</p>
        </div>
      )}
      
      {/* Results Content */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="space-y-10"
      >
        {/* Compatibility Score Card */}
        <Card className="bg-white rounded-xl shadow-md overflow-hidden">
          <CardContent className="p-6 md:p-8">
            <h2 className="font-serif text-2xl md:text-3xl text-center text-primary mb-6">Your Compatibility Score</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-6">
              <div className="relative w-52 h-52 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#E6DBC8" strokeWidth="8" />
                  {/* Progress circle */}
                  <motion.circle 
                    cx="50" 
                    cy="50" 
                    r="45" 
                    fill="none" 
                    stroke="#D4B06A" 
                    strokeWidth="8" 
                    strokeDasharray={2 * Math.PI * 45}
                    initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                    animate={{ strokeDashoffset: calculateStrokeDashoffset(results.overallScore) }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    transform="rotate(-90 50 50)" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="font-serif text-4xl font-bold text-[#D4B06A]"
                  >
                    {results.overallScore}%
                  </motion.span>
                  <span className="text-sm text-gray-500">Compatibility</span>
                </div>
              </div>
              <div className="text-center md:text-left md:flex-1">
                <h3 className="font-serif text-xl font-semibold mb-3 text-primary">{results.title}</h3>
                <p className="text-gray-600 mb-4">{results.description}</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <Badge className="bg-primary-light/20 text-primary hover:bg-primary-light/30">
                    Communication: {results.communicationScore}%
                  </Badge>
                  <Badge className="bg-primary-light/20 text-primary hover:bg-primary-light/30">
                    Emotional: {results.emotionalScore}%
                  </Badge>
                  <Badge className="bg-primary-light/20 text-primary hover:bg-primary-light/30">
                    Physical: {results.physicalScore}%
                  </Badge>
                  <Badge className="bg-primary-light/20 text-primary hover:bg-primary-light/30">
                    Spiritual: {results.spiritualScore}%
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Detailed Results Tabs */}
        <Tabs defaultValue="overview" onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="horoscopes">Horoscopes</TabsTrigger>
            <TabsTrigger value="improvements">Improvements</TabsTrigger>
          </TabsList>
          
          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <PersonalHoroscope person={results.person1Horoscope} color="primary" />
              <PersonalHoroscope person={results.person2Horoscope} color="secondary" />
            </div>
            <div className="mt-6">
              <ImprovementSuggestions suggestions={results.improvementSuggestions} />
            </div>
          </TabsContent>
          
          {/* Horoscopes Tab */}
          <TabsContent value="horoscopes" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <PersonalHoroscope person={results.person1Horoscope} color="primary" />
              <PersonalHoroscope person={results.person2Horoscope} color="secondary" />
            </div>
          </TabsContent>
          
          {/* Improvements Tab */}
          <TabsContent value="improvements" className="mt-6">
            <ImprovementSuggestions suggestions={results.improvementSuggestions} />
          </TabsContent>
        </Tabs>
        
        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <Button 
            variant="outline"
            className="text-primary border-primary hover:bg-primary/10"
            onClick={onStartOver}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            New Calculation
          </Button>
          <Button 
            className="bg-[#D4B06A] hover:bg-[#bd9a54] text-white"
            onClick={handleShare}
          >
            <Share2 className="mr-2 h-4 w-4" />
            Share Results
          </Button>
          <Button 
            className="bg-primary hover:bg-primary/90 text-white"
            onClick={handleDownload}
          >
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
