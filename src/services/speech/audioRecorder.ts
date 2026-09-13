export type AudioFormat = 'webm' | 'mp3' | 'wav' | 'ogg';

export interface AudioRecorderOptions {
  format?: AudioFormat;
  sampleRate?: number;
  channelCount?: number;
  maxDuration?: number;
  onTimeUpdate?: (seconds: number) => void;
}

export interface RecordingResult {
  blob: Blob;
  url: string;
  duration: number;
  format: AudioFormat;
}

export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
}

const MIME_TYPES: Record<AudioFormat, string[]> = {
  webm: ['audio/webm;codecs=opus', 'audio/webm'],
  mp3: ['audio/mpeg', 'audio/mp3'],
  wav: ['audio/wav'],
  ogg: ['audio/ogg;codecs=opus', 'audio/ogg'],
};

export class AudioRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private stream: MediaStream | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private startTime = 0;
  private pausedTime = 0;
  private totalPausedDuration = 0;
  private state: RecordingState = {
    isRecording: false,
    isPaused: false,
    duration: 0,
  };
  private options: Required<AudioRecorderOptions>;
  private resolveRecording: ((result: RecordingResult) => void) | null = null;
  private rejectRecording: ((error: Error) => void) | null = null;

  constructor(options: AudioRecorderOptions = {}) {
    this.options = {
      format: options.format ?? 'webm',
      sampleRate: options.sampleRate ?? 44100,
      channelCount: options.channelCount ?? 1,
      maxDuration: options.maxDuration ?? 60,
      onTimeUpdate: options.onTimeUpdate ?? (() => {}),
    };
  }

  private getSupportedMimeType(): string | null {
    const types = MIME_TYPES[this.options.format];
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) return type;
    }
    return null;
  }

  private startTimer(): void {
    this.startTime = performance.now();
    this.totalPausedDuration = 0;
    this.timer = setInterval(() => {
      if (this.state.isPaused) return;
      const elapsed = (performance.now() - this.startTime - this.totalPausedDuration) / 1000;
      this.state.duration = elapsed;
      this.options.onTimeUpdate(Math.floor(elapsed));
      if (elapsed >= this.options.maxDuration) {
        this.stop();
      }
    }, 200);
  }

  private stopTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  async start(): Promise<void> {
    if (this.state.isRecording) return;
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: this.options.sampleRate,
          channelCount: this.options.channelCount,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      const mimeType = this.getSupportedMimeType();
      const options: MediaRecorderOptions = mimeType ? { mimeType } : {};
      this.mediaRecorder = new MediaRecorder(this.stream, options);
      this.chunks = [];
      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.chunks.push(event.data);
        }
      };
      this.mediaRecorder.start(250);
      this.state.isRecording = true;
      this.state.isPaused = false;
      this.state.duration = 0;
      this.startTimer();
    } catch (error) {
      throw new Error(`Failed to start recording: ${(error as Error).message}`);
    }
  }

  stop(): Promise<RecordingResult> {
    return new Promise((resolve, reject) => {
      if (!this.state.isRecording || !this.mediaRecorder) {
        reject(new Error('Not recording'));
        return;
      }
      this.resolveRecording = resolve;
      this.rejectRecording = reject;
      this.mediaRecorder.onstop = () => {
        this.stopTimer();
        this.state.isRecording = false;
        this.state.isPaused = false;
        const format = this.options.format;
        const mimeType = this.getSupportedMimeType() || 'audio/webm';
        const blob = new Blob(this.chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const result: RecordingResult = {
          blob,
          url,
          duration: this.state.duration,
          format,
        };
        this.cleanup();
        resolve(result);
      };
      this.mediaRecorder.stop();
      if (this.stream) {
        this.stream.getTracks().forEach((track) => track.stop());
      }
    });
  }

  pause(): void {
    if (!this.state.isRecording || this.state.isPaused) return;
    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.pause();
    }
    this.state.isPaused = true;
    this.pausedTime = performance.now();
  }

  resume(): void {
    if (!this.state.isRecording || !this.state.isPaused) return;
    if (this.mediaRecorder && this.mediaRecorder.state === 'paused') {
      this.mediaRecorder.resume();
    }
    const pauseDuration = performance.now() - this.pausedTime;
    this.totalPausedDuration += pauseDuration;
    this.state.isPaused = false;
  }

  abort(): void {
    this.stopTimer();
    if (this.mediaRecorder && this.state.isRecording) {
      this.mediaRecorder.stop();
    }
    this.cleanup();
    this.state.isRecording = false;
    this.state.isPaused = false;
    this.state.duration = 0;
  }

  private cleanup(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    this.mediaRecorder = null;
    this.chunks = [];
  }

  getState(): RecordingState {
    return { ...this.state };
  }

  getDuration(): number {
    return this.state.duration;
  }

  setMaxDuration(seconds: number): void {
    this.options.maxDuration = seconds;
  }

  setFormat(format: AudioFormat): void {
    this.options.format = format;
  }

  destroy(): void {
    this.abort();
  }
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function isAudioRecordingSupported(): boolean {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
}
