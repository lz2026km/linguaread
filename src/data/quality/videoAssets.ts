// Real media assets for the mock video catalogue. The generated banks used
// `linear-gradient(...)` thumbnails and `media.linguaread.example` URLs, which
// cannot be displayed or played. Aggregation maps them onto public Unsplash
// images and the Google sample-video bucket, preserving the authored metadata.

export interface VideoAssetLike {
  thumbnail: string;
  videoUrl: string;
}

const THUMBNAILS = [
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=225&fit=crop',
];

const VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
];

export function realifyVideo<T extends VideoAssetLike>(video: T, index: number): T {
  const thumbnailNeedsRepair = !/^https?:\/\/images\.unsplash\.com\//.test(video.thumbnail);
  const videoNeedsRepair = !/^https?:\/\//.test(video.videoUrl) || /(example\.(com|org|net)|\.example\b|media\.linguaread)/.test(video.videoUrl);
  if (!thumbnailNeedsRepair && !videoNeedsRepair) return video;
  return {
    ...video,
    thumbnail: thumbnailNeedsRepair ? THUMBNAILS[index % THUMBNAILS.length] : video.thumbnail,
    videoUrl: videoNeedsRepair ? VIDEOS[index % VIDEOS.length] : video.videoUrl,
  };
}
