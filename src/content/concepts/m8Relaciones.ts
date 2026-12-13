import type { Concept } from '@/types/academic';

export const M8_RELACIONES_CONCEPTS: Concept[] = [
  {
    id: 'm8-eje-complejidad',
    moduleId: 'm8-relaciones',
    author: 'Edgar Morin y Juan Ignacio Pozo',
    title: 'Eje 1 — El eje de la Complejidad: Morin y Pozo',
    pdfReference: 'PDF pág. 7',
    sourceType: 'apunte',
    level1Simple:
      'Morin critica la ciencia que divide y simplifica todo; Pozo toma directamente esa idea de complejidad para decir que el aprendizaje humano tampoco se puede reducir a una sola teoría. Por eso integra en niveles jerárquicos el aprendizaje asociativo (que acumula base) y el constructivo (que reorganiza cualitativamente).',
    level2Academic:
      'Relación explícitamente documentada en el programa: Edgar Morin postula la epistemología de la complejidad para criticar el «pensamiento disyuntivo y reductor» de la ciencia clásica, proponiendo que los sistemas vivos son organizaciones complejas no triviales donde el todo es más y menos que la suma de las partes. Juan Ignacio Pozo adopta explícitamente el concepto de complejidad de Morin para fundamentar su teoría del aprendizaje humano, argumentando que no puede reducirse a una sola posición epistemológica. El nexo directo es que, frente a la disyunción tradicional entre conductismo (asociación) y constructivismo (reestructuración), Pozo demuestra que los procesos asociativos e integradores se organizan jerárquicamente: el aprendizaje asociativo (cíclico y acumulativo) sostiene la base para que emerja el aprendizaje por reestructuración (evolutivo e irreversible).',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Un estudiante que combina repaso espaciado de vocabulario teórico (base asociativa) con mapas conceptuales que comparan autores (reestructuración) aplica la integración jerárquica inspirada en la complejidad.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Los 4 ejes de Chamorro Martín',
        targetConceptId: 'm2-cuatro-ejes',
        targetModuleId: 'm2-chamorro',
        author: 'Chamorro Martín',
        relationType: 'influencia_documentada',
        explanation:
          'Chamorro Martín sistematiza precisamente esta influencia directa de Morin en Pozo.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique el Eje de la Complejidad articulando los aportes de Edgar Morin y Juan Ignacio Pozo.',
      shortAnswer:
        'Morin critica el pensamiento disyuntivo/reductor y define sistemas complejos no triviales; Pozo adopta la complejidad para superar la disyunción conductismo vs. constructivismo mediante la integración jerárquica de procesos asociativos (base acumulativa) y constructivos (reestructuración cualitativa).',
      fullAnswer:
        'El eje de la complejidad une de forma directa y documentada a Morin y Pozo. Morin cuestiona el paradigma de la simplicidad (pensamiento disyuntivo y reductor) y concibe a los sistemas vivos como organizaciones complejas no triviales donde el todo es más y menos que la suma de las partes. Pozo adopta explícitamente esta epistemología para demostrar que el aprendizaje humano no puede reducirse ni al asociacionismo ni a un constructivismo excluyente: lo organiza como un sistema jerárquico donde los procesos asociativos (cíclicos, reversibles, acumulativos) sostienen la base sobre la cual emerge la reestructuración constructiva (evolutiva, cualitativa e irreversible).',
      keyConcepts: [
        'Crítica al pensamiento disyuntivo y reductor',
        'Integración jerárquica',
        'Asociación como base de la reestructuración',
        'Influencia directa documentada',
      ],
      rubricCriteria: [
        'Explicita el nexo conceptual (no se limita a resumir a Morin y luego a Pozo por separado).',
        'Destaca la superación de la disyunción asociación vs. reestructuración.',
      ],
      commonMistakes: [
        'Escribir dos resúmenes desconectados sin señalar cómo Pozo utiliza el concepto de complejidad de Morin.',
      ],
      structureTips: [
        'Usá conectores explícitos: «Morin formula X; Pozo adopta esta premisa para...».',
      ],
    },
    level6Transfer: {
      scenario:
        'Una consigna de parcial pide: «¿Por qué Pozo necesita a Morin para criticar tanto al conductismo como al constructivismo extremo?»',
      prompt:
        'Redactá la idea central del argumento integrador.',
      expectedReasoning:
        'Porque la epistemología de la complejidad de Morin rechaza el pensamiento disyuntivo y reductor, permitiéndole a Pozo concebir asociación y reestructuración como subsistemas jerárquicamente complementarios en lugar de opuestos excluyentes.',
      distinguishFrom:
        'Distinguir relación documentada (Pozo cita y adopta a Morin) de mera analogía pedagógica.',
      selfCheckPoints: [
        '¿Conecté crítica al reduccionismo con integración jerárquica?',
      ],
    },
    tags: ['eje complejidad', 'Morin', 'Pozo', 'integración jerárquica'],
  },
  {
    id: 'm8-eje-aprendizaje',
    moduleId: 'm8-relaciones',
    author: 'Juan Ignacio Pozo y Lev Vygotsky',
    title: 'Eje 2 — El eje del Aprendizaje: Mecanicismo vs. Organicismo (Pozo y Vygotsky)',
    pdfReference: 'PDF págs. 7–8',
    sourceType: 'apunte',
    level1Simple:
      'Pozo divide la historia de la psicología cognitiva en dos grandes tradiciones: la mecanicista (conductismo y Procesamiento de Información, con un sujeto reproductivo y cambios cuantitativos) y la organicista (Gestalt, Piaget y Vygotsky, con un sujeto vivo y productivo que cambia cualitativamente). Así, Vygotsky —estudiado por Colombo y Wertsch— está en el corazón del organicismo-constructivismo.',
    level2Academic:
      'Juan Ignacio Pozo clasifica la historia de la psicología cognitiva en dos grandes tradiciones: (1) Mecanicista / Asociacionista: abarca el conductismo tradicional y el Procesamiento de Información (metáfora computacional), concibiendo al sujeto como una entidad reproductiva o «informívora» regida por reglas sintácticas y leyes cuantitativas. (2) Organicista / Estructuralista: abarca la Gestalt, Jean Piaget y Lev Vygotsky, concibiendo al sujeto como un organismo vivo, dinámico y productivo que construye activamente significados y estructuras cognitivas mediante cambios cualitativos. Lev Vygotsky (analizado por Wertsch y Colombo) se ubica en el núcleo de la corriente organicista-constructivista, sosteniendo que los procesos psicológicos no pueden explicarse reduciéndolos a estímulos y respuestas ni a componentes mecánicos.',
    level3Examples: [
      {
        context: 'Educación',
        text: 'Mientras el conductismo y el Procesamiento de Información miden acumulación cuantitativa de respuestas o procesamiento de inputs, Vygotsky analiza saltos cualitativos mediados por signos (como el pasaje al habla interiorizada).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Tabla Mecanicismo vs. Organicismo (Módulo 4)',
        targetConceptId: 'm4-mecanicismo-organicismo',
        targetModuleId: 'm4-pozo-cognitivas',
        author: 'Juan Ignacio Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Aplica directamente las seis dimensiones de la tabla de la pág. 5 para ubicar a Vygotsky.',
      },
      {
        targetLabel: 'Saltos cualitativos (Módulo 7)',
        targetConceptId: 'm7-dominios-geneticos',
        targetModuleId: 'm7-wertsch',
        author: 'James V. Wertsch',
        relationType: 'influencia_documentada',
        explanation:
          'Wertsch muestra el rechazo vygotskiano al reduccionismo cuantitativo.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique cómo clasifica Pozo la psicología cognitiva en dos tradiciones y por qué Vygotsky (según Colombo y Wertsch) se ubica en el núcleo del organicismo.',
      shortAnswer:
        'Pozo divide en Mecanicista/Asociacionista (conductismo y PI: sujeto reproductivo, sintaxis, cambio cuantitativo) y Organicista/Estructuralista (Gestalt, Piaget, Vygotsky: sujeto productivo/dinámico, cambio cualitativo). Vygotsky rechaza reducir el psiquismo a E-R o mecanismos y explica el desarrollo por saltos cualitativos mediados culturalmente.',
      fullAnswer:
        'En el eje del aprendizaje, Pozo agrupa la psicología cognitiva en dos tradiciones: la mecanicista/asociacionista (conductismo y Procesamiento de Información), centrada en un sujeto reproductivo o «informívoro», reglas sintácticas y cambios cuantitativos; y la organicista/estructuralista (Gestalt, Piaget y Vygotsky), centrada en un sujeto vivo, dinámico y productivo que construye significados mediante cambios cualitativos. Vygotsky, tal como exponen Colombo y Wertsch, se sitúa en el núcleo del organicismo-constructivismo al rechazar el reduccionismo E-R y proponer transformaciones cualitativas mediadas por signos culturales.',
      keyConcepts: [
        'Tradición mecanicista/asociacionista',
        'Tradición organicista/estructuralista',
        'Sujeto reproductivo vs. sujeto productivo',
        'Cambios cuantitativos vs. cualitativos',
        'Ubicación de Vygotsky (Colombo y Wertsch)',
      ],
      rubricCriteria: [
        'Incluye al Procesamiento de Información dentro del mecanicismo.',
        'Justifica con conceptos vygotskianos por qué pertenece al organicismo.',
      ],
      commonMistakes: [
        'Equiparar Vygotsky y Piaget como si fueran idénticos: ambos son organicistas, pero Vygotsky pone el acento en la mediación semiótica y el origen social.',
      ],
      structureTips: [
        'Contrastá explícitamente sujeto reproductivo/informívoro frente a sujeto productivo/dinámico.',
      ],
    },
    level6Transfer: {
      scenario:
        'En un debate alguien dice: «Vygotsky y el Procesamiento de Información pertenecen al mismo bloque porque ambos critican al conductismo».',
      prompt:
        '¿Cómo corregirías esa afirmación desde el Eje 2?',
      expectedReasoning:
        'Aunque ambos se diferenciaron del conductismo clásico, Pozo ubica al Procesamiento de Información dentro de la tradición mecanicista/asociacionista (sujeto reproductivo, sintaxis, cambios cuantitativos) y a Vygotsky dentro de la tradición organicista/estructuralista (sujeto productivo, significados, cambios cualitativos).',
      distinguishFrom:
        'No confundir «crítica al conductismo» con «pertenencia al organicismo».',
      selfCheckPoints: [
        '¿Ubiqué correctamente ambos enfoques en la clasificación de Pozo?',
      ],
    },
    tags: ['eje aprendizaje', 'mecanicismo', 'organicismo', 'Pozo', 'Vygotsky'],
  },
  {
    id: 'm8-eje-sociohistorico',
    moduleId: 'm8-relaciones',
    author: 'Morin, Pozo, Chamorro, Vygotsky, Colombo y Wertsch',
    title: 'Eje 3 — El eje Socio-Histórico y Cultural',
    pdfReference: 'PDF pág. 8',
    sourceType: 'apunte',
    level1Simple:
      'Todos estos autores coinciden en algo decisivo: la mente humana no se construye en soledad sino dentro de la cultura. Vygotsky (con Colombo y Wertsch) lo explica con la doble formación y la interiorización de signos; Morin lo expresa con el principio hologramático (cada individuo lleva inscripta su cultura); y Pozo y Chamorro muestran que el diseño cultural y la posmodernidad condicionan cómo aprendemos.',
    level2Academic:
      'Vygotsky, María Elena Colombo y James Wertsch plantean la Ley Genética General del Desarrollo Cultural: toda función psicológica superior aparece primero en el plano social o interpsicológico y luego se interioriza en el plano intrapsicológico mediante herramientas y signos semióticos. El apunte establece una conexión pedagógica e integradora con Morin, Pozo y Chamorro: (1) Morin formula el Principio Hologramático (el todo está en la parte y la parte en el todo), ejemplificando que cada individuo lleva inscriptos la cultura, el lenguaje y las normas de su sociedad. (2) Pozo y Chamorro retoman esta premisa señalando que el aprendizaje humano está condicionado por el diseño cultural y el contexto posmoderno, coincidiendo con Vygotsky en que lo cultural es el motor que transforma las capacidades biológicas elementales en funciones mediadas y superiores. (Nota crítica: esta articulación muestra convergencias y puentes pedagógicos, sin implicar que Morin y Vygotsky utilicen el mismo marco teórico idéntico).',
    level3Examples: [
      {
        context: 'Educación',
        text: 'Leer y debatir en una universidad digital posmoderna moviliza herramientas culturales (escritura, hipertexto) que transforman funciones elementales de atención y memoria en funciones superiores avanzadas, mostrando a la vez cómo la cultura está inscripta en cada estudiante.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Principio Hologramático (Módulo 1)',
        targetConceptId: 'm1-simplicidad-hologramatico',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'relacion_pedagogica',
        explanation:
          'El todo cultural en la parte individual dialoga con la interiorización vygotskiana.',
      },
      {
        targetLabel: 'Doble Formación (Módulo 5)',
        targetConceptId: 'm5-doble-formacion',
        targetModuleId: 'm5-colombo',
        author: 'Colombo / Vygotsky',
        relationType: 'influencia_documentada',
        explanation:
          'Núcleo histórico-cultural del paso interpsicológico → intrapsicológico.',
      },
    ],
    level5ExamGuide: {
      question:
        'Articule el Eje Socio-Histórico y Cultural vinculando la Ley Genética General (Vygotsky, Colombo, Wertsch) con el Principio Hologramático (Morin) y el contexto cultural del aprendizaje (Pozo, Chamorro).',
      shortAnswer:
        'Vygotsky/Colombo/Wertsch muestran que las FPS nacen en lo social y se interiorizan mediante signos. Esto dialoga con el principio hologramático de Morin (cultura y lenguaje inscriptos en el individuo) y con Pozo/Chamorro (el aprendizaje depende del diseño cultural y posmoderno).',
      fullAnswer:
        'En el eje socio-histórico y cultural, Vygotsky —expuesto por Colombo y Wertsch— sostiene mediante la Ley Genética General que toda función psicológica superior surge primero en el plano interpsicológico y luego se interioriza en el intrapsicológico gracias a la mediación de herramientas y signos semióticos. Esta perspectiva converge pedagógicamente con el Principio Hologramático de Morin (cada individuo lleva inscriptos el lenguaje, las normas y la cultura de su sociedad) y con Pozo y Chamorro, quienes subrayan que el aprendizaje está condicionado por el diseño cultural y el contexto posmoderno. En conjunto, destacan que lo cultural es el motor que transforma capacidades biológicas elementales en funciones mediadas y superiores, preservando las especificidades teóricas de cada autor.',
      keyConcepts: [
        'Ley Genética General / Interiorización',
        'Mediación de herramientas y signos',
        'Principio Hologramático (Morin)',
        'Diseño cultural y contexto posmoderno (Pozo y Chamorro)',
        'Transformación de FPE en FPS',
      ],
      rubricCriteria: [
        'Integra los tres polos: Vygotsky/Colombo/Wertsch, Morin y Pozo/Chamorro.',
        'Evita confundir convergencia pedagógica con identidad teórica absoluta.',
      ],
      commonMistakes: [
        'Afirmar que Vygotsky leyó a Morin (Vygotsky murió en 1934; es una conexión conceptual del programa, no una cita directa de Vygotsky a Morin).',
      ],
      structureTips: [
        'Señalá con rigor histórico qué autor influyó directamente en cuál y dónde la relación es una convergencia temática.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un compañero escribe en su parcial: «Vygotsky tomó el Principio Hologramático de Edgar Morin para explicar la interiorización».',
      prompt:
        '¿Qué error histórico y conceptual tiene esa frase y cómo la reformularías correctamente?',
      expectedReasoning:
        'Es anacrónico: Vygotsky desarrolló su obra en los años 20–30, décadas antes de Morin. Lo correcto es señalar una convergencia conceptual/pedagógica: la interiorización de signos culturales en Vygotsky dialoga con la idea moriniana de que la cultura está inscripta en el individuo.',
      distinguishFrom:
        'Distinguir siempre influencia documentada de convergencia interpretativa.',
      selfCheckPoints: [
        '¿Corregí el anacronismo sin perder el vínculo conceptual?',
      ],
    },
    tags: ['eje sociohistórico', 'cultura', 'hologramático', 'interiorización', 'mediación'],
  },
  {
    id: 'm8-eje-epistemologico',
    moduleId: 'm8-relaciones',
    author: 'Klimovsky, Kuhn, Morin y Pozo',
    title: 'Eje 4 — El eje Epistemológico: Paradigmas, Complejidad y la «Revolución Cognitiva»',
    pdfReference: 'PDF págs. 8–9',
    sourceType: 'apunte',
    level1Simple:
      'Las herramientas de Kuhn (explicadas por Klimovsky) —paradigma, ciencia normal, anomalías, crisis y revolución— sirven para mirar dos procesos clave de la materia: por un lado, Morin sostiene que hoy vivimos una revolución paradigmática de la simplicidad a la complejidad; por otro, Pozo usa esta lupa para analizar la «Revolución Cognitiva» de 1956 y descubrir que el Procesamiento de Información conservó en el fondo la misma metateoría asociacionista del conductismo.',
    level2Academic:
      'Gregorio Klimovsky (analizando a Thomas Kuhn) expone cómo la ciencia avanza mediante paradigmas consensuados (ciencia normal) que entrenan a la comunidad a ver el mundo desde un marco específico, hasta que la acumulación de anomalías desata una crisis y una eventual revolución científica. En la trama del programa, este eje articula dos análisis clave: (1) Edgar Morin sostiene que atravesamos una revolución paradigmática que impulsa el paso desde el paradigma de la simplicidad mecanicista hacia el paradigma de la complejidad. (2) Juan Ignacio Pozo aplica el análisis del cambio paradigmático para examinar la «Revolución Cognitiva» de 1956 y demuestra que el Procesamiento de Información, aunque nació presentándose como una revolución contra el conductismo, mantuvo la misma metateoría asociacionista en su núcleo conceptual (asociacionismo computacional).',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Cambiar el vocabulario de «estímulo–respuesta» a «input–output» pareció una revolución científica en 1956, pero al examinar el núcleo epistemológico con lupa kuhniana, Pozo muestra que no hubo ruptura con la metateoría asociacionista.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Dinámica del cambio científico (Módulo 6)',
        targetConceptId: 'm6-dinamica-cambio-kuhn',
        targetModuleId: 'm6-klimovsky-kuhn',
        author: 'Klimovsky / Kuhn',
        relationType: 'influencia_documentada',
        explanation:
          'Aporta las categorías de paradigma, ciencia normal, anomalía, crisis y revolución.',
      },
      {
        targetLabel: 'Asociacionismo computacional (Módulo 4)',
        targetConceptId: 'm4-asociacionismo-computacional',
        targetModuleId: 'm4-pozo-cognitivas',
        author: 'Juan Ignacio Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Constituye el caso concreto analizado por Pozo sobre 1956.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique el Eje Epistemológico articulando los conceptos de Kuhn/Klimovsky con el planteo de Morin sobre la complejidad y el análisis de Pozo sobre la «Revolución Cognitiva» de 1956.',
      shortAnswer:
        'Con los conceptos kuhnianos expuestos por Klimovsky (paradigma, ciencia normal, anomalías, crisis, revolución), Morin diagnostica una revolución de la simplicidad hacia la complejidad, mientras Pozo examina 1956 y demuestra que el Procesamiento de Información conservó la metateoría asociacionista del conductismo.',
      fullAnswer:
        'Partiendo de la exposición de Klimovsky sobre Kuhn —donde la ciencia normal opera bajo paradigmas consensuados hasta que la acumulación de anomalías provoca crisis y revoluciones científicas—, el eje epistemológico articula dos tesis centrales del programa. Primero, Morin sostiene que atravesamos una revolución paradigmática que exige abandonar la simplicidad mecanicista hacia el paradigma de la complejidad. Segundo, Pozo aplica la noción de cambio paradigmático a la «Revolución Cognitiva» de 1956 y demuestra que, pese a presentarse como ruptura frente al conductismo, el Procesamiento de Información conservó en su núcleo la misma metateoría asociacionista (asociacionismo computacional).',
      keyConcepts: [
        'Paradigma, ciencia normal, anomalías, crisis, revolución',
        'Revolución hacia la complejidad (Morin)',
        'Análisis crítico de la Revolución Cognitiva de 1956 (Pozo)',
        'Persistencia del asociacionismo computacional',
      ],
      rubricCriteria: [
        'Vincula claramente los conceptos de Kuhn/Klimovsky con ambos autores (Morin y Pozo).',
        'Explica por qué Pozo cuestiona que el Procesamiento de Información sea una ruptura metateórica total con el conductismo.',
      ],
      commonMistakes: [
        'Afirmar que Pozo considera al Procesamiento de Información una ruptura total y definitiva con el asociacionismo.',
      ],
      structureTips: [
        'Cerrá siempre destacando el contraste entre «revolución declarada en 1956» y «continuidad metateórica asociacionista».',
      ],
    },
    level6Transfer: {
      scenario:
        'Un parcial pregunta: «Si aplicamos a Kuhn, ¿por qué dice Pozo que la Revolución Cognitiva de 1956 no fue una ruptura completa con el conductismo?»',
      prompt:
        'Sintetizá la respuesta integrando los conceptos de ambos autores.',
      expectedReasoning:
        'Porque un verdadero cambio de paradigma exige reemplazar los supuestos básicos del marco anterior; sin embargo, el Procesamiento de Información conservó la metateoría asociacionista y elementista (asociacionismo computacional), cambiando solo el lenguaje E-R por Input-Output.',
      distinguishFrom:
        'No confundir cambio de vocabulario técnico con cambio de paradigma/metateoría.',
      selfCheckPoints: [
        '¿Conecté paradigma/revolución con la persistencia del asociacionismo computacional?',
      ],
    },
    tags: ['eje epistemológico', 'Kuhn', 'Klimovsky', 'Morin', 'Pozo', '1956', 'asociacionismo computacional'],
  },
];
