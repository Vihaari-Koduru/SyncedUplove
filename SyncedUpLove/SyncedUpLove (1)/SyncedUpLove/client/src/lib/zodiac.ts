// Zodiac signs and their date ranges
export const zodiacSigns = [
  { name: 'Aries', start: { month: 3, day: 21 }, end: { month: 4, day: 19 } },
  { name: 'Taurus', start: { month: 4, day: 20 }, end: { month: 5, day: 20 } },
  { name: 'Gemini', start: { month: 5, day: 21 }, end: { month: 6, day: 20 } },
  { name: 'Cancer', start: { month: 6, day: 21 }, end: { month: 7, day: 22 } },
  { name: 'Leo', start: { month: 7, day: 23 }, end: { month: 8, day: 22 } },
  { name: 'Virgo', start: { month: 8, day: 23 }, end: { month: 9, day: 22 } },
  { name: 'Libra', start: { month: 9, day: 23 }, end: { month: 10, day: 22 } },
  { name: 'Scorpio', start: { month: 10, day: 23 }, end: { month: 11, day: 21 } },
  { name: 'Sagittarius', start: { month: 11, day: 22 }, end: { month: 12, day: 21 } },
  { name: 'Capricorn', start: { month: 12, day: 22 }, end: { month: 1, day: 19 } },
  { name: 'Aquarius', start: { month: 1, day: 20 }, end: { month: 2, day: 18 } },
  { name: 'Pisces', start: { month: 2, day: 19 }, end: { month: 3, day: 20 } }
];

// Elements for each zodiac sign
export const zodiacElements = {
  'Aries': 'Fire',
  'Leo': 'Fire',
  'Sagittarius': 'Fire',
  'Taurus': 'Earth',
  'Virgo': 'Earth',
  'Capricorn': 'Earth',
  'Gemini': 'Air',
  'Libra': 'Air',
  'Aquarius': 'Air',
  'Cancer': 'Water',
  'Scorpio': 'Water',
  'Pisces': 'Water'
};

// Qualities for each zodiac sign
export const zodiacQualities = {
  'Aries': 'Cardinal',
  'Cancer': 'Cardinal',
  'Libra': 'Cardinal',
  'Capricorn': 'Cardinal',
  'Taurus': 'Fixed',
  'Leo': 'Fixed',
  'Scorpio': 'Fixed',
  'Aquarius': 'Fixed',
  'Gemini': 'Mutable',
  'Virgo': 'Mutable',
  'Sagittarius': 'Mutable',
  'Pisces': 'Mutable'
};

// Ruling planets for each zodiac sign
export const zodiacRulers = {
  'Aries': 'Mars',
  'Taurus': 'Venus',
  'Gemini': 'Mercury',
  'Cancer': 'Moon',
  'Leo': 'Sun',
  'Virgo': 'Mercury',
  'Libra': 'Venus',
  'Scorpio': 'Pluto',
  'Sagittarius': 'Jupiter',
  'Capricorn': 'Saturn',
  'Aquarius': 'Uranus',
  'Pisces': 'Neptune'
};

// Get zodiac sign based on date of birth
export function getZodiacSign(dateOfBirth: string): string {
  const date = new Date(dateOfBirth);
  const month = date.getMonth() + 1; // JavaScript months are 0-indexed
  const day = date.getDate();

  for (const sign of zodiacSigns) {
    // Special case for Capricorn which spans across years
    if (sign.name === 'Capricorn') {
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
        return sign.name;
      }
    } 
    // For all other signs
    else if (
      (month === sign.start.month && day >= sign.start.day) ||
      (month === sign.end.month && day <= sign.end.day)
    ) {
      return sign.name;
    }
  }

  return 'Unknown'; // Should never reach here if dates are valid
}

// Get element for a zodiac sign
export function getZodiacElement(sign: string): string {
  return zodiacElements[sign as keyof typeof zodiacElements] || 'Unknown';
}

// Get quality for a zodiac sign
export function getZodiacQuality(sign: string): string {
  return zodiacQualities[sign as keyof typeof zodiacQualities] || 'Unknown';
}

// Get ruling planet for a zodiac sign
export function getZodiacRuler(sign: string): string {
  return zodiacRulers[sign as keyof typeof zodiacRulers] || 'Unknown';
}

// Calculate element compatibility (basic example)
export function calculateElementCompatibility(element1: string, element2: string): number {
  const compatibilityMatrix: Record<string, Record<string, number>> = {
    'Fire': { 'Fire': 85, 'Earth': 65, 'Air': 90, 'Water': 70 },
    'Earth': { 'Fire': 65, 'Earth': 90, 'Air': 60, 'Water': 95 },
    'Air': { 'Fire': 90, 'Earth': 60, 'Air': 85, 'Water': 75 },
    'Water': { 'Fire': 70, 'Earth': 95, 'Air': 75, 'Water': 90 }
  };

  return compatibilityMatrix[element1][element2] || 50;
}
