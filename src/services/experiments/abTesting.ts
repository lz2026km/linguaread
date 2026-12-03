import { trackEvent } from '../analytics/eventBus';

interface ExperimentVariant {
  id: string;
  name: string;
  weight: number;
  config?: Record<string, unknown>;
}

interface Experiment {
  id: string;
  name: string;
  variants: ExperimentVariant[];
  enabled: boolean;
  startAt?: string;
  endAt?: string;
}

interface UserAssignment {
  experimentId: string;
  variantId: string;
  assignedAt: string;
  userId: string;
}

const STORAGE_KEY = 'linguaread_experiments';
const ASSIGNMENT_KEY = 'linguaread_experiment_assignments';

const activeExperiments: Record<string, Experiment> = {};
let userAssignments: Record<string, UserAssignment> = {};

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  return Math.abs(hash);
}

function getBucket(userId: string, experimentId: string): number {
  const hash = hashString(`${userId}:${experimentId}`);
  return hash % 100;
}

function loadExperiments(): Record<string, Experiment> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed as Record<string, Experiment>
      : {};
  } catch {
    return {};
  }
}

function saveExperiments(experiments: Record<string, Experiment>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(experiments));
  } catch (error) {
   console.warn('[abTesting.ts] Ignored error:', error);
 }
}

function loadAssignments(): Record<string, UserAssignment> {
  try {
    const raw = localStorage.getItem(ASSIGNMENT_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAssignments(assignments: Record<string, UserAssignment>): void {
  try {
    localStorage.setItem(ASSIGNMENT_KEY, JSON.stringify(assignments));
  } catch (error) {
   console.warn('[abTesting.ts] Ignored error:', error);
 }
}

function selectVariant(experiment: Experiment, userId: string): ExperimentVariant {
  const bucket = getBucket(userId, experiment.id);
  let cumulative = 0;

  for (const variant of experiment.variants) {
    cumulative += variant.weight;
    if (bucket < cumulative) {
      return variant;
    }
  }

  return experiment.variants[experiment.variants.length - 1];
}

export function initExperiments(experiments: Experiment[], userId: string): void {
  const stored = loadExperiments();
  // Keep experiments from previous sessions before applying the current list,
  // so a reload does not silently drop persisted definitions.
  Object.assign(activeExperiments, stored);
  userAssignments = loadAssignments();

  for (const exp of experiments) {
    activeExperiments[exp.id] = exp;

    if (!userAssignments[exp.id]) {
      const variant = selectVariant(exp, userId);
      userAssignments[exp.id] = {
        experimentId: exp.id,
        variantId: variant.id,
        assignedAt: new Date().toISOString(),
        userId,
      };
    }
  }

  saveExperiments(activeExperiments);
  saveAssignments(userAssignments);
}

export function getVariant<T = string>(
  experimentId: string,
  defaultValue?: T
): T | undefined {
  const assignment = userAssignments[experimentId];
  const experiment = activeExperiments[experimentId];

  if (!assignment || !experiment) return defaultValue as T | undefined;

  if (!experiment.enabled) return defaultValue as T | undefined;

  if (experiment.startAt && new Date(experiment.startAt) > new Date()) {
    return defaultValue as T | undefined;
  }

  if (experiment.endAt && new Date(experiment.endAt) < new Date()) {
    return defaultValue as T | undefined;
  }

  const variant = experiment.variants.find((v) => v.id === assignment.variantId);
  if (!variant) return defaultValue as T | undefined;

  return (variant.config?.value ?? variant.id) as T;
}

export function getVariantConfig(
  experimentId: string
): Record<string, unknown> | undefined {
  const assignment = userAssignments[experimentId];
  const experiment = activeExperiments[experimentId];

  if (!assignment || !experiment) return undefined;

  const variant = experiment.variants.find((v) => v.id === assignment.variantId);
  return variant?.config;
}

export function isInExperiment(experimentId: string): boolean {
  const assignment = userAssignments[experimentId];
  const experiment = activeExperiments[experimentId];
  return !!assignment && !!experiment?.enabled;
}

export function trackExperimentExposure(experimentId: string): void {
  const assignment = userAssignments[experimentId];
  if (!assignment) return;
  try {
    trackEvent('experiment_exposure', {
      experimentId,
      variantId: assignment.variantId,
      userId: assignment.userId,
    });
  } catch (error) {
   console.warn('[abTesting.ts] Ignored error:', error);
 }
}

export function trackExperimentConversion(
  experimentId: string,
  value?: number
): void {
  const assignment = userAssignments[experimentId];
  if (!assignment) return;
  try {
    trackEvent('experiment_conversion', {
      experimentId,
      variantId: assignment.variantId,
      userId: assignment.userId,
      value: value ?? null,
    });
  } catch (error) {
   console.warn('[abTesting.ts] Ignored error:', error);
 }
}

export function getAllAssignments(): UserAssignment[] {
  return Object.values(userAssignments);
}

export function resetExperiment(experimentId: string): void {
  delete userAssignments[experimentId];
  saveAssignments(userAssignments);
}

export default {
  initExperiments,
  getVariant,
  getVariantConfig,
  isInExperiment,
  trackExperimentExposure,
  trackExperimentConversion,
  getAllAssignments,
  resetExperiment,
};
