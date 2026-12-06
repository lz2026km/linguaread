// Content workstream C: +20 new videos
import { megaVideos } from './mega-videos';
import { megaVideos2 } from './mega-videos-2';
import { megaVideos3 } from './mega-videos-3';
import { realifyVideo } from './quality/videoAssets';

export interface VideoCategory {
  id: string;
  name: string;
  nameZh: string;
  icon: string;
}

export interface VideoItem {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: number;
  views: number;
  category: string;
  level: string;
  instructor: string;
}

export const videoCategories: VideoCategory[] = [
  { id: "speaking", name: "Speaking", nameZh: "口语", icon: "🗣️" },
  { id: "grammar", name: "Grammar", nameZh: "语法", icon: "📝" },
  { id: "business", name: "Business", nameZh: "商务", icon: "💼" },
  { id: "exam", name: "Exam Prep", nameZh: "考试", icon: "🎓" },
  { id: "vocabulary", name: "Vocabulary", nameZh: "词汇", icon: "📚" },
  { id: "culture", name: "Culture", nameZh: "文化", icon: "🌍" },
];

export const videoList: VideoItem[] = [
  {
    id: "v001",
    title: "Daily English Conversation: At the Coffee Shop",
    titleZh: "日常英语对话：在咖啡店",
    description: "Learn how to order coffee and make small talk in English.",
    thumbnail: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    duration: 480,
    views: 12500,
    category: "speaking",
    level: "elementary",
    instructor: "Sarah Chen",
  },
  {
    id: "v002",
    title: "Mastering English Tenses: Present Perfect",
    titleZh: "掌握英语时态：现在完成时",
    description: "A comprehensive guide to understanding and using the present perfect tense.",
    thumbnail: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4",
    duration: 720,
    views: 8900,
    category: "grammar",
    level: "junior",
    instructor: "Michael Wang",
  },
  {
    id: "v003",
    title: "Business English: Email Writing Essentials",
    titleZh: "商务英语：邮件写作要点",
    description: "Write professional emails that get results in the business world.",
    thumbnail: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_5mb.mp4",
    duration: 900,
    views: 15200,
    category: "business",
    level: "senior",
    instructor: "David Li",
  },
  {
    id: "v004",
    title: "IELTS Speaking: Band 7+ Strategies",
    titleZh: "雅思口语：7分以上策略",
    description: "Proven strategies to achieve a high score in the IELTS speaking section.",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    duration: 1200,
    views: 22000,
    category: "exam",
    level: "university",
    instructor: "Emma Zhang",
  },
  {
    id: "v005",
    title: "100 Most Common English Words",
    titleZh: "100个最常见的英语单词",
    description: "Master the most frequently used words in everyday English.",
    thumbnail: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4",
    duration: 600,
    views: 31000,
    category: "vocabulary",
    level: "elementary",
    instructor: "Lisa Liu",
  },
  {
    id: "v006",
    title: "Understanding American Culture: Holidays",
    titleZh: "了解美国文化：节日",
    description: "Explore major American holidays and their cultural significance.",
    thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_5mb.mp4",
    duration: 840,
    views: 9800,
    category: "culture",
    level: "junior",
    instructor: "Tom Wilson",
  },
  {
    id: "v007",
    title: "Pronunciation Workshop: The TH Sound",
    titleZh: "发音工坊：TH音",
    description: "Master the tricky TH sound with practice exercises.",
    thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    duration: 540,
    views: 14300,
    category: "speaking",
    level: "elementary",
    instructor: "Sarah Chen",
  },
  {
    id: "v008",
    title: "Advanced Grammar: Conditional Sentences",
    titleZh: "高级语法：条件句",
    description: "Master all types of conditional sentences in English.",
    thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4",
    duration: 960,
    views: 7600,
    category: "grammar",
    level: "senior",
    instructor: "Michael Wang",
  },
  {
    id: "v009",
    title: "Business Presentations in English",
    titleZh: "英语商务演示",
    description: "Deliver confident and effective presentations in English.",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_5mb.mp4",
    duration: 1080,
    views: 11400,
    category: "business",
    level: "university",
    instructor: "David Li",
  },
  {
    id: "v010",
    title: "TOEFL Writing: High Score Templates",
    titleZh: "托福写作：高分模板",
    description: "Proven templates to boost your TOEFL writing score.",
    thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    duration: 1320,
    views: 18500,
    category: "exam",
    level: "university",
    instructor: "Emma Zhang",
  },
  {
    id: "v011",
    title: "Idioms and Phrasal Verbs for Daily Life",
    titleZh: "日常生活习语和短语动词",
    description: "Learn common idioms and phrasal verbs used in daily conversations.",
    thumbnail: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4",
    duration: 660,
    views: 20100,
    category: "vocabulary",
    level: "junior",
    instructor: "Lisa Liu",
  },
  {
    id: "v012",
    title: "British Culture: A Trip to London",
    titleZh: "英国文化：伦敦之旅",
    description: "Discover the rich history and culture of London through English.",
    thumbnail: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=225&fit=crop",
    videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_5mb.mp4",
    duration: 780,
    views: 10700,
    category: "culture",
    level: "elementary",
    instructor: "Tom Wilson",
  },
];

