import { 
  CompatibilityRequest, 
  CompatibilityResponse, 
  ImprovementSuggestion,
  PersonHoroscope,
  ZodiacSign 
} from "@shared/schema";

// Zodiac signs data
const zodiacSigns: Record<string, ZodiacSign> = {
  aries: {
    name: "Aries",
    element: "Fire",
    quality: "Cardinal",
    ruler: "Mars",
    symbol: "Ram",
    dates: "March 21 - April 19"
  },
  taurus: {
    name: "Taurus",
    element: "Earth",
    quality: "Fixed",
    ruler: "Venus",
    symbol: "Bull",
    dates: "April 20 - May 20"
  },
  gemini: {
    name: "Gemini",
    element: "Air",
    quality: "Mutable",
    ruler: "Mercury",
    symbol: "Twins",
    dates: "May 21 - June 20"
  },
  cancer: {
    name: "Cancer",
    element: "Water",
    quality: "Cardinal",
    ruler: "Moon",
    symbol: "Crab",
    dates: "June 21 - July 22"
  },
  leo: {
    name: "Leo",
    element: "Fire",
    quality: "Fixed",
    ruler: "Sun",
    symbol: "Lion",
    dates: "July 23 - August 22"
  },
  virgo: {
    name: "Virgo",
    element: "Earth",
    quality: "Mutable",
    ruler: "Mercury",
    symbol: "Virgin",
    dates: "August 23 - September 22"
  },
  libra: {
    name: "Libra",
    element: "Air",
    quality: "Cardinal",
    ruler: "Venus",
    symbol: "Scales",
    dates: "September 23 - October 22"
  },
  scorpio: {
    name: "Scorpio",
    element: "Water",
    quality: "Fixed",
    ruler: "Pluto",
    symbol: "Scorpion",
    dates: "October 23 - November 21"
  },
  sagittarius: {
    name: "Sagittarius",
    element: "Fire",
    quality: "Mutable",
    ruler: "Jupiter",
    symbol: "Archer",
    dates: "November 22 - December 21"
  },
  capricorn: {
    name: "Capricorn",
    element: "Earth",
    quality: "Cardinal",
    ruler: "Saturn",
    symbol: "Goat",
    dates: "December 22 - January 19"
  },
  aquarius: {
    name: "Aquarius",
    element: "Air",
    quality: "Fixed",
    ruler: "Uranus",
    symbol: "Water Bearer",
    dates: "January 20 - February 18"
  },
  pisces: {
    name: "Pisces",
    element: "Water",
    quality: "Mutable",
    ruler: "Neptune",
    symbol: "Fish",
    dates: "February 19 - March 20"
  }
};

// Zodiac sign descriptions
const zodiacDescriptions: Record<string, string> = {
  aries: "As an Aries, you are energetic, confident, and impulsive. Your fiery nature makes you a passionate and dynamic partner who enjoys taking the lead in relationships. You approach life with enthusiasm and courage.",
  taurus: "As a Taurus, you value stability and comfort. Your practical approach to life creates a grounding effect in relationships. You're loyal and dependable, with a strong desire for security and appreciation for life's pleasures.",
  gemini: "As a Gemini, you are versatile, curious, and communicative. Your dual nature brings adaptability to relationships, though you may sometimes seem inconsistent. You thrive on mental stimulation and variety.",
  cancer: "As a Cancer, you are nurturing, intuitive, and protective. Your deep emotional sensitivity makes you a caring and devoted partner. You value emotional security and create a loving home environment.",
  leo: "As a Leo, you are warm-hearted, creative, and confident. Your generous nature and natural leadership ability make you a loyal and protective partner. You enjoy recognition and express love with grand gestures.",
  virgo: "As a Virgo, you are practical, analytical, and detail-oriented. Your methodical approach brings reliability to relationships. You show love through acts of service and have high standards for yourself and others.",
  libra: "As a Libra, you seek harmony and balance in all aspects of life. Your diplomatic nature makes you an excellent partner who values fairness. You have a natural charm and appreciation for beauty and relationships.",
  scorpio: "As a Scorpio, you are passionate, intuitive, and deeply emotional. Your intensity brings profound connection to relationships. You're loyal and protective, valuing honesty and emotional depth.",
  sagittarius: "As a Sagittarius, you are optimistic, freedom-loving, and philosophical. Your adventurous spirit brings excitement to relationships. You value honesty and independence, with a natural enthusiasm for life.",
  capricorn: "As a Capricorn, you are disciplined, responsible, and goal-oriented. Your practical approach brings stability to relationships. You show love through loyalty and dedication, building partnerships for the long term.",
  aquarius: "As an Aquarius, you are innovative, independent, and humanitarian. Your progressive thinking brings a unique perspective to relationships. You value intellectual connection and may approach emotions intellectually.",
  pisces: "As a Pisces, you are compassionate, intuitive, and imaginative. Your emotional depth brings empathy to relationships. You're romantic and dreamy, often putting your partner's needs before your own."
};

