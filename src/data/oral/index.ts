// Content workstream C aggregator. Page owners: import { allOralScenarios } from '../data/oral'.
import { oralScenarios20, type OralScenario } from './scenarios-20';
import { oralScenariosV2Extended } from './scenarios-v2-30';
import { megaOralScenarios } from './mega-scenarios';
import { megaOralScenarios2 } from './mega-scenarios-2';
import { megaOralScenarios3 } from './mega-scenarios-3';
import { megaOralScenarios4 } from './mega-scenarios-4';
import { megaOralScenarios5 } from './mega-scenarios-5';
import { enhanceOralScenarios } from './oralQualityFix';

export { oralScenarios20 } from './scenarios-20';
export { oralScenariosV230, oralScenariosV2Extended, getAllOralScenariosV2 } from './scenarios-v2-30';
export { megaOralScenarios } from './mega-scenarios';
export { megaOralScenarios3 } from './mega-scenarios-3';
export { megaOralScenarios4 } from './mega-scenarios-4';
export { megaOralScenarios5 } from './mega-scenarios-5';
export type { MegaOralScenario, MegaDialogueTurn, MegaRubricCriterion } from './mega-scenarios';

export const allOralScenarios: OralScenario[] = enhanceOralScenarios([
  ...oralScenarios20, ...oralScenariosV2Extended, ...megaOralScenarios, ...megaOralScenarios2, ...megaOralScenarios3, ...megaOralScenarios4, ...megaOralScenarios5,
]);
export const getAllOralScenarios = (): OralScenario[] => allOralScenarios;
export const getOralScenarioById = (id: string): OralScenario | undefined => allOralScenarios.find((s) => s.id === id);
export const ORAL_AGGREGATE_VERSION = '1.0.0';
