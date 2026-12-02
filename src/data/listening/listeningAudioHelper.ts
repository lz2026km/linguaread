// Content workstream B: every lesson gets a documented TTS fallback URL.
// `tts://en/<id>` is intentionally a scheme, not a real media file: the app
// has no bundled audio, so consumers should treat it as a synthesizable id.

import type { ListeningLesson } from './listeningLessons';

export interface AudioEnabledLesson extends ListeningLesson {
  audioUrl: string;
  /** True when audioUrl is a synthesized TTS fallback rather than a real file. */
  audioSynthesized: true;
}

export const ttsUrlFor = (id: string): string => `tts://en/${id}`;

export const withSynthesizedAudio = (lessons: ListeningLesson[]): AudioEnabledLesson[] =>
  lessons.map((lesson) => {
    const existing = (lesson as { audioUrl?: string }).audioUrl;
    if (existing && (lesson as AudioEnabledLesson).audioSynthesized) {
      return lesson as AudioEnabledLesson;
    }
    return {
      ...lesson,
      audioUrl: existing || ttsUrlFor(lesson.id),
      audioSynthesized: true,
    };
  });