// Get zodiac sign based on date of birth
function getZodiacSign(dob: string): ZodiacSign {
  const date = new Date(dob);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return zodiacSigns.aries;
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return zodiacSigns.taurus;
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return zodiacSigns.gemini;
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return zodiacSigns.cancer;
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return zodiacSigns.leo;
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return zodiacSigns.virgo;
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return zodiacSigns.libra;
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return zodiacSigns.scorpio;
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return zodiacSigns.sagittarius;
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return zodiacSigns.capricorn;
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return zodiacSigns.aquarius;
  return zodiacSigns.pisces;
}

// Generate a "random" but deterministic moon sign based on name and birth date
function getMoonSign(name: string, dob: string): string {
  const moonSigns = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  const nameValue = name.length;
  const date = new Date(dob);
  const dateValue = date.getDate() + date.getMonth();
  const index = (nameValue + dateValue) % moonSigns.length;
  return moonSigns[index];
}

// Generate a "random" but deterministic rising sign based on name and birth time
function getRisingSign(name: string, timeOfBirth: string): string {
  const risingSigns = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  const nameValue = name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const [hours, minutes] = timeOfBirth.split(":").map(Number);
  const timeValue = hours + minutes;
  const index = (nameValue + timeValue) % risingSigns.length;
  return risingSigns[index];
}

// Generate venus and mars signs based on name, dob and time
function getVenusSign(name: string, dob: string): string {
  const venusSigns = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  const nameValue = name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const date = new Date(dob);
  const dateValue = date.getFullYear() % 100;
  const index = (nameValue + dateValue) % venusSigns.length;
  return venusSigns[index];
}

function getMarsSign(name: string, dob: string, timeOfBirth: string): string {
  const marsSigns = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  const nameValue = name.length;
  const date = new Date(dob);
  const [hours, minutes] = timeOfBirth.split(":").map(Number);
  const dateValue = date.getMonth() + hours;
  const index = (nameValue + dateValue) % marsSigns.length;
  return marsSigns[index];
}

// Generate horoscope for a person
function generatePersonHoroscope(person: CompatibilityRequest["person1"]): PersonHoroscope {
  const sign = getZodiacSign(person.dateOfBirth);
  const moonSign = getMoonSign(person.name, person.dateOfBirth);
  const risingSign = getRisingSign(person.name, person.timeOfBirth);
  const venusSign = getVenusSign(person.name, person.dateOfBirth);
  const marsSign = getMarsSign(person.name, person.dateOfBirth, person.timeOfBirth);
  
  return {
    name: person.name,
    sign,
    moonSign,
    risingSign,
    venus: venusSign,
    mars: marsSign,
    description: zodiacDescriptions[sign.name.toLowerCase()]
  };
}

