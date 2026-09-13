interface AnnouncementOptions {
  priority?: 'polite' | 'assertive';
  timeout?: number;
}

interface QueuedAnnouncement {
  message: string;
  priority: 'polite' | 'assertive';
  timestamp: number;
}

class ScreenReaderService {
  private politeRegion: HTMLElement | null = null;
  private assertiveRegion: HTMLElement | null = null;
  private queue: QueuedAnnouncement[] = [];
  private processing = false;
  private timeout = 1000;

  constructor() {
    this.init();
  }

  private init() {
    if (typeof document === 'undefined') return;

    this.politeRegion = document.getElementById('aria-live-polite');
    this.assertiveRegion = document.getElementById('aria-live-assertive');

    if (!this.politeRegion) {
      this.politeRegion = this.createRegion('polite');
    }
    if (!this.assertiveRegion) {
      this.assertiveRegion = this.createRegion('assertive');
    }
  }

  private createRegion(priority: 'polite' | 'assertive'): HTMLElement {
    const region = document.createElement('div');
    region.id = `aria-live-${priority}`;
    region.setAttribute('aria-live', priority);
    region.setAttribute('aria-atomic', 'true');
    region.setAttribute('role', priority === 'assertive' ? 'alert' : 'status');
    region.className = 'sr-only';
    document.body.appendChild(region);
    return region;
  }

  announce(message: string, options: AnnouncementOptions = {}) {
    const { priority = 'polite', timeout = this.timeout } = options;

    if (!message.trim()) return;

    const announcement: QueuedAnnouncement = {
      message: message.trim(),
      priority,
      timestamp: Date.now(),
    };

    if (priority === 'assertive') {
      this.queue.unshift(announcement);
      if (this.processing) {
        this.clearQueue();
      }
    } else {
      this.queue.push(announcement);
    }

    this.processQueue(timeout);
  }

  private processQueue(timeout: number) {
    if (this.processing || this.queue.length === 0) return;

    this.processing = true;
    const announcement = this.queue.shift();
    if (!announcement) {
      this.processing = false;
      return;
    }

    const region = announcement.priority === 'assertive'
      ? this.assertiveRegion
      : this.politeRegion;

    if (region) {
      region.textContent = '';
      requestAnimationFrame(() => {
        region.textContent = announcement.message;
      });
    }

    setTimeout(() => {
      if (region) {
        region.textContent = '';
      }
      this.processing = false;
      if (this.queue.length > 0) {
        this.processQueue(timeout);
      }
    }, timeout);
  }

  private clearQueue() {
    this.queue = this.queue.filter(a => a.priority === 'assertive');
  }

  clear() {
    this.queue = [];
    this.processing = false;
    if (this.politeRegion) this.politeRegion.textContent = '';
    if (this.assertiveRegion) this.assertiveRegion.textContent = '';
  }

  destroy() {
    this.clear();
    this.politeRegion?.remove();
    this.assertiveRegion?.remove();
  }
}

let instance: ScreenReaderService | null = null;

export const getScreenReaderService = (): ScreenReaderService => {
  if (!instance) {
    instance = new ScreenReaderService();
  }
  return instance;
};

export const announce = (message: string, options?: AnnouncementOptions) => {
  getScreenReaderService().announce(message, options);
};

export const announcePolite = (message: string) => {
  announce(message, { priority: 'polite' });
};

export const announceAssertive = (message: string) => {
  announce(message, { priority: 'assertive' });
};

export default ScreenReaderService;
