import type { ModuleId } from '@/types/academic';
import { MCQ_PART_1 } from './mcqPart1';
import { MCQ_PART_2 } from './mcqPart2';
import { TRUE_FALSE_QUESTIONS } from './trueFalseData';
import {
  DEVELOPMENT_QUESTIONS,
  AUTHOR_RELATION_QUESTIONS,
  ORAL_QUESTIONS,
  ALL_OPEN_QUESTIONS,
} from './openQuestionsData';
import { ERROR_DETECTION_ITEMS } from './errorDetectionData';
import { EXAM_TEMPLATES } from './examTemplates';

export const ALL_MCQ_QUESTIONS = [...MCQ_PART_1, ...MCQ_PART_2];
export {
  TRUE_FALSE_QUESTIONS,
  DEVELOPMENT_QUESTIONS,
  AUTHOR_RELATION_QUESTIONS,
  ORAL_QUESTIONS,
  ALL_OPEN_QUESTIONS,
  ERROR_DETECTION_ITEMS,
  EXAM_TEMPLATES,
};

export function getMCQsByModule(moduleId: ModuleId) {
  return ALL_MCQ_QUESTIONS.filter((q) => q.moduleId === moduleId);
}

export function getTFByModule(moduleId: ModuleId) {
  return TRUE_FALSE_QUESTIONS.filter((q) => q.moduleId === moduleId);
}
