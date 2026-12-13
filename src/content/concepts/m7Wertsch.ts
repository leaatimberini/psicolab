import type { Concept } from '@/types/academic';

export const M7_WERTSCH_CONCEPTS: Concept[] = [
  {
    id: 'm7-dominios-geneticos',
    moduleId: 'm7-wertsch',
    author: 'James V. Wertsch',
    title: 'Método Genético, Saltos Cualitativos y los Cuatro Dominios Genéticos',
    pdfReference: 'PDF págs. 6–7',
    sourceType: 'apunte',
    bibliographicNote:
      'Wertsch, J. V. (1988), Vygotsky y la formación social de la mente (Paidós; orig. Harvard Univ. Press, 1985).',
    level1Simple:
      'Para entender cómo funciona la mente humana, Vygotsky dice que no basta con sacarle una foto final: hay que ver cómo nació y se transformó (método genético). Además, el desarrollo no es solo sumar más de lo mismo, sino pegar saltos cualitativos donde cambian las reglas del juego. Wertsch explica que esto se estudia en cuatro escalas de tiempo: evolución de la especie (filogénesis), historia cultural (donde los signos se independizan del aquí y ahora: descontextualización), vida del individuo (ontogénesis: biología + cultura) y aprendizajes en minutos o sesiones (microgénesis).',
    level2Academic:
      'Wertsch destaca el Método Genético o Evolutivo de Vygotsky: los procesos psicológicos humanos solo pueden comprenderse cabalmente analizando su génesis y sus transformaciones a lo largo del desarrollo. Rechaza el reduccionismo cuantitativo del conductismo y sostiene que el desarrollo avanza por saltos cualitativos o «revolucionarios» regidos por nuevos principios explicativos. Distingue cuatro dominios genéticos: (1) Filogénesis: transición evolutiva del simio al Homo sapiens basada en la actividad laboral organizada y el uso de herramientas. (2) Historia Sociocultural: incorporación de instrumentos de mediación semiótica (lenguaje, escritura, cálculo), regida por el principio de descontextualización de los instrumentos de mediación (independización de los signos respecto del entorno perceptivo inmediato). (3) Ontogénesis: desarrollo del individuo donde se entrecruzan e interactúan simultáneamente la línea natural (maduración biológica, funciones elementales) y la línea cultural (apropiación de signos, funciones superiores). (4) Microgénesis: formación a corto plazo de un proceso psicológico determinado (observado en laboratorios o actos perceptivos puntuales).',
    level3Examples: [
      {
        context: 'Educación',
        text: 'Aprender el concepto matemático «5» sin necesitar cinco manzanas delante ilustra la descontextualización de los instrumentos de mediación (historia sociocultural).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Contexto universitario',
        text: 'Observar cómo un estudiante cambia su forma de resolver un problema a lo largo de una sesión de 20 minutos corresponde al dominio de la microgénesis.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Herramientas y signos (Colombo)',
        targetConceptId: 'm5-actividad-mediada',
        targetModuleId: 'm5-colombo',
        author: 'María Elena Colombo',
        relationType: 'influencia_documentada',
        explanation:
          'Ambos autores analizan la misma teoría vygotskiana: Wertsch organiza en 4 dominios genéticos el papel de herramientas y signos.',
      },
      {
        targetLabel: 'Cambios cualitativos en el organicismo (Pozo)',
        targetConceptId: 'm4-mecanicismo-organicismo',
        targetModuleId: 'm4-pozo-cognitivas',
        author: 'Juan Ignacio Pozo',
        relationType: 'relacion_pedagogica',
        explanation:
          'Los saltos cualitativos de Vygotsky/Wertsch fundamentan por qué Pozo lo ubica en la tradición organicista.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique el método genético y los saltos cualitativos en Wertsch, y caracterice los cuatro dominios genéticos señalando qué principio rige la historia sociocultural.',
      shortAnswer:
        'El método genético comprende los procesos estudiando su origen y transformaciones por saltos cualitativos (nuevos principios explicativos). Los 4 dominios son: filogénesis (herramientas/trabajo), historia sociocultural (signos y descontextualización), ontogénesis (línea natural + línea cultural) y microgénesis (corto plazo).',
      fullAnswer:
        'Según Wertsch, el método genético o evolutivo vygotskiano postula que los procesos psicológicos solo se comprenden estudiando su génesis y transformaciones. Frente al reduccionismo cuantitativo, el desarrollo procede por saltos cualitativos regidos por nuevos principios explicativos. Wertsch distingue cuatro dominios genéticos: la filogénesis (pasaje al Homo sapiens mediante trabajo organizado y herramientas), la historia sociocultural (mediación semiótica —lenguaje, escritura, cálculo— regida por el principio de descontextualización de los instrumentos de mediación, es decir, su independización del contexto perceptivo inmediato), la ontogénesis (desarrollo individual donde interactúan la línea natural y la línea cultural) y la microgénesis (formación a corto plazo de un proceso psicológico específico).',
      keyConcepts: [
        'Método genético / evolutivo',
        'Saltos cualitativos y nuevos principios explicativos',
        'Filogénesis',
        'Historia sociocultural y descontextualización',
        'Ontogénesis (línea natural y línea cultural)',
        'Microgénesis',
      ],
      rubricCriteria: [
        'Nombra y define correctamente los 4 dominios genéticos.',
        'Explica qué significa descontextualización de los instrumentos de mediación.',
        'Señala el entrecruzamiento simultáneo de línea natural y línea cultural en la ontogénesis.',
      ],
      commonMistakes: [
        'Confundir filogénesis (especie) con ontogénesis (individuo).',
        'Olvidar la microgénesis o el principio de descontextualización.',
      ],
      structureTips: [
        'Ordená los 4 dominios de la escala temporal más amplia a la más breve: Filogénesis → Historia sociocultural → Ontogénesis → Microgénesis.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un psicólogo analiza cómo un niño de 4 años combina su maduración cerebral con la apropiación del habla de su familia para empezar a planificar sus juegos.',
      prompt:
        '¿A cuál de los cuatro dominios genéticos corresponde este análisis y qué dos líneas se entrecruzan?',
      expectedReasoning:
        'Corresponde a la ontogénesis, donde interactúan simultáneamente la línea natural (maduración biológica) y la línea cultural (apropiación de signos).',
      distinguishFrom:
        'No confundir ontogénesis (historia del individuo) con historia sociocultural (desarrollo histórico de la cultura humana).',
      selfCheckPoints: [
        '¿Identifiqué ontogénesis + línea natural + línea cultural?',
      ],
    },
    tags: ['método genético', 'saltos cualitativos', 'filogénesis', 'ontogénesis', 'microgénesis', 'descontextualización'],
  },
  {
    id: 'm7-zdp-funciones',
    moduleId: 'm7-wertsch',
    author: 'James V. Wertsch',
    title: 'Funciones Psicológicas Elementales vs. Superiores (Rudimentarias y Avanzadas) y Zona de Desarrollo Próximo (ZDP)',
    pdfReference: 'PDF pág. 7',
    sourceType: 'apunte',
    level1Simple:
      'Tenemos funciones elementales (biológicas, inmediatas, compartidas con otros animales) y funciones superiores (de origen social, conscientes, voluntarias y mediadas por signos). Dentro de las superiores, las rudimentarias se aprenden en la vida diaria (como hablar) y las avanzadas en la escuela (como leer, escribir o usar conceptos científicos). Y la Zona de Desarrollo Próximo (ZDP) es el espacio entre lo que ya podés hacer solo (nivel real) y lo que lográs con ayuda de alguien más capaz (nivel potencial): ahí es donde enseñar sirve de verdad.',
    level2Academic:
      'Wertsch diferencia: (1) Funciones Psicológicas Elementales (FPE): de origen biológico, inmediatas, sujetas al control del entorno y compartidas con otras especies. (2) Funciones Psicológicas Superiores (FPS): de origen social, caracterizadas por control voluntario, realización consciente y mediación semiótica. Se subdividen en FPS Rudimentarias (adquiridas espontáneamente en la vida cotidiana por inmersión social, ej. habla oral) y FPS Avanzadas (adquiridas en contextos institucionales de escolarización formal, ej. lectoescritura y conceptos científicos). Por último, la Zona de Desarrollo Próximo (ZDP) es la distancia entre el nivel de desarrollo real (resolución independiente de problemas) y el nivel de desarrollo potencial (resolución bajo la guía de un adulto o en colaboración con pares más capaces). Representa las funciones en estado de maduración (los «brotes» o «flores» del desarrollo): la instrucción escolar eficaz se sitúa en la ZDP y se adelanta al desarrollo real, despertando y avivando procesos latentes.',
    level3Examples: [
      {
        context: 'Educación',
        text: 'Una estudiante no logra todavía armar sola un cuadro comparativo entre Morin y Pozo, pero con tres preguntas guía de una docente o compañera más avanzada lo construye con precisión: esa tarea está dentro de su ZDP.',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Desarrollo infantil',
        text: 'Aprender a hablar conversando en familia es una FPS rudimentaria; aprender a escribir un ensayo argumentativo en la escuela es una FPS avanzada.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Interiorización y Doble Formación (Colombo)',
        targetConceptId: 'm5-doble-formacion',
        targetModuleId: 'm5-colombo',
        author: 'María Elena Colombo',
        relationType: 'diferencia_teorica',
        explanation:
          'Lo que hoy el estudiante hace con ayuda en la ZDP (plano interpsicológico) podrá interiorizarlo y hacerlo de manera independiente mañana (plano intrapsicológico).',
      },
    ],
    level5ExamGuide: {
      question:
        'Distinga Funciones Psicológicas Elementales de Superiores (rudimentarias y avanzadas) y defina Zona de Desarrollo Próximo explicando su relación con la instrucción escolar.',
      shortAnswer:
        'FPE: biológicas, inmediatas, compartidas con otras especies. FPS: sociales, voluntarias, conscientes y mediadas semióticamente (rudimentarias: vida cotidiana, habla oral; avanzadas: escolarización, lectoescritura/conceptos científicos). ZDP: distancia entre nivel real (solo) y potencial (con guía); la buena instrucción se adelanta al desarrollo real.',
      fullAnswer:
        'Wertsch distingue las Funciones Psicológicas Elementales (de origen biológico, inmediatas, controladas por el entorno y compartidas con otras especies) de las Funciones Psicológicas Superiores (de origen social, con control voluntario, realización consciente y mediación semiótica). A su vez, las FPS se dividen en rudimentarias —adquiridas espontáneamente en la vida cotidiana, como el habla oral— y avanzadas —adquiridas en instituciones de escolarización formal, como la lectoescritura o los conceptos científicos—. La Zona de Desarrollo Próximo (ZDP) es la distancia entre el nivel de desarrollo real (resolución independiente) y el nivel de desarrollo potencial (resolución con guía de un adulto o pares más capaces). Representa las funciones en maduración («brotes» o «flores»): la instrucción eficaz se sitúa en la ZDP y se adelanta al desarrollo real, despertando procesos latentes.',
      keyConcepts: [
        'FPE (biológicas, inmediatas)',
        'FPS (sociales, voluntarias, conscientes, mediadas)',
        'FPS rudimentarias vs. avanzadas',
        'Zona de Desarrollo Próximo (ZDP)',
        'Nivel real vs. nivel potencial',
        'Instrucción que se adelanta al desarrollo',
      ],
      rubricCriteria: [
        'Aclara que tanto FPS rudimentarias como avanzadas son sociales (no confunde rudimentarias con elementales).',
        'Define ZDP como distancia entre dos niveles (no como un lugar físico).',
        'Explica que la instrucción eficaz se adelanta al desarrollo real.',
      ],
      commonMistakes: [
        'Clasificar el habla oral (FPS rudimentaria) como función elemental biológica.',
        'Creer que la instrucción debe esperar pasivamente a que el desarrollo real se complete primero.',
      ],
      structureTips: [
        'Hacé un mini esquema: FPE (biológicas) ≠ FPS [Rudimentarias (social cotidiano) / Avanzadas (social escolar)].',
      ],
    },
    level6Transfer: {
      scenario:
        'Una docente solo da ejercicios que sus alumnos ya resuelven sin esfuerzo por sí solos, diciendo: «No quiero frustrarlos, mejor esperar a que maduren solos».',
      prompt:
        '¿Por qué esa práctica desaprovecha la Zona de Desarrollo Próximo según Wertsch/Vygotsky?',
      expectedReasoning:
        'Porque trabaja únicamente sobre el nivel de desarrollo real (ya consolidado) y no en la ZDP (distancia hacia el nivel potencial). Según Vygotsky, la instrucción eficaz se adelanta al desarrollo real y despierta funciones en maduración mediante mediación social.',
      distinguishFrom:
        'No confundir ZDP (zona de desafío asistido) con tareas imposibles incluso con ayuda (fuera de la ZDP) ni con tareas ya autónomas (nivel real).',
      selfCheckPoints: [
        '¿Diferencié nivel real, nivel potencial y rol de la instrucción?',
      ],
    },
    tags: ['FPE', 'FPS', 'rudimentarias', 'avanzadas', 'ZDP', 'desarrollo real', 'desarrollo potencial'],
  },
];