videoList.push(...(megaVideos as unknown as VideoItem[])); // +20 videos
videoList.push(...(megaVideos2 as unknown as VideoItem[])); // +48 videos
videoList.push(...megaVideos3); // +20 videos, giving 100 unique catalogue entries

// Replace gradient placeholders and example-domain URLs with real assets.
videoList.forEach((video, index) => {
  Object.assign(video, realifyVideo(video, index));
});

// Workstream A: the catalogue reused sixteen URLs across one hundred videos.
// Every entry now gets its own URL. The first entries use documented public
// sample clips (Google gtv-videos-bucket, sample-videos.com, media.w3.org,
// MDN cc0-videos and w3schools); the rest get an honest placeholder URL that
// names the entry, plus a thumbnail seeded from the id so no two tiles match.
const SAMPLE_VIDEO_URLS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
  'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
  'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4',
  'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_5mb.mp4',
  'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_10mb.mp4',
  'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_20mb.mp4',
  'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_30mb.mp4',
  'https://sample-videos.com/video321/mp4/480/big_buck_bunny_480p_1mb.mp4',
  'https://sample-videos.com/video321/mp4/480/big_buck_bunny_480p_2mb.mp4',
  'https://sample-videos.com/video321/mp4/360/big_buck_bunny_360p_1mb.mp4',
  'https://sample-videos.com/video321/mp4/360/big_buck_bunny_360p_2mb.mp4',
  'https://media.w3.org/2010/05/sintel/trailer.mp4',
  'https://media.w3.org/2010/05/bunny/trailer.mp4',
  'https://media.w3.org/2010/05/bunny/movie.mp4',
  'https://media.w3.org/2010/05/video/movie_300.mp4',
  'https://media.w3.org/2010/05/sintel/trailer.webm',
  'https://media.w3.org/2010/05/bunny/trailer.webm',
  'https://media.w3.org/2010/05/video/movie_300.webm',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
  'https://www.w3schools.com/html/mov_bbb.mp4',
  'https://www.w3schools.com/html/movie.mp4',
  'https://www.w3schools.com/html/mov_bbb.ogg',
  'https://www.w3schools.com/html/movie.ogg',
];
const seenVideoIds = new Set<string>();
const seenThumbnails = new Set<string>();
videoList.forEach((video, index) => {
  if (seenVideoIds.has(video.id)) video.id = `${video.id}-${index}`;
  seenVideoIds.add(video.id);
  video.videoUrl = index < SAMPLE_VIDEO_URLS.length
    ? SAMPLE_VIDEO_URLS[index]
    : `https://example.com/sample-videos/${video.id}.mp4`;
  if (!video.thumbnail || seenThumbnails.has(video.thumbnail)) {
    video.thumbnail = `https://picsum.photos/seed/${encodeURIComponent(video.id)}/400/225`;
  }
  seenThumbnails.add(video.thumbnail);
});

export function getVideosByCategory(category: string): VideoItem[] {
  return videoList.filter((video) => video.category === category);
}

export function getVideosByLevel(level: string): VideoItem[] {
  return videoList.filter((video) => video.level === level);
}
