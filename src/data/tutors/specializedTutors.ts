export interface TutorProfile {
  id: string; name: string; avatar: string; nationality: string;
  nativeLanguage: string; languagesSpoken: string[]; specializations: string[];
  rating: number; reviewCount: number; hourlyRate: number; currency: string;
  experience: number; bio: string; availability: string[]; responseTime: string;
  totalStudents: number; totalLessons: number; verified: boolean; featured: boolean;
  certifications: string[]; teachingStyle: string[]; timezone: string;
}

export const specializedTutors: TutorProfile[] = [
  {
    "id": "tutor-001",
    "name": "Sarah Chen A.",
    "avatar": "👩‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Conversational English",
      "IELTS Preparation"
    ],
    "rating": 4,
    "reviewCount": 20,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 2,
    "bio": "Experienced English tutor specializing in conversational english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 50,
    "totalLessons": 200,
    "verified": true,
    "featured": true,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-002",
    "name": "Dr. Yuki Tanaka B.",
    "avatar": "👩‍🔬",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Business English",
      "TOEFL Preparation"
    ],
    "rating": 4.1,
    "reviewCount": 23,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 3,
    "bio": "Experienced English tutor specializing in business english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 62,
    "totalLessons": 245,
    "verified": true,
    "featured": true,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-003",
    "name": "Marcus Johnson C.",
    "avatar": "👨‍💻",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Academic English",
      "Kids English"
    ],
    "rating": 4.2,
    "reviewCount": 26,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 4,
    "bio": "Experienced English tutor specializing in academic english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 74,
    "totalLessons": 290,
    "verified": true,
    "featured": true,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-004",
    "name": "Emma Wilson D.",
    "avatar": "👩‍💼",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "IELTS Preparation",
      "Medical English"
    ],
    "rating": 4.3,
    "reviewCount": 29,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 5,
    "bio": "Experienced English tutor specializing in ielts preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 86,
    "totalLessons": 335,
    "verified": true,
    "featured": true,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-005",
    "name": "Carlos Rodriguez E.",
    "avatar": "👨‍💻",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "TOEFL Preparation",
      "Legal English"
    ],
    "rating": 4.4,
    "reviewCount": 32,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 6,
    "bio": "Experienced English tutor specializing in toefl preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 98,
    "totalLessons": 380,
    "verified": true,
    "featured": true,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-006",
    "name": "James Park F.",
    "avatar": "👨‍🎓",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Kids English",
      "Travel English"
    ],
    "rating": 4.5,
    "reviewCount": 35,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 7,
    "bio": "Experienced English tutor specializing in kids english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 110,
    "totalLessons": 425,
    "verified": true,
    "featured": true,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-007",
    "name": "Li Wei G.",
    "avatar": "👨‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Medical English",
      "Pronunciation"
    ],
    "rating": 4.6,
    "reviewCount": 38,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 8,
    "bio": "Experienced English tutor specializing in medical english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 122,
    "totalLessons": 470,
    "verified": true,
    "featured": true,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-008",
    "name": "Maria Garcia H.",
    "avatar": "👩‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Legal English",
      "Grammar"
    ],
    "rating": 4.7,
    "reviewCount": 41,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 9,
    "bio": "Experienced English tutor specializing in legal english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 134,
    "totalLessons": 515,
    "verified": true,
    "featured": true,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-009",
    "name": "Alex Thompson I.",
    "avatar": "👨‍🏫",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Travel English",
      "Writing"
    ],
    "rating": 4.8,
    "reviewCount": 44,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 10,
    "bio": "Experienced English tutor specializing in travel english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 146,
    "totalLessons": 560,
    "verified": true,
    "featured": true,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-010",
    "name": "Nina Petrov J.",
    "avatar": "👩‍🏫",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Pronunciation",
      "Public Speaking"
    ],
    "rating": 4.9,
    "reviewCount": 47,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 11,
    "bio": "Experienced English tutor specializing in pronunciation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 158,
    "totalLessons": 605,
    "verified": true,
    "featured": true,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-011",
    "name": "Sarah Chen K.",
    "avatar": "👩‍🏫",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Grammar",
      "Creative Writing"
    ],
    "rating": 4,
    "reviewCount": 50,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 12,
    "bio": "Experienced English tutor specializing in grammar. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 170,
    "totalLessons": 650,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-012",
    "name": "Dr. Yuki Tanaka L.",
    "avatar": "👩‍🔬",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Writing",
      "Debate"
    ],
    "rating": 4.1,
    "reviewCount": 53,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 13,
    "bio": "Experienced English tutor specializing in writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 182,
    "totalLessons": 695,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-013",
    "name": "Marcus Johnson M.",
    "avatar": "👨‍💻",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Public Speaking",
      "Conversational English"
    ],
    "rating": 4.2,
    "reviewCount": 56,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 14,
    "bio": "Experienced English tutor specializing in public speaking. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 194,
    "totalLessons": 740,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-014",
    "name": "Emma Wilson N.",
    "avatar": "👩‍💼",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Creative Writing",
      "Business English"
    ],
    "rating": 4.3,
    "reviewCount": 59,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 15,
    "bio": "Experienced English tutor specializing in creative writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 206,
    "totalLessons": 785,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-015",
    "name": "Carlos Rodriguez O.",
    "avatar": "👨‍💻",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Debate",
      "Academic English"
    ],
    "rating": 4.4,
    "reviewCount": 62,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 16,
    "bio": "Experienced English tutor specializing in debate. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 218,
    "totalLessons": 830,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-016",
    "name": "James Park P.",
    "avatar": "👨‍🎓",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Conversational English",
      "IELTS Preparation"
    ],
    "rating": 4.5,
    "reviewCount": 65,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 2,
    "bio": "Experienced English tutor specializing in conversational english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 230,
    "totalLessons": 875,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-017",
    "name": "Li Wei Q.",
    "avatar": "👨‍🏫",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Business English",
      "TOEFL Preparation"
    ],
    "rating": 4.6,
    "reviewCount": 68,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 3,
    "bio": "Experienced English tutor specializing in business english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 242,
    "totalLessons": 920,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-018",
    "name": "Maria Garcia R.",
    "avatar": "👩‍🏫",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Academic English",
      "Kids English"
    ],
    "rating": 4.7,
    "reviewCount": 71,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 4,
    "bio": "Experienced English tutor specializing in academic english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 254,
    "totalLessons": 965,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-019",
    "name": "Alex Thompson S.",
    "avatar": "👨‍🏫",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "IELTS Preparation",
      "Medical English"
    ],
    "rating": 4.8,
    "reviewCount": 74,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 5,
    "bio": "Experienced English tutor specializing in ielts preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 266,
    "totalLessons": 1010,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-020",
    "name": "Nina Petrov T.",
    "avatar": "👩‍🏫",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "TOEFL Preparation",
      "Legal English"
    ],
    "rating": 4.9,
    "reviewCount": 77,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 6,
    "bio": "Experienced English tutor specializing in toefl preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 278,
    "totalLessons": 1055,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-021",
    "name": "Sarah Chen U.",
    "avatar": "👩‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Kids English",
      "Travel English"
    ],
    "rating": 4,
    "reviewCount": 80,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 7,
    "bio": "Experienced English tutor specializing in kids english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 290,
    "totalLessons": 1100,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-022",
    "name": "Dr. Yuki Tanaka V.",
    "avatar": "👩‍🔬",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Medical English",
      "Pronunciation"
    ],
    "rating": 4.1,
    "reviewCount": 83,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 8,
    "bio": "Experienced English tutor specializing in medical english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 302,
    "totalLessons": 1145,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-023",
    "name": "Marcus Johnson W.",
    "avatar": "👨‍💻",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Legal English",
      "Grammar"
    ],
    "rating": 4.2,
    "reviewCount": 86,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 9,
    "bio": "Experienced English tutor specializing in legal english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 314,
    "totalLessons": 1190,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-024",
    "name": "Emma Wilson X.",
    "avatar": "👩‍💼",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Travel English",
      "Writing"
    ],
    "rating": 4.3,
    "reviewCount": 89,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 10,
    "bio": "Experienced English tutor specializing in travel english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 326,
    "totalLessons": 1235,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-025",
    "name": "Carlos Rodriguez Y.",
    "avatar": "👨‍💻",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Pronunciation",
      "Public Speaking"
    ],
    "rating": 4.4,
    "reviewCount": 92,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 11,
    "bio": "Experienced English tutor specializing in pronunciation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 338,
    "totalLessons": 1280,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-026",
    "name": "James Park Z.",
    "avatar": "👨‍🎓",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Grammar",
      "Creative Writing"
    ],
    "rating": 4.5,
    "reviewCount": 95,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 12,
    "bio": "Experienced English tutor specializing in grammar. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 350,
    "totalLessons": 1325,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-027",
    "name": "Li Wei A.",
    "avatar": "👨‍🏫",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Writing",
      "Debate"
    ],
    "rating": 4.6,
    "reviewCount": 98,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 13,
    "bio": "Experienced English tutor specializing in writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 362,
    "totalLessons": 1370,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-028",
    "name": "Maria Garcia B.",
    "avatar": "👩‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Public Speaking",
      "Conversational English"
    ],
    "rating": 4.7,
    "reviewCount": 101,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 14,
    "bio": "Experienced English tutor specializing in public speaking. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 374,
    "totalLessons": 1415,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-029",
    "name": "Alex Thompson C.",
    "avatar": "👨‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Creative Writing",
      "Business English"
    ],
    "rating": 4.8,
    "reviewCount": 104,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 15,
    "bio": "Experienced English tutor specializing in creative writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 386,
    "totalLessons": 1460,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-030",
    "name": "Nina Petrov D.",
    "avatar": "👩‍🏫",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Debate",
      "Academic English"
    ],
    "rating": 4.9,
    "reviewCount": 107,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 16,
    "bio": "Experienced English tutor specializing in debate. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 398,
    "totalLessons": 1505,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-031",
    "name": "Sarah Chen E.",
    "avatar": "👩‍🏫",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Conversational English",
      "IELTS Preparation"
    ],
    "rating": 4,
    "reviewCount": 110,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 2,
    "bio": "Experienced English tutor specializing in conversational english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 410,
    "totalLessons": 1550,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-032",
    "name": "Dr. Yuki Tanaka F.",
    "avatar": "👩‍🔬",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Business English",
      "TOEFL Preparation"
    ],
    "rating": 4.1,
    "reviewCount": 113,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 3,
    "bio": "Experienced English tutor specializing in business english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 422,
    "totalLessons": 1595,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-033",
    "name": "Marcus Johnson G.",
    "avatar": "👨‍💻",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Academic English",
      "Kids English"
    ],
    "rating": 4.2,
    "reviewCount": 116,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 4,
    "bio": "Experienced English tutor specializing in academic english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 434,
    "totalLessons": 1640,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-034",
    "name": "Emma Wilson H.",
    "avatar": "👩‍💼",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "IELTS Preparation",
      "Medical English"
    ],
    "rating": 4.3,
    "reviewCount": 119,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 5,
    "bio": "Experienced English tutor specializing in ielts preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 446,
    "totalLessons": 1685,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-035",
    "name": "Carlos Rodriguez I.",
    "avatar": "👨‍💻",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "TOEFL Preparation",
      "Legal English"
    ],
    "rating": 4.4,
    "reviewCount": 122,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 6,
    "bio": "Experienced English tutor specializing in toefl preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 458,
    "totalLessons": 1730,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-036",
    "name": "James Park J.",
    "avatar": "👨‍🎓",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Kids English",
      "Travel English"
    ],
    "rating": 4.5,
    "reviewCount": 125,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 7,
    "bio": "Experienced English tutor specializing in kids english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 470,
    "totalLessons": 1775,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-037",
    "name": "Li Wei K.",
    "avatar": "👨‍🏫",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Medical English",
      "Pronunciation"
    ],
    "rating": 4.6,
    "reviewCount": 128,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 8,
    "bio": "Experienced English tutor specializing in medical english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 482,
    "totalLessons": 1820,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-038",
    "name": "Maria Garcia L.",
    "avatar": "👩‍🏫",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Legal English",
      "Grammar"
    ],
    "rating": 4.7,
    "reviewCount": 131,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 9,
    "bio": "Experienced English tutor specializing in legal english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 494,
    "totalLessons": 1865,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-039",
    "name": "Alex Thompson M.",
    "avatar": "👨‍🏫",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Travel English",
      "Writing"
    ],
    "rating": 4.8,
    "reviewCount": 134,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 10,
    "bio": "Experienced English tutor specializing in travel english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 506,
    "totalLessons": 1910,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-040",
    "name": "Nina Petrov N.",
    "avatar": "👩‍🏫",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Pronunciation",
      "Public Speaking"
    ],
    "rating": 4.9,
    "reviewCount": 137,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 11,
    "bio": "Experienced English tutor specializing in pronunciation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 518,
    "totalLessons": 1955,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-041",
    "name": "Sarah Chen O.",
    "avatar": "👩‍🏫",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Grammar",
      "Creative Writing"
    ],
    "rating": 4,
    "reviewCount": 140,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 12,
    "bio": "Experienced English tutor specializing in grammar. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 530,
    "totalLessons": 2000,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-042",
    "name": "Dr. Yuki Tanaka P.",
    "avatar": "👩‍🔬",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Writing",
      "Debate"
    ],
    "rating": 4.1,
    "reviewCount": 143,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 13,
    "bio": "Experienced English tutor specializing in writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 542,
    "totalLessons": 2045,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-043",
    "name": "Marcus Johnson Q.",
    "avatar": "👨‍💻",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Public Speaking",
      "Conversational English"
    ],
    "rating": 4.2,
    "reviewCount": 146,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 14,
    "bio": "Experienced English tutor specializing in public speaking. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 554,
    "totalLessons": 2090,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-044",
    "name": "Emma Wilson R.",
    "avatar": "👩‍💼",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Creative Writing",
      "Business English"
    ],
    "rating": 4.3,
    "reviewCount": 149,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 15,
    "bio": "Experienced English tutor specializing in creative writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 566,
    "totalLessons": 2135,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-045",
    "name": "Carlos Rodriguez S.",
    "avatar": "👨‍💻",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Debate",
      "Academic English"
    ],
    "rating": 4.4,
    "reviewCount": 152,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 16,
    "bio": "Experienced English tutor specializing in debate. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 578,
    "totalLessons": 2180,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-046",
    "name": "James Park T.",
    "avatar": "👨‍🎓",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Conversational English",
      "IELTS Preparation"
    ],
    "rating": 4.5,
    "reviewCount": 155,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 2,
    "bio": "Experienced English tutor specializing in conversational english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 590,
    "totalLessons": 2225,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-047",
    "name": "Li Wei U.",
    "avatar": "👨‍🏫",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Business English",
      "TOEFL Preparation"
    ],
    "rating": 4.6,
    "reviewCount": 158,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 3,
    "bio": "Experienced English tutor specializing in business english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 602,
    "totalLessons": 2270,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-048",
    "name": "Maria Garcia V.",
    "avatar": "👩‍🏫",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Academic English",
      "Kids English"
    ],
    "rating": 4.7,
    "reviewCount": 161,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 4,
    "bio": "Experienced English tutor specializing in academic english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 614,
    "totalLessons": 2315,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-049",
    "name": "Alex Thompson W.",
    "avatar": "👨‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "IELTS Preparation",
      "Medical English"
    ],
    "rating": 4.8,
    "reviewCount": 164,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 5,
    "bio": "Experienced English tutor specializing in ielts preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 626,
    "totalLessons": 2360,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-050",
    "name": "Nina Petrov X.",
    "avatar": "👩‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "TOEFL Preparation",
      "Legal English"
    ],
    "rating": 4.9,
    "reviewCount": 167,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 6,
    "bio": "Experienced English tutor specializing in toefl preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 638,
    "totalLessons": 2405,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-051",
    "name": "Sarah Chen Y.",
    "avatar": "👩‍🏫",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Kids English",
      "Travel English"
    ],
    "rating": 4,
    "reviewCount": 170,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 7,
    "bio": "Experienced English tutor specializing in kids english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 650,
    "totalLessons": 2450,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-052",
    "name": "Dr. Yuki Tanaka Z.",
    "avatar": "👩‍🔬",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Medical English",
      "Pronunciation"
    ],
    "rating": 4.1,
    "reviewCount": 173,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 8,
    "bio": "Experienced English tutor specializing in medical english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 662,
    "totalLessons": 2495,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-053",
    "name": "Marcus Johnson A.",
    "avatar": "👨‍💻",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Legal English",
      "Grammar"
    ],
    "rating": 4.2,
    "reviewCount": 176,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 9,
    "bio": "Experienced English tutor specializing in legal english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 674,
    "totalLessons": 2540,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-054",
    "name": "Emma Wilson B.",
    "avatar": "👩‍💼",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Travel English",
      "Writing"
    ],
    "rating": 4.3,
    "reviewCount": 179,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 10,
    "bio": "Experienced English tutor specializing in travel english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 686,
    "totalLessons": 2585,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-055",
    "name": "Carlos Rodriguez C.",
    "avatar": "👨‍💻",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Pronunciation",
      "Public Speaking"
    ],
    "rating": 4.4,
    "reviewCount": 182,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 11,
    "bio": "Experienced English tutor specializing in pronunciation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 698,
    "totalLessons": 2630,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-056",
    "name": "James Park D.",
    "avatar": "👨‍🎓",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Grammar",
      "Creative Writing"
    ],
    "rating": 4.5,
    "reviewCount": 185,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 12,
    "bio": "Experienced English tutor specializing in grammar. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 710,
    "totalLessons": 2675,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-057",
    "name": "Li Wei E.",
    "avatar": "👨‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Writing",
      "Debate"
    ],
    "rating": 4.6,
    "reviewCount": 188,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 13,
    "bio": "Experienced English tutor specializing in writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 722,
    "totalLessons": 2720,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-058",
    "name": "Maria Garcia F.",
    "avatar": "👩‍🏫",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Public Speaking",
      "Conversational English"
    ],
    "rating": 4.7,
    "reviewCount": 191,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 14,
    "bio": "Experienced English tutor specializing in public speaking. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 734,
    "totalLessons": 2765,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-059",
    "name": "Alex Thompson G.",
    "avatar": "👨‍🏫",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Creative Writing",
      "Business English"
    ],
    "rating": 4.8,
    "reviewCount": 194,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 15,
    "bio": "Experienced English tutor specializing in creative writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 746,
    "totalLessons": 2810,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-060",
    "name": "Nina Petrov H.",
    "avatar": "👩‍🏫",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Debate",
      "Academic English"
    ],
    "rating": 4.9,
    "reviewCount": 197,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 16,
    "bio": "Experienced English tutor specializing in debate. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 758,
    "totalLessons": 2855,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-061",
    "name": "Sarah Chen I.",
    "avatar": "👩‍🏫",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Conversational English",
      "IELTS Preparation"
    ],
    "rating": 4,
    "reviewCount": 200,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 2,
    "bio": "Experienced English tutor specializing in conversational english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 770,
    "totalLessons": 2900,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-062",
    "name": "Dr. Yuki Tanaka J.",
    "avatar": "👩‍🔬",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Business English",
      "TOEFL Preparation"
    ],
    "rating": 4.1,
    "reviewCount": 203,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 3,
    "bio": "Experienced English tutor specializing in business english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 782,
    "totalLessons": 2945,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-063",
    "name": "Marcus Johnson K.",
    "avatar": "👨‍💻",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Academic English",
      "Kids English"
    ],
    "rating": 4.2,
    "reviewCount": 206,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 4,
    "bio": "Experienced English tutor specializing in academic english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 794,
    "totalLessons": 2990,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-064",
    "name": "Emma Wilson L.",
    "avatar": "👩‍💼",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "IELTS Preparation",
      "Medical English"
    ],
    "rating": 4.3,
    "reviewCount": 209,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 5,
    "bio": "Experienced English tutor specializing in ielts preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 806,
    "totalLessons": 3035,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-065",
    "name": "Carlos Rodriguez M.",
    "avatar": "👨‍💻",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "TOEFL Preparation",
      "Legal English"
    ],
    "rating": 4.4,
    "reviewCount": 212,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 6,
    "bio": "Experienced English tutor specializing in toefl preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 818,
    "totalLessons": 3080,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-066",
    "name": "James Park N.",
    "avatar": "👨‍🎓",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Kids English",
      "Travel English"
    ],
    "rating": 4.5,
    "reviewCount": 215,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 7,
    "bio": "Experienced English tutor specializing in kids english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 830,
    "totalLessons": 3125,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-067",
    "name": "Li Wei O.",
    "avatar": "👨‍🏫",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Medical English",
      "Pronunciation"
    ],
    "rating": 4.6,
    "reviewCount": 218,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 8,
    "bio": "Experienced English tutor specializing in medical english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 842,
    "totalLessons": 3170,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-068",
    "name": "Maria Garcia P.",
    "avatar": "👩‍🏫",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Legal English",
      "Grammar"
    ],
    "rating": 4.7,
    "reviewCount": 221,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 9,
    "bio": "Experienced English tutor specializing in legal english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 854,
    "totalLessons": 3215,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-069",
    "name": "Alex Thompson Q.",
    "avatar": "👨‍🏫",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Travel English",
      "Writing"
    ],
    "rating": 4.8,
    "reviewCount": 224,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 10,
    "bio": "Experienced English tutor specializing in travel english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 866,
    "totalLessons": 3260,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-070",
    "name": "Nina Petrov R.",
    "avatar": "👩‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Pronunciation",
      "Public Speaking"
    ],
    "rating": 4.9,
    "reviewCount": 227,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 11,
    "bio": "Experienced English tutor specializing in pronunciation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 878,
    "totalLessons": 3305,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-071",
    "name": "Sarah Chen S.",
    "avatar": "👩‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Grammar",
      "Creative Writing"
    ],
    "rating": 4,
    "reviewCount": 230,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 12,
    "bio": "Experienced English tutor specializing in grammar. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 890,
    "totalLessons": 3350,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-072",
    "name": "Dr. Yuki Tanaka T.",
    "avatar": "👩‍🔬",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Writing",
      "Debate"
    ],
    "rating": 4.1,
    "reviewCount": 233,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 13,
    "bio": "Experienced English tutor specializing in writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 902,
    "totalLessons": 3395,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-073",
    "name": "Marcus Johnson U.",
    "avatar": "👨‍💻",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Public Speaking",
      "Conversational English"
    ],
    "rating": 4.2,
    "reviewCount": 236,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 14,
    "bio": "Experienced English tutor specializing in public speaking. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 914,
    "totalLessons": 3440,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-074",
    "name": "Emma Wilson V.",
    "avatar": "👩‍💼",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Creative Writing",
      "Business English"
    ],
    "rating": 4.3,
    "reviewCount": 239,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 15,
    "bio": "Experienced English tutor specializing in creative writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 926,
    "totalLessons": 3485,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-075",
    "name": "Carlos Rodriguez W.",
    "avatar": "👨‍💻",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Debate",
      "Academic English"
    ],
    "rating": 4.4,
    "reviewCount": 242,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 16,
    "bio": "Experienced English tutor specializing in debate. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 938,
    "totalLessons": 3530,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-076",
    "name": "James Park X.",
    "avatar": "👨‍🎓",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Conversational English",
      "IELTS Preparation"
    ],
    "rating": 4.5,
    "reviewCount": 245,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 2,
    "bio": "Experienced English tutor specializing in conversational english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 950,
    "totalLessons": 3575,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-077",
    "name": "Li Wei Y.",
    "avatar": "👨‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Business English",
      "TOEFL Preparation"
    ],
    "rating": 4.6,
    "reviewCount": 248,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 3,
    "bio": "Experienced English tutor specializing in business english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 962,
    "totalLessons": 3620,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-078",
    "name": "Maria Garcia Z.",
    "avatar": "👩‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Academic English",
      "Kids English"
    ],
    "rating": 4.7,
    "reviewCount": 251,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 4,
    "bio": "Experienced English tutor specializing in academic english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 974,
    "totalLessons": 3665,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-079",
    "name": "Alex Thompson A.",
    "avatar": "👨‍🏫",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "IELTS Preparation",
      "Medical English"
    ],
    "rating": 4.8,
    "reviewCount": 254,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 5,
    "bio": "Experienced English tutor specializing in ielts preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 986,
    "totalLessons": 3710,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-080",
    "name": "Nina Petrov B.",
    "avatar": "👩‍🏫",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "TOEFL Preparation",
      "Legal English"
    ],
    "rating": 4.9,
    "reviewCount": 257,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 6,
    "bio": "Experienced English tutor specializing in toefl preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 998,
    "totalLessons": 3755,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-081",
    "name": "Sarah Chen C.",
    "avatar": "👩‍🏫",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Kids English",
      "Travel English"
    ],
    "rating": 4,
    "reviewCount": 260,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 7,
    "bio": "Experienced English tutor specializing in kids english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1010,
    "totalLessons": 3800,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-082",
    "name": "Dr. Yuki Tanaka D.",
    "avatar": "👩‍🔬",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Medical English",
      "Pronunciation"
    ],
    "rating": 4.1,
    "reviewCount": 263,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 8,
    "bio": "Experienced English tutor specializing in medical english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 1022,
    "totalLessons": 3845,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-083",
    "name": "Marcus Johnson E.",
    "avatar": "👨‍💻",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Legal English",
      "Grammar"
    ],
    "rating": 4.2,
    "reviewCount": 266,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 9,
    "bio": "Experienced English tutor specializing in legal english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1034,
    "totalLessons": 3890,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-084",
    "name": "Emma Wilson F.",
    "avatar": "👩‍💼",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Travel English",
      "Writing"
    ],
    "rating": 4.3,
    "reviewCount": 269,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 10,
    "bio": "Experienced English tutor specializing in travel english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1046,
    "totalLessons": 3935,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-085",
    "name": "Carlos Rodriguez G.",
    "avatar": "👨‍💻",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Pronunciation",
      "Public Speaking"
    ],
    "rating": 4.4,
    "reviewCount": 272,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 11,
    "bio": "Experienced English tutor specializing in pronunciation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 1058,
    "totalLessons": 3980,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-086",
    "name": "James Park H.",
    "avatar": "👨‍🎓",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Grammar",
      "Creative Writing"
    ],
    "rating": 4.5,
    "reviewCount": 275,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 12,
    "bio": "Experienced English tutor specializing in grammar. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1070,
    "totalLessons": 4025,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-087",
    "name": "Li Wei I.",
    "avatar": "👨‍🏫",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Writing",
      "Debate"
    ],
    "rating": 4.6,
    "reviewCount": 278,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 13,
    "bio": "Experienced English tutor specializing in writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1082,
    "totalLessons": 4070,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-088",
    "name": "Maria Garcia J.",
    "avatar": "👩‍🏫",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Public Speaking",
      "Conversational English"
    ],
    "rating": 4.7,
    "reviewCount": 281,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 14,
    "bio": "Experienced English tutor specializing in public speaking. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 1094,
    "totalLessons": 4115,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-089",
    "name": "Alex Thompson K.",
    "avatar": "👨‍🏫",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Creative Writing",
      "Business English"
    ],
    "rating": 4.8,
    "reviewCount": 284,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 15,
    "bio": "Experienced English tutor specializing in creative writing. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1106,
    "totalLessons": 4160,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-090",
    "name": "Nina Petrov L.",
    "avatar": "👩‍🏫",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Debate",
      "Academic English"
    ],
    "rating": 4.9,
    "reviewCount": 287,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 16,
    "bio": "Experienced English tutor specializing in debate. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1118,
    "totalLessons": 4205,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-091",
    "name": "Sarah Chen M.",
    "avatar": "👩‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Conversational English",
      "IELTS Preparation"
    ],
    "rating": 4,
    "reviewCount": 290,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 2,
    "bio": "Experienced English tutor specializing in conversational english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 1130,
    "totalLessons": 4250,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-092",
    "name": "Dr. Yuki Tanaka N.",
    "avatar": "👩‍🔬",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Business English",
      "TOEFL Preparation"
    ],
    "rating": 4.1,
    "reviewCount": 293,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 3,
    "bio": "Experienced English tutor specializing in business english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1142,
    "totalLessons": 4295,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-093",
    "name": "Marcus Johnson O.",
    "avatar": "👨‍💻",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Academic English",
      "Kids English"
    ],
    "rating": 4.2,
    "reviewCount": 296,
    "hourlyRate": 45,
    "currency": "USD",
    "experience": 4,
    "bio": "Experienced English tutor specializing in academic english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1154,
    "totalLessons": 4340,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-094",
    "name": "Emma Wilson P.",
    "avatar": "👩‍💼",
    "nationality": "Canada",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "IELTS Preparation",
      "Medical English"
    ],
    "rating": 4.3,
    "reviewCount": 299,
    "hourlyRate": 50,
    "currency": "USD",
    "experience": 5,
    "bio": "Experienced English tutor specializing in ielts preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 1166,
    "totalLessons": 4385,
    "verified": true,
    "featured": false,
    "certifications": [
      "TEFL"
    ],
    "teachingStyle": [
      "Relaxed",
      "Communicative"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-095",
    "name": "Carlos Rodriguez Q.",
    "avatar": "👨‍💻",
    "nationality": "Australia",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "TOEFL Preparation",
      "Legal English"
    ],
    "rating": 4.4,
    "reviewCount": 302,
    "hourlyRate": 55,
    "currency": "USD",
    "experience": 6,
    "bio": "Experienced English tutor specializing in toefl preparation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1178,
    "totalLessons": 4430,
    "verified": true,
    "featured": false,
    "certifications": [
      "DELTA"
    ],
    "teachingStyle": [
      "Intensive",
      "Task-based"
    ],
    "timezone": "UTC+10"
  },
  {
    "id": "tutor-096",
    "name": "James Park R.",
    "avatar": "👨‍🎓",
    "nationality": "Ireland",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Kids English",
      "Travel English"
    ],
    "rating": 4.5,
    "reviewCount": 305,
    "hourlyRate": 60,
    "currency": "USD",
    "experience": 7,
    "bio": "Experienced English tutor specializing in kids english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1190,
    "totalLessons": 4475,
    "verified": true,
    "featured": false,
    "certifications": [
      "Cambridge Certified"
    ],
    "teachingStyle": [
      "Communicative",
      "Immersive"
    ],
    "timezone": "UTC+8"
  },
  {
    "id": "tutor-097",
    "name": "Li Wei S.",
    "avatar": "👨‍🏫",
    "nationality": "New Zealand",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Medical English",
      "Pronunciation"
    ],
    "rating": 4.6,
    "reviewCount": 308,
    "hourlyRate": 25,
    "currency": "USD",
    "experience": 8,
    "bio": "Experienced English tutor specializing in medical english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 1202,
    "totalLessons": 4520,
    "verified": true,
    "featured": false,
    "certifications": [
      "Oxford TEFL"
    ],
    "teachingStyle": [
      "Task-based",
      "Interactive"
    ],
    "timezone": "UTC+0"
  },
  {
    "id": "tutor-098",
    "name": "Maria Garcia T.",
    "avatar": "👩‍🏫",
    "nationality": "South Africa",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Legal English",
      "Grammar"
    ],
    "rating": 4.7,
    "reviewCount": 311,
    "hourlyRate": 30,
    "currency": "USD",
    "experience": 9,
    "bio": "Experienced English tutor specializing in legal english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1214,
    "totalLessons": 4565,
    "verified": true,
    "featured": false,
    "certifications": [
      "Trinity Cert"
    ],
    "teachingStyle": [
      "Immersive",
      "Structured"
    ],
    "timezone": "UTC-5"
  },
  {
    "id": "tutor-099",
    "name": "Alex Thompson U.",
    "avatar": "👨‍🏫",
    "nationality": "United States",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Travel English",
      "Writing"
    ],
    "rating": 4.8,
    "reviewCount": 314,
    "hourlyRate": 35,
    "currency": "USD",
    "experience": 10,
    "bio": "Experienced English tutor specializing in travel english. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 24 hours",
    "totalStudents": 1226,
    "totalLessons": 4610,
    "verified": true,
    "featured": false,
    "certifications": [
      "TESOL Certified"
    ],
    "teachingStyle": [
      "Interactive",
      "Relaxed"
    ],
    "timezone": "UTC+1"
  },
  {
    "id": "tutor-100",
    "name": "Nina Petrov V.",
    "avatar": "👩‍🏫",
    "nationality": "United Kingdom",
    "nativeLanguage": "English",
    "languagesSpoken": [
      "English",
      "Chinese",
      "Spanish"
    ],
    "specializations": [
      "Pronunciation",
      "Public Speaking"
    ],
    "rating": 4.9,
    "reviewCount": 317,
    "hourlyRate": 40,
    "currency": "USD",
    "experience": 11,
    "bio": "Experienced English tutor specializing in pronunciation. Passionate about helping students achieve their language learning goals through personalized and engaging lessons.",
    "availability": [
      "Monday",
      "Wednesday",
      "Friday",
      "Saturday"
    ],
    "responseTime": "Within 1 hour",
    "totalStudents": 1238,
    "totalLessons": 4655,
    "verified": true,
    "featured": false,
    "certifications": [
      "CELTA"
    ],
    "teachingStyle": [
      "Structured",
      "Intensive"
    ],
    "timezone": "UTC+10"
  }
];
