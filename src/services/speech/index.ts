export { SpeechRecognitionService, isSpeechRecognitionSupported, getSupportedLanguages, getSpeechRecognitionService } from './speechRecognition';
export type { SpeechRecognitionResult, SpeechRecognitionError, SpeechRecognitionOptions } from './speechRecognition';

export { scorePronunciation, compareTexts, detectPauses } from './pronunciationScorer';
export type { PronunciationScore, CharacterFeedback, FluencyMetrics } from './pronunciationScorer';

export { AudioRecorder, formatDuration, isAudioRecordingSupported } from './audioRecorder';
export type { AudioFormat, AudioRecorderOptions, RecordingResult, RecordingState } from './audioRecorder';
