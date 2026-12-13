import type { Concept } from '@/types/academic';

export const M6_KLIMOVSKY_KUHN_CONCEPTS: Concept[] = [
  {
    id: 'm6-paradigma-ciencia-normal',
    moduleId: 'm6-klimovsky-kuhn',
    author: 'Gregorio Klimovsky / Thomas Kuhn',
    title: 'Paradigma, Ciencia Normal e Invisibilidad del Paradigma',
    pdfReference: 'PDF pág. 6',
    sourceType: 'apunte',
    bibliographicNote:
      'Klimovsky, G. (1994), Las desventuras del conocimiento científico (A-Z Editora, Caps. 21–22), analizando a Kuhn, T. S. (1962), La estructura de las revoluciones científicas.',
    level1Simple:
      'Un paradigma es el «manual de reglas y modo de ver el mundo» que comparte una comunidad científica. Mientras todo funciona bien, los científicos hacen ciencia normal: resuelven rompecabezas dentro de esas reglas sin cuestionarlas. En esa etapa el paradigma es como un par de anteojos que llevás puestos todo el día: ves el mundo a través de ellos, pero te olvidás de que los tenés puestos (invisibilidad del paradigma).',
    level2Academic:
      'A partir de la exposición de Gregorio Klimovsky sobre Thomas Kuhn: (1) Paradigma: logro científico consensuado adoptado por una comunidad científica que provee una matriz disciplinar y un modelo de problemas y soluciones legítimas (guía sistemática de trabajo). (2) Ciencia Normal: etapa en la cual la comunidad científica investiga bajo la guía de un paradigma compartido, dedicada a la resolución de «enigmas» o «rompecabezas» sin cuestionar sus supuestos básicos. (3) Invisibilidad del Paradigma: durante la ciencia normal, el paradigma actúa como un «par de anteojos» —los científicos ven el mundo a través de él, pero no examinan el marco mismo.',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Cuando una comunidad de psicólogos conductistas diseña experimentos para medir tasas de respuesta sin poner en duda que la conducta observable es el único objeto válido, está haciendo ciencia normal dentro de su paradigma.',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Vida cotidiana',
        text: 'Quien usa lentes con filtro amarillo todo el día termina asumiendo que el mundo «es» cálido sin notar el lente: así opera la invisibilidad del paradigma.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Meta-punto de vista (Morin)',
        targetConceptId: 'm1-conocimiento-metapunto',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'relacion_pedagogica',
        explanation:
          'El meta-punto de vista propone justamente volver visibles los «anteojos» ocultos desde los cuales observamos.',
      },
    ],
    level5ExamGuide: {
      question:
        'Defina paradigma, ciencia normal e invisibilidad del paradigma según la exposición de Klimovsky sobre Thomas Kuhn.',
      shortAnswer:
        'Paradigma: logro consensuado/matriz disciplinar que guía problemas y soluciones. Ciencia normal: investigación cotidiana resolviendo enigmas sin cuestionar supuestos básicos. Invisibilidad: el paradigma actúa como anteojos a través de los cuales se observa sin examinarlos.',
      fullAnswer:
        'En la exposición de Klimovsky sobre Kuhn, un paradigma es un logro científico consensuado adoptado por una comunidad científica que aporta una matriz disciplinar y un modelo legítimo de problemas y soluciones. Bajo ese marco se desarrolla la ciencia normal, dedicada a resolver «enigmas» o «rompecabezas» aplicando las reglas del paradigma sin poner en tela de juicio sus supuestos fundamentales. Precisamente durante la ciencia normal opera la invisibilidad del paradigma: funciona como un «par de anteojos» a través de los cuales los investigadores observan la realidad, pero sin someter a examen el propio marco.',
      keyConcepts: [
        'Paradigma / matriz disciplinar',
        'Comunidad científica',
        'Ciencia normal',
        'Resolución de enigmas / rompecabezas',
        'Invisibilidad del paradigma («par de anteojos»)',
      ],
      rubricCriteria: [
        'Incluye el rol de la comunidad científica en la definición de paradigma.',
        'Distingue ciencia normal (resolución de enigmas) de cuestionamiento de fundamentos.',
        'Explica correctamente la metáfora de los anteojos.',
      ],
      commonMistakes: [
        'Definir paradigma simplemente como «una opinión individual» (es un consenso de una comunidad científica).',
      ],
      structureTips: [
        'Aclarar siempre que se trata de conceptos de Thomas Kuhn analizados por Gregorio Klimovsky.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un laboratorio investiga durante veinte años afinando las mediciones de una teoría astronómica aceptada, asumiendo sin debate sus leyes básicas.',
      prompt:
        '¿En qué fase kuhniana se encuentra ese laboratorio y por qué?',
      expectedReasoning:
        'En ciencia normal: la comunidad resuelve enigmas técnicos bajo un paradigma compartido e invisible sin cuestionar sus supuestos.',
      distinguishFrom:
        'No confundir ciencia normal con ausencia de progreso técnico: dentro de ella se resuelven muchos enigmas.',
      selfCheckPoints: [
        '¿Mencioné resolución de enigmas sin cuestionar supuestos básicos?',
      ],
    },
    tags: ['paradigma', 'matriz disciplinar', 'ciencia normal', 'enigmas', 'invisibilidad'],
  },
  {
    id: 'm6-dinamica-cambio-kuhn',
    moduleId: 'm6-klimovsky-kuhn',
    author: 'Gregorio Klimovsky / Thomas Kuhn',
    title: 'Dinámica del Cambio Científico (Anomalía, Crisis, Revolución) y Kuhn «Débil» vs. Kuhn «Fuerte»',
    pdfReference: 'PDF pág. 6',
    sourceType: 'apunte',
    bibliographicNote:
      'La distinción terminológica «Kuhn débil» vs. «Kuhn fuerte» corresponde a la interpretación pedagógica y crítica que realiza Gregorio Klimovsky en Las desventuras del conocimiento científico.',
    level1Simple:
      'A veces aparece un problema que el paradigma no logra resolver: una anomalía. Ojo: una sola anomalía no voltea una ciencia; pero si se acumulan anomalías graves, la confianza se quiebra y estalla una crisis. Si la comunidad abandona el viejo paradigma y adopta otro nuevo, ocurre una revolución científica (como una «conversión»). Klimovsky aclara que hay dos lecturas de Kuhn: el «Kuhn débil» (describe las etapas históricas) y el «Kuhn fuerte» (sostiene que los paradigmas son totalmente incomparables y duda de la racionalidad objetiva del cambio).',
    level2Academic:
      'La dinámica del cambio científico atraviesa tres instancias (aunque no toda anomalía desemboca necesariamente en crisis ni revolución): (1) Anomalía: hecho o problema persistente que se resiste a ser resuelto o articulado por las reglas del paradigma vigente. (2) Crisis: acumulación de anomalías graves que destruyen la confianza en el paradigma, reabriendo debates metodológicos y filosóficos y habilitando alternativas. (3) Revolución Científica: abandono de un paradigma en crisis y adopción de uno nuevo por la comunidad científica mediante un proceso de «conversión» o cambio extraordinario de marco. Al analizar esta propuesta, Klimovsky distingue dos versiones: (a) Kuhn «Débil»: lectura metodológico-histórica ampliamente aceptada que describe la sucesión de ciencia normal, anomalías, crisis y revoluciones en el avance disciplinar; (b) Kuhn «Fuerte»: formulación sociológico-epistemológica radical que defiende la inconmensurabilidad absoluta entre paradigmas y cuestiona la existencia de criterios racionales u objetivos en el cambio científico.',
    level3Examples: [
      {
        context: 'Situación psicológica',
        text: 'Fenómenos como el lenguaje creativo (Chomsky) o los límites de memoria (Miller) actuaron como anomalías frente al conductismo clásico, abriendo debates que impulsaron el giro cognitivo de 1956.',
        sourceType: 'caso_documentado',
      },
      {
        context: 'Educación',
        text: 'Decir «dos escuelas psicológicas tienen conceptos tan distintos que es literalmente imposible compararlas con ningún criterio racional» refleja la lectura del Kuhn fuerte (inconmensurabilidad absoluta).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Eje Epistemológico: Morin, Pozo y la Revolución de 1956',
        targetConceptId: 'm8-eje-epistemologico',
        targetModuleId: 'm8-relaciones',
        author: 'Klimovsky / Kuhn / Morin / Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Morin interpreta el pasaje de la simplicidad a la complejidad como revolución paradigmática, y Pozo evalúa críticamente si 1956 cambió realmente la metateoría asociacionista.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique la dinámica anomalía → crisis → revolución científica y diferencie la lectura de «Kuhn débil» de la de «Kuhn fuerte» según Klimovsky.',
      shortAnswer:
        'Anomalía: problema persistente sin resolver por el paradigma. Crisis: acumulación de anomalías graves que erosiona la confianza. Revolución: cambio extraordinario («conversión») a un nuevo paradigma. Klimovsky distingue Kuhn débil (sucesión histórico-metodológica) de Kuhn fuerte (inconmensurabilidad absoluta y cuestionamiento de criterios racionales).',
      fullAnswer:
        'En el esquema kuhniano expuesto por Klimovsky, una anomalía es un hecho o problema persistente que resiste las reglas del paradigma vigente. Aunque no toda anomalía provoca crisis, la acumulación de anomalías graves desencadena una crisis científica que quiebra la confianza en el marco actual y reabre debates metodológicos y filosóficos. Cuando la comunidad abandona el paradigma en crisis y adopta uno nuevo mediante una «conversión» o cambio de marco, se produce una revolución científica. Klimovsky propone distinguir entre un «Kuhn débil» —lectura histórico-metodológica aceptada sobre estas fases— y un «Kuhn fuerte» —postura radical que sostiene la inconmensurabilidad absoluta entre paradigmas y cuestiona la existencia de criterios racionales u objetivos para elegir entre ellos.',
      keyConcepts: [
        'Anomalía persistente',
        'Crisis científica',
        'Revolución científica / conversión',
        'Kuhn débil (histórico-metodológico)',
        'Kuhn fuerte (inconmensurabilidad absoluta)',
      ],
      rubricCriteria: [
        'Aclara que no toda anomalía genera automáticamente una crisis.',
        'Atribuye correctamente a Klimovsky la distinción entre Kuhn débil y Kuhn fuerte.',
        'Define inconmensurabilidad en el marco del Kuhn fuerte.',
      ],
      commonMistakes: [
        'Creer que «Kuhn débil» significa «una teoría floja» o que «Kuhn fuerte» significa «la mejor versión».',
        'Afirmar que una sola anomalía basta para derrumbar un paradigma.',
      ],
      structureTips: [
        'Señalá expresamente: «Klimovsky diferencia dos lecturas de Kuhn...» para demostrar precisión bibliográfica.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un experimento arroja un resultado inesperado que contradice una teoría consolidada. Los investigadores revisan primero sus instrumentos y archivan el caso como pendiente.',
      prompt:
        '¿Estamos ya ante una revolución científica según Kuhn/Klimovsky? Justificá.',
      expectedReasoning:
        'No: se trata de una anomalía aislada. Para entrar en crisis se requiere acumulación de anomalías graves que destruyan la confianza comunitaria, y solo si surge un marco alternativo adoptado por conversión habrá revolución científica.',
      distinguishFrom:
        'No confundir anomalía (problema resistente) con crisis (quiebre de confianza generalizado) ni con revolución (adopción de nuevo paradigma).',
      selfCheckPoints: [
        '¿Expliqué por qué una anomalía aislada no equivale a revolución?',
      ],
    },
    tags: ['anomalía', 'crisis', 'revolución científica', 'inconmensurabilidad', 'Kuhn débil', 'Kuhn fuerte'],
  },
];
