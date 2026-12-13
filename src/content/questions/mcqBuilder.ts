import type { MCQQuestion, ModuleId, Difficulty, SkillLevel } from '@/types/academic';

export type MCQSeed = [
  string, // id
  ModuleId,
  string, // author
  string, // conceptId
  Difficulty,
  SkillLevel,
  string, // prompt
  string, // correct answer
  string, // distractor 1
  string, // distractor 2
  string, // distractor 3
  string, // explanation
  string, // commonMistakes
  string  // reference
];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function buildMCQs(seeds: MCQSeed[]): MCQQuestion[] {
  return seeds.map((seed, index) => {
    const [
      id,
      moduleId,
      author,
      conceptId,
      difficulty,
      skillLevel,
      prompt,
      correct,
      d1,
      d2,
      d3,
      explanation,
      commonMistakes,
      reference,
    ] = seed;

    // Distribute correctIndex evenly across 0, 1, 2, 3 without sequential predictability
    const targetPos = ((hashString(id) + index * 3) % 4) as 0 | 1 | 2 | 3;
    const distractors = [d1, d2, d3];
    // Permute distractors deterministically too
    const rot = hashString(prompt) % 3;
    const rotatedDistractors = [
      distractors[rot % 3],
      distractors[(rot + 1) % 3],
      distractors[(rot + 2) % 3],
    ];

    const opts: string[] = [];
    let dIdx = 0;
    for (let pos = 0; pos < 4; pos++) {
      if (pos === targetPos) {
        opts.push(correct);
      } else {
        opts.push(rotatedDistractors[dIdx++]);
      }
    }

    return {
      id,
      kind: 'mcq',
      moduleId,
      author,
      conceptId,
      difficulty,
      skillLevel,
      prompt,
      options: opts as [string, string, string, string],
      correctIndex: targetPos,
      explanation,
      distractorNotes:
        'Las opciones restantes invierten términos, atribuyen ideas a otro autor o reducen el concepto del apunte.',
      commonMistakes,
      reference,
      sourceType: 'apunte',
      tags: [moduleId, skillLevel, difficulty],
      reviewStatus: 'validado_automatizado',
    };
  });
}
