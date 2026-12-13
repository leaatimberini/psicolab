export type SourceClassification =
  | 'apunte'
  | 'bibliografia_verificada'
  | 'ejemplo_didactico'
  | 'caso_documentado'
  | 'caso_hipotetico'
  | 'comparacion_pedagogica';

export type ModuleId =
  | 'm1-morin'
  | 'm2-chamorro'
  | 'm3-pozo-aprendices'
  | 'm4-pozo-cognitivas'
  | 'm5-colombo'
  | 'm6-klimovsky-kuhn'
  | 'm7-wertsch'
  | 'm8-relaciones';

export type Difficulty = 'inicial' | 'intermedio' | 'avanzado';

export type SkillLevel =
  | 'reconocimiento'
  | 'comprension'
  | 'aplicacion'
  | 'integracion';

export type RelationType =
  | 'influencia_documentada'
  | 'diferencia_teorica'
  | 'relacion_pedagogica';

export interface ConceptExample {
  context:
    | 'Vida cotidiana'
    | 'Contexto universitario'
    | 'Relaciones sociales'
    | 'Educación'
    | 'Tecnología'
    | 'Situación psicológica'
    | 'Desarrollo infantil';
  text: string;
  sourceType: SourceClassification;
}

export interface ConceptConnection {
  targetLabel: string;
  targetConceptId?: string;
  targetModuleId?: ModuleId;
  author: string;
  relationType: RelationType;
  explanation: string;
}

export interface ExamGuide {
  question: string;
  shortAnswer: string;
  fullAnswer: string;
  keyConcepts: string[];
  rubricCriteria: string[];
  commonMistakes: string[];
  structureTips: string[];
}

export interface TransferChallenge {
  scenario: string;
  prompt: string;
  expectedReasoning: string;
  distinguishFrom: string;
  selfCheckPoints: string[];
}

export interface Concept {
  id: string;
  moduleId: ModuleId;
  author: string;
  title: string;
  pdfReference: string;
  sourceType: SourceClassification;
  bibliographicNote?: string;
  level1Simple: string;
  level2Academic: string;
  level3Examples: ConceptExample[];
  level4Connections: ConceptConnection[];
  level5ExamGuide: ExamGuide;
  level6Transfer: TransferChallenge;
  tags: string[];
}

export interface ModuleInfo {
  id: ModuleId;
  number: number;
  title: string;
  author: string;
  workTitle: string;
  pdfPages: string;
  accentColor: string;
  shortDescription: string;
  estimatedMinutes: number;
  keyQuestion: string;
  summary: string;
  commonTraps: string[];
  bibliographicReference: string;
}

export interface MCQQuestion {
  id: string;
  kind: 'mcq';
  moduleId: ModuleId;
  author: string;
  conceptId: string;
  difficulty: Difficulty;
  skillLevel: SkillLevel;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  distractorNotes: string;
  commonMistakes: string;
  reference: string;
  sourceType: SourceClassification;
  tags: string[];
  reviewStatus: 'validado_automatizado';
}

export interface TrueFalseQuestion {
  id: string;
  kind: 'tf';
  moduleId: ModuleId;
  author: string;
  conceptId: string;
  difficulty: Difficulty;
  skillLevel: SkillLevel;
  statement: string;
  isTrue: boolean;
  explanation: string;
  commonMistakes: string;
  reference: string;
  sourceType: SourceClassification;
  tags: string[];
  reviewStatus: 'validado_automatizado';
}

export interface OpenQuestion {
  id: string;
  kind: 'development' | 'oral' | 'author_relation';
  moduleId: ModuleId;
  author: string;
  conceptId: string;
  difficulty: Difficulty;
  skillLevel: SkillLevel;
  prompt: string;
  modelAnswer: string;
  essentialConcepts: string[];
  rubric: string[];
  commonMistakes: string;
  reference: string;
  sourceType: SourceClassification;
  tags: string[];
  reviewStatus: 'validado_automatizado';
}

export interface ErrorDetectionItem {
  id: string;
  kind: 'error_detection';
  moduleId: ModuleId;
  author: string;
  conceptId: string;
  difficulty: Difficulty;
  skillLevel: SkillLevel;
  faultyStatement: string;
  errorType: string;
  correctedStatement: string;
  explanation: string;
  reference: string;
  sourceType: SourceClassification;
  tags: string[];
  reviewStatus: 'validado_automatizado';
}

export interface Flashcard {
  id: string;
  moduleId: ModuleId;
  author: string;
  conceptId: string;
  front: string;
  back: string;
  briefExplanation: string;
  example: string;
  reference: string;
  difficulty: Difficulty;
}

export interface CaseStudy {
  id: string;
  moduleId: ModuleId;
  title: string;
  category: string;
  isRealCase: boolean;
  sourceType: SourceClassification;
  provenance?: string;
  limits?: string;
  scenario: string;
  guidingQuestions: {
    question: string;
    modelAnalysis: string;
    authorLens: string;
  }[];
  keyConcepts: string[];
  relatedAuthors: string[];
}

export interface StoryChoice {
  label: string;
  feedback: string;
  isOptimal: boolean;
}

export interface StoryScene {
  id: string;
  title: string;
  character: 'sofia' | 'mateo' | 'valentina' | 'profesora' | 'nino_madre' | 'cientificos';
  emotion: 'pensativa' | 'sorprendida' | 'confundido' | 'entusiasmada' | 'reflexiva' | 'calma';
  setting: string;
  narration: string;
  dialogue: { speaker: string; text: string }[];
  visualHint: string;
  choicePrompt?: string;
  choices?: StoryChoice[];
}

export interface StoryChapter {
  id: string;
  number: number;
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  author: string;
  fictionDisclaimer: string;
  relatedConcepts: string[];
  scenes: StoryScene[];
  theoreticalExplanation: string;
  examQuestion: {
    prompt: string;
    modelAnswer: string;
  };
}

export interface GlossaryEntry {
  term: string;
  author: string;
  moduleId: ModuleId;
  simpleDefinition: string;
  academicDefinition: string;
  pdfNote?: string;
  sourceType: SourceClassification;
}

export interface MindMapNode {
  id: string;
  label: string;
  author: string;
  moduleId: ModuleId;
  x: number;
  y: number;
  definition: string;
  example: string;
  distinction: string;
  examQuestion: string;
  conceptId?: string;
}

export interface MindMapEdge {
  id: string;
  from: string;
  to: string;
  relationType: RelationType;
  label: string;
}

export interface ExamTemplate {
  id: string;
  title: string;
  description: string;
  mode: 'rapido' | 'autor' | 'integrador' | 'desarrollo' | 'oral' | 'completo';
  moduleIds: ModuleId[];
  mcqCount: number;
  tfCount: number;
  openCount: number;
  suggestedMinutes: number;
  passThreshold: number;
}
