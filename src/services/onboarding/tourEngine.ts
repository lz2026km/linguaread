interface TourStep {
  id: string;
  target: string;
  title: string;
  content: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  showNext?: boolean;
  showPrev?: boolean;
  showSkip?: boolean;
  highlightPadding?: number;
}

interface TourOptions {
  steps: TourStep[];
  onComplete?: () => void;
  onSkip?: () => void;
  onStepChange?: (stepIndex: number) => void;
}

interface TourState {
  isActive: boolean;
  currentStep: number;
  targetElement: HTMLElement | null;
  tooltipPosition: { top: number; left: number };
}

const TOUR_STORAGE_KEY = 'linguaread_tour_completed';

/**
 * Escape step-provided strings before they are interpolated into the tooltip's
 * innerHTML. Tour titles/content may come from CMS/config data, so they must be
 * treated as untrusted text (XSS hardening).
 */
function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

class TourEngine {
  private steps: TourStep[] = [];
  private currentStep = 0;
  private isActive = false;
  private overlay: HTMLElement | null = null;
  private tooltip: HTMLElement | null = null;
  private highlight: HTMLElement | null = null;
  private options: TourOptions;
  private onStepChangeCallback?: (stepIndex: number) => void;

  constructor(options: TourOptions) {
    this.options = options;
    this.steps = options.steps;
    this.onStepChangeCallback = options.onStepChange;
  }

  static hasCompletedTour(tourId: string): boolean {
    try {
      const completed = localStorage.getItem(TOUR_STORAGE_KEY);
      if (!completed) return false;
      const tours = JSON.parse(completed);
      return tours[tourId] === true;
    } catch {
      return false;
    }
  }

  static markTourCompleted(tourId: string) {
    try {
      const completed = localStorage.getItem(TOUR_STORAGE_KEY);
      const tours = completed ? JSON.parse(completed) : {};
      tours[tourId] = true;
      localStorage.setItem(TOUR_STORAGE_KEY, JSON.stringify(tours));
    } catch (error) {
   console.warn('[tourEngine.ts] Ignored error:', error);
 }
  }

  start() {
    if (this.steps.length === 0) return;
    this.isActive = true;
    this.currentStep = 0;
    this.createOverlay();
    this.showStep(this.currentStep);
  }

  private createOverlay() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'tour-overlay';
    this.overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9998;
      background: rgba(0, 0, 0, 0.5);
      pointer-events: none;
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(this.overlay);

    this.highlight = document.createElement('div');
    this.highlight.className = 'tour-highlight';
    this.highlight.style.cssText = `
      position: fixed;
      z-index: 9999;
      border: 2px solid #6366f1;
      border-radius: 8px;
      box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2);
      transition: all 0.3s ease;
      pointer-events: none;
    `;
    document.body.appendChild(this.highlight);

    this.tooltip = document.createElement('div');
    this.tooltip.className = 'tour-tooltip';
    this.tooltip.style.cssText = `
      position: fixed;
      z-index: 10000;
      background: white;
      border-radius: 12px;
      padding: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      max-width: 320px;
      transition: all 0.3s ease;
    `;
    document.body.appendChild(this.tooltip);
  }

  private showStep(index: number) {
    const step = this.steps[index];
    if (!step) {
      this.complete();
      return;
    }

    const target = document.querySelector(step.target) as HTMLElement;
    if (!target) {
      this.next();
      return;
    }

    this.onStepChangeCallback?.(index);

    const rect = target.getBoundingClientRect();
    const padding = step.highlightPadding || 8;

    if (this.highlight) {
      this.highlight.style.top = `${rect.top - padding}px`;
      this.highlight.style.left = `${rect.left - padding}px`;
      this.highlight.style.width = `${rect.width + padding * 2}px`;
      this.highlight.style.height = `${rect.height + padding * 2}px`;
    }

    if (this.tooltip) {
      this.tooltip.innerHTML = this.renderTooltip(step, index);

      const tooltipRect = this.tooltip.getBoundingClientRect();
      let top = 0;
      let left = 0;

      switch (step.placement || 'bottom') {
        case 'top':
          top = rect.top - tooltipRect.height - 16;
          left = rect.left + (rect.width - tooltipRect.width) / 2;
          break;
        case 'bottom':
          top = rect.bottom + 16;
          left = rect.left + (rect.width - tooltipRect.width) / 2;
          break;
        case 'left':
          top = rect.top + (rect.height - tooltipRect.height) / 2;
          left = rect.left - tooltipRect.width - 16;
          break;
        case 'right':
          top = rect.top + (rect.height - tooltipRect.height) / 2;
          left = rect.right + 16;
          break;
      }

      left = Math.max(16, Math.min(left, window.innerWidth - tooltipRect.width - 16));
      top = Math.max(16, Math.min(top, window.innerHeight - tooltipRect.height - 16));

      this.tooltip.style.top = `${top}px`;
      this.tooltip.style.left = `${left}px`;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  private renderTooltip(step: TourStep, index: number): string {
    const showNext = step.showNext !== false;
    const showPrev = step.showPrev !== false && index > 0;
    const showSkip = step.showSkip !== false;

    return `
      <div style="margin-bottom: 12px;">
        <h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 600; color: #1f2937;">
          ${escapeHtml(step.title)}
        </h3>
        <p style="margin: 0; font-size: 14px; color: #6b7280; line-height: 1.5;">
          ${escapeHtml(step.content)}
        </p>
      </div>
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <span style="font-size: 12px; color: #9ca3af;">
          ${index + 1} / ${this.steps.length}
        </span>
        <div style="display: flex; gap: 8px;">
          ${showSkip ? `<button class="tour-btn tour-skip" style="padding: 6px 12px; border: 1px solid #e5e7eb; border-radius: 6px; background: white; color: #6b7280; font-size: 13px; cursor: pointer;">跳过</button>` : ''}
          ${showPrev ? `<button class="tour-btn tour-prev" style="padding: 6px 12px; border: 1px solid #e5e7eb; border-radius: 6px; background: white; color: #374151; font-size: 13px; cursor: pointer;">上一步</button>` : ''}
          ${showNext ? `<button class="tour-btn tour-next" style="padding: 6px 12px; border: none; border-radius: 6px; background: #6366f1; color: white; font-size: 13px; cursor: pointer;">${index === this.steps.length - 1 ? '完成' : '下一步'}</button>` : ''}
        </div>
      </div>
    `;
  }

  next() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
      this.showStep(this.currentStep);
    } else {
      this.complete();
    }
  }

  prev() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.showStep(this.currentStep);
    }
  }

  skip() {
    this.options.onSkip?.();
    this.cleanup();
  }

  complete() {
    TourEngine.markTourCompleted(this.options.steps[0]?.id || 'default');
    this.options.onComplete?.();
    this.cleanup();
  }

  private cleanup() {
    this.isActive = false;
    this.overlay?.remove();
    this.highlight?.remove();
    this.tooltip?.remove();
    this.overlay = null;
    this.highlight = null;
    this.tooltip = null;
  }

  getState(): TourState {
    return {
      isActive: this.isActive,
      currentStep: this.currentStep,
      targetElement: this.steps[this.currentStep]
        ? document.querySelector(this.steps[this.currentStep].target) as HTMLElement
        : null,
      tooltipPosition: { top: 0, left: 0 },
    };
  }
}

export type { TourStep, TourOptions, TourState };
export default TourEngine;