// Calculate compatibility scores between two zodiac signs
function calculateCompatibility(sign1: ZodiacSign, sign2: ZodiacSign): {
  overallScore: number;
  communicationScore: number;
  emotionalScore: number;
  physicalScore: number;
  spiritualScore: number;
  title: string;
  description: string;
} {
  // Element compatibility
  const elementCompatibility: Record<string, Record<string, number>> = {
    Fire: { Fire: 85, Earth: 65, Air: 90, Water: 70 },
    Earth: { Fire: 65, Earth: 90, Air: 60, Water: 95 },
    Air: { Fire: 90, Earth: 60, Air: 85, Water: 75 },
    Water: { Fire: 70, Earth: 95, Air: 75, Water: 90 }
  };
  
  // Quality compatibility
  const qualityCompatibility: Record<string, Record<string, number>> = {
    Cardinal: { Cardinal: 75, Fixed: 85, Mutable: 90 },
    Fixed: { Cardinal: 85, Fixed: 70, Mutable: 80 },
    Mutable: { Cardinal: 90, Fixed: 80, Mutable: 85 }
  };

  // Calculate base compatibility scores
  const elementScore = elementCompatibility[sign1.element][sign2.element];
  const qualityScore = qualityCompatibility[sign1.quality][sign2.quality];
  
  // Calculate individual aspect scores with some variability
  const communicationScore = Math.round((elementScore * 0.5 + qualityScore * 0.5) * (0.9 + Math.random() * 0.2));
  const emotionalScore = Math.round((elementScore * 0.7 + qualityScore * 0.3) * (0.9 + Math.random() * 0.2));
  const physicalScore = Math.round((elementScore * 0.6 + qualityScore * 0.4) * (0.9 + Math.random() * 0.2));
  const spiritualScore = Math.round((elementScore * 0.4 + qualityScore * 0.6) * (0.9 + Math.random() * 0.2));
  
  // Calculate overall score (weighted average)
  const overallScore = Math.round(
    (communicationScore * 0.3 + emotionalScore * 0.3 + physicalScore * 0.2 + spiritualScore * 0.2)
  );

  // Determine title and description based on overall score
  let title: string;
  let description: string;

  if (overallScore >= 90) {
    title = "Extraordinary Match!";
    description = `${sign1.name} and ${sign2.name} have an exceptional compatibility! Your planetary positions indicate outstanding harmony in communication, emotional connection, and mutual understanding. This relationship has the potential to be deeply fulfilling and long-lasting.`;
  } else if (overallScore >= 80) {
    title = "Great Match!";
    description = `${sign1.name} and ${sign2.name} have a strong foundation for a harmonious relationship. Your planetary positions indicate good communication and emotional understanding between you, creating a balanced and supportive partnership.`;
  } else if (overallScore >= 70) {
    title = "Good Match";
    description = `${sign1.name} and ${sign2.name} have a positive compatibility with some complementary traits. While you may encounter occasional challenges, your zodiac signs suggest you have the potential to build a healthy and rewarding relationship with some effort.`;
  } else if (overallScore >= 60) {
    title = "Moderate Match";
    description = `${sign1.name} and ${sign2.name} have moderate compatibility with both strengths and challenges. Your relationship may require more communication and compromise, but with awareness and understanding, you can navigate differences successfully.`;
  } else {
    title = "Challenging Match";
    description = `${sign1.name} and ${sign2.name} face some natural astrological challenges. This doesn't mean your relationship can't succeed, but it will require more conscious effort, patience, and understanding of each other's fundamental differences.`;
  }

  return {
    overallScore,
    communicationScore,
    emotionalScore,
    physicalScore,
    spiritualScore,
    title,
    description
  };
}

