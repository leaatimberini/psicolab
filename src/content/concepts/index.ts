import type { Concept, ModuleId } from '@/types/academic';
import { M1_MORIN_CONCEPTS } from './m1Morin';
import { M2_CHAMORRO_CONCEPTS } from './m2Chamorro';
import { M3_POZO_APRENDICES_CONCEPTS } from './m3PozoAprendices';
import { M4_POZO_COGNITIVAS_CONCEPTS } from './m4PozoCognitivas';
import { M5_COLOMBO_CONCEPTS } from './m5Colombo';
import { M6_KLIMOVSKY_KUHN_CONCEPTS } from './m6KlimovskyKuhn';
import { M7_WERTSCH_CONCEPTS } from './m7Wertsch';
import { M8_RELACIONES_CONCEPTS } from './m8Relaciones';

export const ALL_CONCEPTS: Concept[] = [
  ...M1_MORIN_CONCEPTS,
  ...M2_CHAMORRO_CONCEPTS,
  ...M3_POZO_APRENDICES_CONCEPTS,
  ...M4_POZO_COGNITIVAS_CONCEPTS,
  ...M5_COLOMBO_CONCEPTS,
  ...M6_KLIMOVSKY_KUHN_CONCEPTS,
  ...M7_WERTSCH_CONCEPTS,
  ...M8_RELACIONES_CONCEPTS,
];

export function getConceptsByModule(moduleId: ModuleId): Concept[] {
  return ALL_CONCEPTS.filter((c) => c.moduleId === moduleId);
}

export function getConceptById(id: string): Concept | undefined {
  return ALL_CONCEPTS.find((c) => c.id === id);
}
