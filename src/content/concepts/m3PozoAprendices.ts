import type { Concept } from '@/types/academic';

export const M3_POZO_APRENDICES_CONCEPTS: Concept[] = [
  {
    id: 'm3-agenda-griega',
    moduleId: 'm3-pozo-aprendices',
    author: 'Juan Ignacio Pozo',
    title: 'La «Agenda Griega»: Racionalismo, Empirismo y Constructivismo',
    pdfReference: 'PDF pág. 3',
    sourceType: 'apunte',
    bibliographicNote: 'Pozo, J. I. (1996/2008), Aprendices y maestros, Cap. 2 (Alianza Editorial).',
    level1Simple:
      'Desde la Grecia antigua existen tres grandes respuestas a «¿de dónde viene lo que sabemos?»: el racionalismo (ya viene innato dentro nuestro, como Platón), el empirismo (nacemos en blanco y lo copiamos de los sentidos, como Aristóteles) y el constructivismo (ni todo innato ni copia pasiva: construimos mapas mentales mezclando lo nuevo con lo que ya sabíamos, como Kant y Piaget).',
    level2Academic:
      'Pozo describe la «Agenda Griega» como las tres tradiciones epistemológicas que siguen estructurando las teorías del aprendizaje: (1) Racionalismo (Platón): expresado en el mito de la caverna, sostiene que el conocimiento proviene de Ideas Puras innatas; el aprendizaje tiene una función muy limitada pues no genera nada nuevo, solo permite reflexionar y tomar conciencia de lo ya sabido. Jerry Fodor lleva esta postura al extremo al postular la «irrelevancia del aprendizaje». (2) Empirismo (Aristóteles): concibe la mente al nacer como una tabula rasa o tablilla de cera; el conocimiento surge de la experiencia sensorial organizada mediante las leyes de la asociación: contigüidad, similitud y contraste. (3) Constructivismo (Kant/Piaget): el conocimiento es siempre la interacción entre la nueva información y los conocimientos previos. Mediante la metáfora del mapa de Borges, Pozo sostiene que nuestras representaciones son modelos para interpretar el territorio de la realidad, pero nunca una copia exacta de él.',
    level3Examples: [
      {
        context: 'Vida cotidiana',
        text: 'Un mapa del subte de Buenos Aires sirve para viajar justamente porque simplifica y selecciona relaciones, no porque mida lo mismo que la ciudad real (metáfora del mapa de Borges).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Educación',
        text: 'Cuando un estudiante asocia una canción con el momento en que la escuchó (contigüidad), reconoce un concepto parecido a otro (similitud) o lo distingue de su opuesto (contraste), operan las leyes aristotélicas de asociación.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Innatismo semántico de Fodor (Cap. 3)',
        targetConceptId: 'm4-asociacionismo-computacional',
        targetModuleId: 'm4-pozo-cognitivas',
        author: 'Juan Ignacio Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'El racionalismo extremo de Fodor («irrelevancia del aprendizaje») reaparece en el Cap. 3 como consecuencia de la paradoja del significado.',
      },
      {
        targetLabel: 'Conocimiento como traducción y reconstrucción',
        targetConceptId: 'm1-conocimiento-metapunto',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'relacion_pedagogica',
        explanation:
          'La metáfora del mapa de Borges (modelos interpretativos, nunca copias exactas) converge con la tesis de Morin de que el conocimiento no es un reflejo fotográfico.',
      },
    ],
    level5ExamGuide: {
      question:
        'Compare las tres tradiciones epistemológicas de la «Agenda Griega» según Pozo (racionalismo, empirismo y constructivismo) indicando autores de referencia y el rol del aprendizaje en cada una.',
      shortAnswer:
        'Racionalismo (Platón/Fodor): conocimiento innato, aprendizaje limitado a tomar conciencia. Empirismo (Aristóteles): tabula rasa y experiencia sensorial ordenada por contigüidad, similitud y contraste. Constructivismo (Kant/Piaget): interacción entre nueva información y conocimientos previos (mapa de Borges).',
      fullAnswer:
        'En el Capítulo 2 de Aprendices y maestros, Pozo analiza tres tradiciones epistemológicas. El racionalismo (Platón, mito de la caverna) atribuye el conocimiento a Ideas Puras innatas, reduciendo el aprendizaje a tomar conciencia de lo ya sabido; Fodor radicaliza esta postura al hablar de la «irrelevancia del aprendizaje». El empirismo (Aristóteles) concibe la mente como una tabula rasa moldeada por la experiencia sensorial a través de las leyes de asociación (contigüidad, similitud y contraste). El constructivismo (Kant y Piaget) sostiene que conocer implica siempre la interacción entre la nueva información y los conocimientos previos; recurriendo a la metáfora del mapa de Borges, Pozo muestra que nuestras representaciones son modelos interpretativos y nunca una copia exacta del territorio.',
      keyConcepts: [
        'Racionalismo (Platón, mito de la caverna, Fodor)',
        'Empirismo (Aristóteles, tabula rasa, contigüidad, similitud, contraste)',
        'Constructivismo (Kant, Piaget, mapa de Borges)',
      ],
      rubricCriteria: [
        'Identifica las tres tradiciones y sus filósofos/autores asociados.',
        'Menciona las tres leyes de asociación del empirismo.',
        'Explica correctamente la metáfora del mapa de Borges.',
      ],
      commonMistakes: [
        'Atribuir la tabula rasa a Platón en lugar de Aristóteles.',
        'Interpretar el mapa de Borges como una copia exacta del territorio (es lo contrario: un mapa 1:1 sería inútil).',
      ],
      structureTips: [
        'Podés estructurar la respuesta en tres párrafos simétricos: origen del conocimiento, metáfora clave y papel del aprendizaje.',
      ],
    },
    level6Transfer: {
      scenario:
        'Una docente explica: «Mis alumnos llegan sin saber nada, mi tarea es grabarles los contenidos exactos en la cabeza a fuerza de repetición».',
      prompt:
        '¿Con cuál tradición de la Agenda Griega coincide esa frase y cómo la cuestionaría el constructivismo?',
      expectedReasoning:
        'Coincide con el empirismo (tabula rasa y copia). El constructivismo señala que los estudiantes siempre tienen conocimientos previos con los que interactúa la nueva información, construyendo modelos (mapas) y no copias exactas.',
      distinguishFrom:
        'No confundir racionalismo (todo está ya adentro de modo innato) con constructivismo (construcción interactiva a partir de esquemas previos y nueva experiencia).',
      selfCheckPoints: [
        '¿Identifiqué el supuesto de tabula rasa?',
        '¿Expliqué la interacción con conocimientos previos?',
      ],
    },
    tags: ['agenda griega', 'racionalismo', 'empirismo', 'constructivismo', 'Borges', 'tabula rasa'],
  },
  {
    id: 'm3-asociacionismo-conductismo',
    moduleId: 'm3-pozo-aprendices',
    author: 'Juan Ignacio Pozo',
    title: 'Núcleo del Asociacionismo / Conductismo y Construcción Estática vs. Dinámica',
    pdfReference: 'PDF pág. 3',
    sourceType: 'apunte',
    level1Simple:
      'El asociacionismo/conductismo cree que la mente copia el ambiente tal cual es (teoría de la copia y principio de correspondencia) y que aprendemos igual cualquier cosa, seamos humanos o palomas (equipotencialidad). Además, Pozo diferencia dos formas de «construir»: la estática (sumás un dato a tu cajita mental sin cambiarla: asimilación) y la dinámica (el dato nuevo te obliga a reorganizar toda tu forma de pensar: acomodación/reestructuración).',
    level2Academic:
      'El núcleo del asociacionismo y del conductismo se apoya en tres pilares: (1) Teoría de la copia: el aprendizaje es un reflejo o copia fiel de la estructura real del ambiente. (2) Principio de Correspondencia: la mente reproduce e isomórficamente refleja la estructura del mundo. (3) Principio de Equipotencialidad: las leyes del aprendizaje asociativo son universales e idénticas en todas las tareas, personas y especies. Frente a ello, Pozo distingue dos modos de construcción: la Construcción Estática (Asimilación), donde la nueva información se incorpora a las estructuras previas sin modificarlas (compatible con el asociacionismo y el racionalismo), y la Construcción Dinámica (Acomodación / Reestructuración), proceso por el cual las estructuras de conocimiento previas se reorganizan y cambian cualitativamente para integrar la nueva información.',
    level3Examples: [
      {
        context: 'Desarrollo infantil',
        text: 'Un niño que llama «perro» a todo animal de cuatro patas y al ver un gato también lo llama «perro» realiza asimilación (construcción estática); cuando reorganiza su categoría para distinguir perros y gatos según sus rasgos, produce acomodación/reestructuración (construcción dinámica).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Contexto universitario',
        text: 'Agregar una nueva fecha a una línea de tiempo sin cambiar tu concepción de la historia es construcción estática; entender que la «Revolución Cognitiva» conservó el asociacionismo y cambiar tu mapa mental de la psicología cognitiva es construcción dinámica.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Integración jerárquica («Asociar y Construir»)',
        targetConceptId: 'm3-integracion-jerarquica',
        targetModuleId: 'm3-pozo-aprendices',
        author: 'Juan Ignacio Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Aunque critica la teoría de la copia como explicación total, Pozo conserva los procesos asociativos dentro de un sistema jerárquico más amplio.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique los tres principios del núcleo asociacionista/conductista y diferencie construcción estática de construcción dinámica según Pozo.',
      shortAnswer:
        'El asociacionismo se basa en la teoría de la copia, el principio de correspondencia (reflejo isomórfico del mundo) y el principio de equipotencialidad (leyes universales para toda tarea y especie). La construcción estática (asimilación) incorpora datos sin cambiar esquemas; la dinámica (acomodación/reestructuración) reorganiza cualitativamente las estructuras previas.',
      fullAnswer:
        'Pozo caracteriza el núcleo del asociacionismo y el conductismo mediante tres postulados: la teoría de la copia (el aprendizaje refleja fielmente el ambiente), el principio de correspondencia (la mente reproduce isomórficamente la estructura del mundo) y el principio de equipotencialidad (las leyes asociativas operan de modo idéntico en todas las tareas, sujetos y especies). Por otra parte, distingue la construcción estática (asimilación), en la que la información nueva se integra en esquemas previos sin alterarlos —resultando compatible con asociacionismo y racionalismo—, de la construcción dinámica (acomodación o reestructuración), en la que los esquemas previos se transforman y reorganizan cualitativamente.',
      keyConcepts: [
        'Teoría de la copia',
        'Principio de correspondencia',
        'Principio de equipotencialidad',
        'Construcción estática (asimilación)',
        'Construcción dinámica (acomodación / reestructuración)',
      ],
      rubricCriteria: [
        'Define con precisión los tres postulados asociacionistas.',
        'Aclara que la construcción estática no modifica las estructuras previas, mientras la dinámica produce cambio cualitativo.',
      ],
      commonMistakes: [
        'Confundir correspondencia (isomorfismo mente–ambiente) con equipotencialidad (universalidad de leyes entre tareas y especies).',
      ],
      structureTips: [
        'Usá el término «cambio cualitativo» al definir la construcción dinámica: es clave en el vocabulario de Pozo.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un investigador sostiene que las mismas leyes de refuerzo explican exactamente igual cómo una rata presiona una palanca y cómo un estudiante universitario comprende a Kant.',
      prompt:
        '¿Qué principio del núcleo asociacionista está asumiendo implícitamente?',
      expectedReasoning:
        'El principio de equipotencialidad: supone que las leyes asociativas son universales e idénticas en todas las tareas, personas y especies.',
      distinguishFrom:
        'No confundir equipotencialidad con principio de correspondencia.',
      selfCheckPoints: [
        '¿Nombré correctamente el principio de equipotencialidad?',
      ],
    },
    tags: ['teoría de la copia', 'correspondencia', 'equipotencialidad', 'asimilación', 'reestructuración'],
  },
  {
    id: 'm3-integracion-jerarquica',
    moduleId: 'm3-pozo-aprendices',
    author: 'Juan Ignacio Pozo',
    title: 'Integración jerárquica («Asociar y Construir»): procesos asociativos vs. constructivos',
    pdfReference: 'PDF págs. 3–4',
    sourceType: 'apunte',
    level1Simple:
      'Pozo dice que no hace falta elegir entre «todo es repetición» o «todo es construcción profunda». Nuestro cerebro funciona como un sistema en capas: los procesos asociativos (repetitivos, acumulativos, útiles para rutinas) son el piso sobre el cual se apoyan los procesos constructivos (que cambian nuestra forma de entender el mundo). Sin acumular algo de información, no hay nada para reorganizar.',
    level2Academic:
      'Pozo rechaza tanto el reduccionismo conductista (reducir todo aprendizaje a asociación) como el reduccionismo constructivista (descartar la relevancia de la asociación). Concibe el aprendizaje humano como un sistema complejo con organización jerárquica que integra dos subsistemas: (1) Procesos asociativos: cíclicos, reversibles y acumulativos; basados en la repetición y orientados a conservar la estabilidad en condiciones rutinarias (cambios cuantitativos). (2) Procesos constructivos: evolutivos, irreversibles y cualitativos; producen reorganización de esquemas en situaciones cambiantes o complejas. Como sintetiza el apunte: «Sin la acumulación de información no podría haber reestructuración».',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Recordar los nombres de los autores y sus términos básicos (proceso asociativo, acumulativo) te da la materia prima para luego comparar sus supuestos epistemológicos y reorganizar tu comprensión de la psicología (proceso constructivo, cualitativo e irreversible).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Vida cotidiana',
        text: 'Aprender a manejar combina automatismos repetitivos en ruta conocida (asociativos, estabilidad) con reorganización comprensiva cuando enfrentás una norma vial nueva o una maniobra compleja (constructivos).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Eje 1 de Chamorro Martín (Complejidad)',
        targetConceptId: 'm2-cuatro-ejes',
        targetModuleId: 'm2-chamorro',
        author: 'Chamorro Martín',
        relationType: 'influencia_documentada',
        explanation:
          'Esta integración jerárquica es la expresión directa de la complementariedad epistemológica inspirada en Edgar Morin.',
      },
      {
        targetLabel: 'Eje de la Complejidad (Módulo 8)',
        targetConceptId: 'm8-eje-complejidad',
        targetModuleId: 'm8-relaciones',
        author: 'Morin y Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Constituye el nexo central del Eje 1 de relación entre autores en el cierre del programa.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique la propuesta de integración jerárquica de Pozo («Asociar y Construir») y contraste las características de los procesos asociativos y constructivos.',
      shortAnswer:
        'Pozo rechaza los reduccionismos conductista y constructivista: el aprendizaje es un sistema jerárquico donde los procesos asociativos (cíclicos, reversibles, acumulativos) brindan la base para los procesos constructivos (evolutivos, irreversibles, cualitativos).',
      fullAnswer:
        'Frente a la disyunción tradicional, Pozo rechaza tanto el reduccionismo conductista (reducir todo a asociación) como el reduccionismo constructivista (negar el valor de la asociación). Propone que el aprendizaje humano es un sistema complejo con organización jerárquica que integra dos subsistemas complementarios: los procesos asociativos —cíclicos, reversibles, acumulativos, basados en la repetición y orientados a la estabilidad en condiciones rutinarias— y los procesos constructivos —evolutivos, irreversibles y cualitativos, orientados a reorganizar esquemas en contextos cambiantes o complejos—. Ambos se necesitan: sin acumulación de información no podría haber reestructuración.',
      keyConcepts: [
        'Integración jerárquica',
        'Doble crítica al reduccionismo',
        'Procesos asociativos (cíclicos, reversibles, acumulativos)',
        'Procesos constructivos (evolutivos, irreversibles, cualitativos)',
      ],
      rubricCriteria: [
        'Señala el rechazo de ambos reduccionismos.',
        'Menciona los pares de rasgos opuestos: cíclico/evolutivo, reversible/irreversible, acumulativo-cuantitativo/cualitativo.',
        'Explicita que la asociación sostiene la base de la reestructuración.',
      ],
      commonMistakes: [
        'Afirmar que Pozo considera «malo» al aprendizaje asociativo.',
        'Invertir reversible (asociativo) e irreversible (constructivo).',
      ],
      structureTips: [
        'Usá una comparación directa de rasgos y cerrá con la cita conceptual clave del apunte sobre acumulación y reestructuración.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un compañero dice: «Si soy constructivista, nunca debería usar flashcards ni repetir vocabulario técnico, porque eso es conductismo puro».',
      prompt:
        '¿Qué le responderías desde la integración jerárquica de Pozo?',
      expectedReasoning:
        'Que incurre en un reduccionismo constructivista. Los procesos asociativos (acumulativos y repetitivos) no compiten con la reestructuración: son la base necesaria sobre la cual el sistema jerárquico construye cambios cualitativos.',
      distinguishFrom:
        'No confundir integración jerárquica (articulación en niveles distintos) con eclecticismo sin criterio.',
      selfCheckPoints: [
        '¿Mencioné el rechazo al reduccionismo constructivista?',
        '¿Expliqué por qué la acumulación habilita la reestructuración?',
      ],
    },
    tags: ['integración jerárquica', 'asociativo', 'constructivo', 'cuantitativo', 'cualitativo'],
  },
];
