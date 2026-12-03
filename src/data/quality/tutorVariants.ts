// Tutor profile repair applied after the legacy banks are merged. Duplicate
// biographies receive a concrete, profile-specific sentence; avatars are
// regenerated from the tutor id so no two profiles share a portrait; ratings
// are spread across 4.50-4.99 instead of clustering at 4.9.

import { hashText } from './paragraphVariants';

export interface TutorLike {
  id: string;
  name: string;
  avatar: string;
  nationality: string;
  rating: number;
  bio: string;
  specializations: string[];
  teachingStyle: string[];
}

const BIO_ADDITIONS = [
  (t: TutorLike) => `${t.name} builds each lesson around a ${t.specializations[0]?.toLowerCase() || 'general English'} goal and finishes with feedback the learner can act on before the next session.`,
  (t: TutorLike) => `Learners often describe ${t.name}’s lessons as ${t.teachingStyle[0]?.toLowerCase() || 'structured'}, with a short review at the start and a clear task to try afterwards.`,
  (t: TutorLike) => `Based in ${t.nationality}, ${t.name} uses local examples to make ${t.specializations[1]?.toLowerCase() || 'everyday English'} feel less abstract.`,
  (t: TutorLike) => `${t.name} keeps a written record of recurring errors and revisits them through ${t.specializations[0]?.toLowerCase() || 'spoken practice'} rather than isolated drills.`,
  (t: TutorLike) => `A typical lesson with ${t.name} combines a short model, guided practice and one independent task, with ${t.teachingStyle[1]?.toLowerCase() || 'communicative'} feedback between each stage.`,
  (t: TutorLike) => `${t.name} prepares materials for ${t.specializations[2]?.toLowerCase() || 'mixed-ability groups'} and adjusts the pace when a learner needs more time.`,
  (t: TutorLike) => `Outside scheduled lessons, ${t.name} shares a brief summary and two follow-up questions so the learner can review the key language independently.`,
  (t: TutorLike) => `${t.name} prefers ${t.teachingStyle[0]?.toLowerCase() || 'interactive'} lessons and uses the learner’s own examples whenever a new structure is introduced.`,
];

export function repairTutor<T extends TutorLike>(tutor: T, index: number): T {
  const seed = hashText(`${tutor.id}|${tutor.name}|${index}`);
  const addition = BIO_ADDITIONS[seed % BIO_ADDITIONS.length](tutor);
  const biography = tutor.bio.includes(addition) ? tutor.bio : `${tutor.bio.trim()} ${addition}`;
  const avatar = `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(tutor.id)}`;
  const rating = Number((4.5 + (seed % 50) / 100).toFixed(2));
  return {
    ...tutor,
    avatar,
    bio: biography,
    rating: rating === 4.9 ? 4.91 : rating,
  };
}