// Generate improvement suggestions based on zodiac signs and compatibility scores
function generateImprovementSuggestions(
  sign1: ZodiacSign, 
  sign2: ZodiacSign, 
  scores: {
    communicationScore: number;
    emotionalScore: number;
    physicalScore: number;
    spiritualScore: number;
  }
): ImprovementSuggestion[] {
  const suggestions: ImprovementSuggestion[] = [];

  // Communication suggestion
  if (scores.communicationScore < 80) {
    suggestions.push({
      title: "Communication Strategy",
      description: `${sign1.name} tends to communicate ${sign1.element === "Fire" || sign1.element === "Air" ? "directly and quickly" : "reflectively and carefully"}, while ${sign2.name} prefers ${sign2.element === "Fire" || sign2.element === "Air" ? "direct and quick" : "reflective and careful"} communication. Try to meet in the middle by acknowledging these differences and creating space for both styles. Schedule regular check-ins to address concerns before they escalate.`,
      icon: "comments"
    });
  }

  // Emotional connection suggestion
  if (scores.emotionalScore < 80) {
    suggestions.push({
      title: "Emotional Connection",
      description: `${sign1.name}, ruled by ${sign1.ruler}, and ${sign2.name}, ruled by ${sign2.ruler}, have different ways of processing and expressing emotions. Make an effort to understand each other's emotional needs and adapt occasionally to your partner's preferences. This will strengthen your emotional bond and build deeper trust.`,
      icon: "heart"
    });
  }

  // Element-based suggestion
  if (sign1.element !== sign2.element) {
    suggestions.push({
      title: `Balancing ${sign1.element} and ${sign2.element}`,
      description: `As a ${sign1.element} sign, ${sign1.name} brings ${sign1.element === "Fire" ? "passion and energy" : sign1.element === "Earth" ? "practicality and stability" : sign1.element === "Air" ? "ideas and communication" : "emotion and intuition"} to the relationship. ${sign2.name}, as a ${sign2.element} sign, contributes ${sign2.element === "Fire" ? "passion and energy" : sign2.element === "Earth" ? "practicality and stability" : sign2.element === "Air" ? "ideas and communication" : "emotion and intuition"}. Appreciate these differences and learn to leverage them as complementary strengths rather than sources of conflict.`,
      icon: "balance-scale"
    });
  }

  // Quality-based suggestion
  if (sign1.quality !== sign2.quality) {
    suggestions.push({
      title: "Finding Rhythm Together",
      description: `${sign1.name}'s ${sign1.quality} nature means they ${sign1.quality === "Cardinal" ? "like to initiate and lead" : sign1.quality === "Fixed" ? "prefer stability and consistency" : "adapt easily but may be inconsistent"}. ${sign2.name}'s ${sign2.quality} approach leads them to ${sign2.quality === "Cardinal" ? "take initiative and lead" : sign2.quality === "Fixed" ? "maintain stability and resist change" : "be flexible but sometimes scattered"}. Find activities that satisfy both your needs and establish routines with room for spontaneity. Compromise is key to harmonizing your different approaches to life.`,
      icon: "sync"
    });
  }

  // Add a physical/intimacy suggestion if score is lower
  if (scores.physicalScore < 75) {
    suggestions.push({
      title: "Physical Connection",
      description: `${sign1.name} and ${sign2.name} may have different needs for physical affection and intimacy. Take time to discuss your preferences openly and be willing to compromise. Remember that physical connection isn't just about intimacy but also includes everyday touch, proximity, and shared activities that create bonding.`,
      icon: "hand-holding-heart"
    });
  }

  // Add a spiritual suggestion if score is lower
  if (scores.spiritualScore < 75) {
    suggestions.push({
      title: "Spiritual Alignment",
      description: `${sign1.name} and ${sign2.name} may have different perspectives on life's bigger questions. Make time to share your values, beliefs, and life philosophies without judgment. Finding common ground on what gives your lives meaning can create a deeper connection and mutual respect for your individual spiritual journeys.`,
      icon: "seedling"
    });
  }

  // If we have too many suggestions, limit to the 3 most relevant
  if (suggestions.length > 3) {
    // Sort by lowest scores (most needed improvements) and take top 3
    const scoreMap = {
      "Communication Strategy": scores.communicationScore,
      "Emotional Connection": scores.emotionalScore,
      "Physical Connection": scores.physicalScore,
      "Spiritual Alignment": scores.spiritualScore,
      // Give element and quality suggestions middle priority
      [`Balancing ${sign1.element} and ${sign2.element}`]: 75,
      "Finding Rhythm Together": 75,
    };
    
    suggestions.sort((a, b) => {
      const scoreA = scoreMap[a.title as keyof typeof scoreMap] || 75;
      const scoreB = scoreMap[b.title as keyof typeof scoreMap] || 75;
      return scoreA - scoreB;
    });
    
    return suggestions.slice(0, 3);
  }

  return suggestions;
}

// Calculate compatibility results
export function calculateCompatibilityResults(input: CompatibilityRequest): CompatibilityResponse {
  // Generate horoscopes for both individuals
  const person1Horoscope = generatePersonHoroscope(input.person1);
  const person2Horoscope = generatePersonHoroscope(input.person2);
  
  // Calculate compatibility scores
  const compatibilityScores = calculateCompatibility(
    person1Horoscope.sign,
    person2Horoscope.sign
  );
  
  // Generate improvement suggestions
  const improvementSuggestions = generateImprovementSuggestions(
    person1Horoscope.sign,
    person2Horoscope.sign,
    {
      communicationScore: compatibilityScores.communicationScore,
      emotionalScore: compatibilityScores.emotionalScore,
      physicalScore: compatibilityScores.physicalScore,
      spiritualScore: compatibilityScores.spiritualScore,
    }
  );
  
  // Return complete compatibility result
  return {
    overallScore: compatibilityScores.overallScore,
    title: compatibilityScores.title,
    description: compatibilityScores.description,
    communicationScore: compatibilityScores.communicationScore,
    emotionalScore: compatibilityScores.emotionalScore,
    physicalScore: compatibilityScores.physicalScore,
    spiritualScore: compatibilityScores.spiritualScore,
    person1Horoscope,
    person2Horoscope,
    improvementSuggestions,
  };
}
