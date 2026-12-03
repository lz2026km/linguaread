// Content workstream C: 100 specialised + 50 new tutor profiles are appended below.
import { specializedTutors } from './specializedTutors';
import { megaTutors } from './mega-tutors';
import { megaTutors2 } from './mega-tutors-2';
import { repairTutor } from '../quality/tutorVariants';

export interface TutorProfile {
  id: string;
  name: string;
  avatar: string;
  nationality: string;
  nativeLanguage: string;
  languagesSpoken: string[];
  specializations: string[];
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  currency: string;
  experience: number;
  bio: string;
  availability: string[];
  responseTime: string;
  totalStudents: number;
  totalLessons: number;
  verified: boolean;
  featured: boolean;
  certifications: string[];
  teachingStyle: string[];
  timezone: string;
}

const nationalities = [
  { country: 'United States', flag: '🇺🇸', native: 'English' },
  { country: 'United Kingdom', flag: '🇬🇧', native: 'English' },
  { country: 'Canada', flag: '🇨🇦', native: 'English' },
  { country: 'Australia', flag: '🇦🇺', native: 'English' },
  { country: 'Ireland', flag: '🇮🇪', native: 'English' },
  { country: 'New Zealand', flag: '🇳🇿', native: 'English' },
  { country: 'South Africa', flag: '🇿🇦', native: 'English' },
];

const specializations = [
  'Conversational English',
  'Business English',
  'Academic English',
  'IELTS Preparation',
  'TOEFL Preparation',
  'PTE Preparation',
  'Kids English',
  'Medical English',
  'Legal English',
  'Travel English',
  'Pronunciation',
  'Grammar',
  'Writing',
  'Public Speaking',
];

const teachingStyles = [
  'Interactive',
  'Structured',
  'Relaxed',
  'Intensive',
  'Communicative',
  'Task-based',
  'Immersive',
];

const firstNames = [
  'Sarah', 'James', 'Emily', 'Michael', 'Jessica', 'David', 'Emma', 'Daniel',
  'Olivia', 'William', 'Sophia', 'Benjamin', 'Isabella', 'Lucas', 'Mia',
  'Ethan', 'Charlotte', 'Alexander', 'Amelia', 'Henry', 'Harper', 'Sebastian',
];

const lastInitials = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function generateTutor(index: number): TutorProfile {
  const nat = nationalities[index % nationalities.length];
  const firstName = firstNames[index % firstNames.length];
  const lastInit = lastInitials[index % lastInitials.length];

  const specCount = 2 + (index % 4);
  const tutorSpecs = specializations.slice(index % specializations.length, index % specializations.length + specCount);

  const styleCount = 2 + (index % 3);
  const tutorStyles = teachingStyles.slice(index % teachingStyles.length, index % teachingStyles.length + styleCount);

  const rating = 4.0 + (index % 9) * 0.1;
  const reviewCount = 20 + (index * 23) % 480;
  const hourlyRate = 8 + (index * 7) % 45;
  const experience = 1 + (index * 3) % 15;
  const totalStudents = 10 + (index * 17) % 490;
  const totalLessons = totalStudents * (5 + (index * 3) % 45);

  return {
    id: `tutor-${index + 1}`,
    name: `${firstName} ${lastInit}.`,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}${index}`,
    nationality: `${nat.flag} ${nat.country}`,
    nativeLanguage: nat.native,
    languagesSpoken: [nat.native, 'Spanish', 'French'].slice(0, 2 + (index % 3)),
    specializations: tutorSpecs,
    rating: Math.round(rating * 10) / 10,
    reviewCount,
    hourlyRate,
    currency: 'USD',
    experience,
    bio: `Experienced ${nat.native} speaker with ${experience}+ years of teaching. Specializing in ${tutorSpecs.slice(0, 2).join(' and ')}. I believe in making learning fun and effective through real-world conversations and practical exercises.`,
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].filter((_, i) => (i + index) % 3 !== 0),
    responseTime: ['< 1 hour', '< 2 hours', '< 1 day', '< 3 hours'][index % 4],
    totalStudents,
    totalLessons,
    verified: index % 6 !== 0,
    featured: index < 6,
    certifications: ['TESOL', 'TEFL', 'CELTA', 'DELTA'].slice(0, 1 + (index % 3)),
    teachingStyle: tutorStyles,
    timezone: ['UTC-8', 'UTC-5', 'UTC+0', 'UTC+1', 'UTC+10', 'UTC+11'][index % 6],
  };
}

export const mockTutors: TutorProfile[] = Array.from({ length: 50 }, (_, i) => generateTutor(i));
mockTutors.push(...(specializedTutors as unknown as TutorProfile[]), ...(megaTutors as unknown as TutorProfile[])); // +150 tutors
mockTutors.push(...(megaTutors2 as unknown as TutorProfile[])); // +50 tutors

// Deduplicate biographies, portraits and ratings after all banks are merged.
mockTutors.forEach((tutor, index) => {
  Object.assign(tutor, repairTutor(tutor, index));
});

export function getTutorById(id: string): TutorProfile | undefined {
  return mockTutors.find(t => t.id === id);
}

export function getFeaturedTutors(): TutorProfile[] {
  return mockTutors.filter(t => t.featured);
}

export function filterTutors(params: {
  specialization?: string;
  minRating?: number;
  maxPrice?: number;
  availability?: string;
}): TutorProfile[] {
  return mockTutors.filter(t => {
    if (params.specialization && !t.specializations.includes(params.specialization)) return false;
    if (params.minRating && t.rating < params.minRating) return false;
    if (params.maxPrice && t.hourlyRate > params.maxPrice) return false;
    if (params.availability && !t.availability.includes(params.availability)) return false;
    return true;
  });
}
