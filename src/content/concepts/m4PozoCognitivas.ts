import type { Concept } from '@/types/academic';

export const M4_POZO_COGNITIVAS_CONCEPTS: Concept[] = [
  {
    id: 'm4-metafora-computacional',
    moduleId: 'm4-pozo-cognitivas',
    author: 'Juan Ignacio Pozo',
    title: 'Revolución Cognitiva (1956) y Núcleo de la Metáfora Computacional',
    pdfReference: 'PDF pág. 4',
    sourceType: 'apunte',
    bibliographicNote:
      'Pozo, J. I. (1989), Teorías cognitivas del aprendizaje, Cap. 3 (Morata). Simposio MIT 1956: Miller (1956), Chomsky (1957), Newell y Simon (1956), Bruner.',
    level1Simple:
      'En 1956 nació el Procesamiento de Información comparando la mente humana con una computadora: un ser «informívoro» que recibe datos (input), los divide en piezas chiquitas en fila (descomposición recursiva, serial y aditiva) y manipula símbolos siguiendo reglas formales, sin preocuparse por lo que significan.',
    level2Academic:
      'El nacimiento del Procesamiento de Información se fija simbólicamente en el Simposio del M.I.T. de 1956 con los aportes fundacionales de George Miller (El mágico número siete más o menos dos), Noam Chomsky (Estructuras sintácticas), Newell y Simon (The logic theory machine) y Jerome Bruner. El núcleo central de la metáfora computacional sostiene: (1) El ser humano como «informívoro»: mente y ordenador son sistemas de procesamiento de propósitos generales, funcionalmente equivalentes, que manipulan símbolos. (2) Versión fuerte vs. versión débil: la versión fuerte defiende una equivalencia funcional estricta entre mente y ordenador; la versión débil adopta ambiguamente el vocabulario informático sin precisar sus límites. (3) Descomposición recursiva: cualquier proceso cognitivo complejo puede explicarse reduciéndolo recursivamente a sus unidades informativas mínimas discretas. (4) Procesamiento serial y aditivo: los subprocesos consumen tiempo de manera lineal e independiente entre sí (fundamento de la cronometría mental). (5) Naturaleza puramente sintáctica: el sistema opera mediante procedimientos formales y reglas sintácticas sobre señales o símbolos vacíos de significado cualitativo.',
    level3Examples: [
      {
        context: 'Tecnología',
        text: 'Un corrector ortográfico básico compara cadenas de letras (sintaxis) sin entender el sentido afectivo o irónico de la oración que escribiste.',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Situación psicológica',
        text: 'Medir cuántos milisegundos tarda una persona en reconocer una letra y sumar los tiempos de cada etapa asume procesamiento serial y aditivo (cronometría mental).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Asociacionismo computacional y Paradoja del significado',
        targetConceptId: 'm4-asociacionismo-computacional',
        targetModuleId: 'm4-pozo-cognitivas',
        author: 'Juan Ignacio Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'El carácter puramente sintáctico y la descomposición recursiva explican por qué Pozo ubica al Procesamiento de Información dentro del asociacionismo.',
      },
      {
        targetLabel: 'Paradigma de la simplicidad (Morin)',
        targetConceptId: 'm1-simplicidad-hologramatico',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'relacion_pedagogica',
        explanation:
          'La descomposición recursiva en unidades mínimas discretas refleja un enfoque elementista/reductor.',
      },
    ],
    level5ExamGuide: {
      question:
        'Caracterice el surgimiento del Procesamiento de Información (1956) y explique los cinco rasgos del núcleo de la metáfora computacional según Pozo.',
      shortAnswer:
        'Surge en el Simposio del MIT de 1956 (Miller, Chomsky, Newell y Simon, Bruner). Su núcleo incluye: humano «informívoro», versión fuerte vs. débil de la metáfora, descomposición recursiva, procesamiento serial/aditivo (cronometría mental) y naturaleza puramente sintáctica.',
      fullAnswer:
        'El Procesamiento de Información se origina simbólicamente en el Simposio del M.I.T. de 1956 con aportes de Miller, Chomsky, Newell y Simon, y Bruner. Su núcleo teórico es la metáfora computacional: concibe al humano como «informívoro» (mente y ordenador como sistemas de propósitos generales equivalentes que manipulan símbolos), diferenciando una versión fuerte (equivalencia funcional estricta) de una débil (uso ambiguo de terminología informática). Se apoya en la descomposición recursiva (reducir procesos complejos a unidades mínimas discretas), el procesamiento serial y aditivo (subprocesos lineales e independientes que fundan la cronometría mental) y una naturaleza puramente sintáctica (reglas formales sobre símbolos vacíos de significado cualitativo).',
      keyConcepts: [
        'Simposio del MIT (1956)',
        'Miller, Chomsky, Newell y Simon, Bruner',
        'Informívoro / versión fuerte y débil',
        'Descomposición recursiva',
        'Procesamiento serial y aditivo / cronometría mental',
        'Naturaleza puramente sintáctica',
      ],
      rubricCriteria: [
        'Sitúa correctamente 1956 y los autores fundacionales.',
        'Distingue versión fuerte y versión débil.',
        'Explica descomposición recursiva, procesamiento serial/aditivo y carácter sintáctico.',
      ],
      commonMistakes: [
        'Confundir sintaxis (reglas formales de combinación de símbolos) con semántica (significado).',
        'Creer que «versión débil» significa que el enfoque sea mejor: Pozo señala que adopta el vocabulario informático de manera ambigua sin precisar sus límites.',
      ],
      structureTips: [
        'Enumerá los cinco rasgos del núcleo de la metáfora computacional para no olvidar ninguno.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un psicólogo cognitivo explica la lectura descomponiéndola en 4 cajas secuenciales independientes y midiendo el tiempo de reacción de cada etapa.',
      prompt:
        '¿Qué dos supuestos de la metáfora computacional están operando en ese modelo?',
      expectedReasoning:
        'La descomposición recursiva (dividir un proceso complejo en unidades discretas) y el procesamiento serial y aditivo (subprocesos lineales independientes que consumen tiempo: cronometría mental).',
      distinguishFrom:
        'No confundir procesamiento serial/aditivo con procesamiento holístico u organicista.',
      selfCheckPoints: [
        '¿Mencioné descomposición recursiva y procesamiento serial/aditivo?',
      ],
    },
    tags: ['1956', 'MIT', 'metáfora computacional', 'informívoro', 'sintaxis', 'cronometría mental'],
  },
  {
    id: 'm4-asociacionismo-computacional',
    moduleId: 'm4-pozo-cognitivas',
    author: 'Juan Ignacio Pozo',
    title: 'Asociacionismo computacional, Paradoja del significado, Habitación China (Searle) y Fodor',
    pdfReference: 'PDF pág. 4',
    sourceType: 'apunte',
    bibliographicNote:
      'Pozo (1989). Searle, J. R. (1980), Minds, brains, and programs (experimento mental filosófico). El apunte recoge el término «funcionarúnculi» (homúnculos funcionales en Fodor).',
    level1Simple:
      'Aunque el Procesamiento de Información se presentó como una revolución contra el conductismo, Pozo muestra que mantuvo el mismo fondo asociacionista: cambió «estímulo–respuesta» por «input–output» y metió cajitas de memoria en el medio. Como solo usa reglas formales (sintaxis) y no comprende significados (semántica), cae en la paradoja que mostró John Searle con su experimento mental de la Habitación China. Y al no poder explicar cómo nacen conceptos nuevos, Fodor terminó diciendo que todos los conceptos básicos son innatos y vienen en módulos fijos.',
    level2Academic:
      'Pozo caracteriza al Procesamiento de Información como un «Asociacionismo Computacional» porque conserva la metateoría asociacionista del conductismo: reemplaza el esquema E-R por Input-Output e intercala estructuras mediacionales («cajitas de memoria»), pero sin superar las fronteras del asociacionismo. De allí brota la paradoja del significado: el enfoque afirma que las representaciones mentales poseen semántica, pero todos los procesos que postula son exclusivamente sintácticos. John Searle ilustra este límite con la parábola o experimento mental de la Habitación China (no es un experimento empírico): una persona encerrada que manipula ideogramas chinos siguiendo un manual de reglas sintácticas puede producir respuestas correctas sin comprender en absoluto su significado real. Ante la imposibilidad de explicar el surgimiento de nuevos primitivos semánticos mediante mera sintaxis, Jerry Fodor concluye que el aprendizaje de conceptos nuevos es imposible y postula un innatismo semántico radical respaldado por módulos mentales autónomos e inmodificables (denominados «funcionarúnculi» en el apunte).',
    level3Examples: [
      {
        context: 'Tecnología',
        text: 'Una persona que traduce símbolos usando una tabla de correspondencias sin saber el idioma produce salidas formalmente correctas, pero carece de comprensión semántica (Habitación China de Searle).',
        sourceType: 'caso_documentado',
      },
      {
        context: 'Contexto universitario',
        text: 'Copiar una respuesta correcta combinando palabras clave del apunte sin entender qué quiere decir la teoría muestra la brecha entre manipulación sintáctica y comprensión semántica.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Racionalismo extremo de Fodor (Cap. 2)',
        targetConceptId: 'm3-agenda-griega',
        targetModuleId: 'm3-pozo-aprendices',
        author: 'Juan Ignacio Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Conecta directamente con la «irrelevancia del aprendizaje» mencionada en el Capítulo 2.',
      },
      {
        targetLabel: 'Eje Epistemológico: Revolución Cognitiva y Kuhn (Módulo 8)',
        targetConceptId: 'm8-eje-epistemologico',
        targetModuleId: 'm8-relaciones',
        author: 'Pozo / Kuhn',
        relationType: 'influencia_documentada',
        explanation:
          'Pozo evalúa si 1956 fue una verdadera revolución paradigmática y concluye que conservó la metateoría asociacionista.',
      },
    ],
    level5ExamGuide: {
      question:
        '¿Por qué sostiene Pozo que el Procesamiento de Información es un «asociacionismo computacional»? Explique la paradoja del significado, la Habitación China de Searle y el innatismo modular de Fodor.',
      shortAnswer:
        'Porque mantiene la metateoría asociacionista (cambia E-R por Input-Output con cajitas mediacionales) y opera solo sintácticamente. La paradoja del significado (ilustrada por el experimento mental de Searle) lleva a Fodor a postular innatismo semántico radical y módulos autónomos («funcionarúnculi»).',
      fullAnswer:
        'Pozo demuestra que, aunque el Procesamiento de Información se presentó como ruptura frente al conductismo, conserva su metateoría asociacionista: sustituye Estímulo-Respuesta por Input-Output e introduce estructuras mediacionales («cajitas de memoria»), manteniendo un núcleo elementista y sintáctico. Esto genera la paradoja del significado: supone que las representaciones tienen contenido semántico, pero los procesos que describe son puramente sintácticos. El experimento mental de la Habitación China (Searle) muestra que manipular símbolos con reglas formales no produce comprensión real. Al no poder explicar cómo surgen nuevos primitivos semánticos desde la sintaxis, Fodor concluye que el aprendizaje conceptual es imposible y defiende un innatismo semántico radical apoyado en módulos mentales autónomos e inmodificables («funcionarúnculi»).',
      keyConcepts: [
        'Asociacionismo computacional',
        'Input-Output y estructuras mediacionales',
        'Paradoja del significado (sintaxis vs. semántica)',
        'Habitación China (Searle, experimento mental)',
        'Innatismo semántico y modularidad (Fodor, «funcionarúnculi»)',
      ],
      rubricCriteria: [
        'Explica la continuidad metateórica con el conductismo.',
        'Formula con precisión la paradoja del significado.',
        'Aclara que la Habitación China es una parábola/experimento mental.',
        'Conecta la imposibilidad de derivar semántica de la sintaxis con el innatismo de Fodor.',
      ],
      commonMistakes: [
        'Decir que Searle realizó un experimento psicológico en laboratorio con personas chinas.',
        'Afirmar que Fodor es empirista (Fodor lleva el racionalismo/innatismo al extremo).',
      ],
      structureTips: [
        'Seguí la cadena lógica: Asociacionismo computacional → Paradoja del significado → Searle → Salida innatista de Fodor.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un estudiante afirma: «El Procesamiento de Información superó completamente al conductismo porque ahora estudia representaciones mentales llenas de significado».',
      prompt:
        '¿Cómo refutarías esa afirmación usando los argumentos de Pozo y Searle?',
      expectedReasoning:
        'Aunque declara que las representaciones tienen semántica, sus procesos son exclusivamente sintácticos (paradoja del significado). Como muestra la Habitación China de Searle, manipular símbolos según reglas formales no equivale a comprender significado; así, el enfoque sigue siendo un asociacionismo computacional.',
      distinguishFrom:
        'No confundir sintaxis (reglas formales) con semántica (comprensión del significado).',
      selfCheckPoints: [
        '¿Nombré la paradoja del significado y el asociacionismo computacional?',
      ],
    },
    tags: ['asociacionismo computacional', 'paradoja del significado', 'Searle', 'Habitación China', 'Fodor'],
  },
  {
    id: 'm4-mecanicismo-organicismo',
    moduleId: 'm4-pozo-cognitivas',
    author: 'Juan Ignacio Pozo',
    title: 'Mecanicismo vs. Organicismo en Psicología Cognitiva (Tabla pág. 5)',
    pdfReference: 'PDF págs. 4–5',
    sourceType: 'apunte',
    level1Simple:
      'Pozo ordena toda la psicología cognitiva en dos grandes veredas: el Mecanicismo (conductismo y Procesamiento de Información), que ve al sujeto como una máquina que copia y acumula piezas desde afuera (cambios cuantitativos por asociación), y el Organicismo (Gestalt, Piaget, Vygotsky), que ve al sujeto como un organismo vivo que produce significados globalmente y transforma sus estructuras desde adentro (cambios cualitativos por reestructuración).',
    level2Academic:
      'En la página 5 del apunte, Pozo sintetiza la oposición entre dos tradiciones de la psicología cognitiva a través de seis dimensiones: (1) Epistemología: Realismo/Empirismo (Mecanicismo: Asociacionismo / Proc. de Información) frente a Constructivismo/Racionalismo (Organicismo: Estructuralismo / Constructivismo). (2) Enfoque: Elementismo (descomposición en partes) frente a Holismo (globalidades irreductibles). (3) Sujeto: Reproductivo/Estático frente a Productivo/Dinámico. (4) Origen del cambio: Externo (determinado por el ambiente) frente a Interno (intrínseco al organismo vivo). (5) Naturaleza del cambio: Cuantitativa frente a Cualitativa. (6) Aprendizaje: Asociación frente a Reestructuración.',
    level3Examples: [
      {
        context: 'Educación',
        text: 'Evaluar únicamente cuántos datos sueltos repitió un alumno mide cambios cuantitativos (lógica mecanicista); evaluar cómo transformó su marco conceptual para resolver un problema nuevo apunta a cambios cualitativos por reestructuración (lógica organicista).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Eje del Aprendizaje: Pozo y Vygotsky (Módulo 8)',
        targetConceptId: 'm8-eje-aprendizaje',
        targetModuleId: 'm8-relaciones',
        author: 'Pozo / Vygotsky',
        relationType: 'influencia_documentada',
        explanation:
          'Vygotsky (analizado por Colombo y Wertsch) se ubica en el núcleo de la tradición organicista-constructivista.',
      },
    ],
    level5ExamGuide: {
      question:
        'Compare las tradiciones mecanicista y organicista en Psicología Cognitiva según las seis dimensiones propuestas por Pozo.',
      shortAnswer:
        'Mecanicismo (asociacionismo/PI): realismo-empirismo, elementismo, sujeto reproductivo/estático, cambio externo y cuantitativo, aprendizaje por asociación. Organicismo (estructuralismo/constructivismo): constructivismo-racionalismo, holismo, sujeto productivo/dinámico, cambio interno y cualitativo, aprendizaje por reestructuración.',
      fullAnswer:
        'Pozo contrapone dos grandes tradiciones en seis dimensiones: en Epistemología, el mecanicismo (asociacionismo y Procesamiento de Información) se alinea con el realismo/empirismo y el organicismo (estructuralismo/constructivismo: Gestalt, Piaget, Vygotsky) con el constructivismo/racionalismo; en Enfoque, elementismo (descomposición en partes) frente a holismo (globalidades irreductibles); en Sujeto, reproductivo/estático frente a productivo/dinámico; en Origen del cambio, externo (ambiente) frente a interno (intrínseco al organismo); en Naturaleza del cambio, cuantitativa frente a cualitativa; y en Aprendizaje, asociación frente a reestructuración.',
      keyConcepts: [
        'Epistemología',
        'Elementismo vs. Holismo',
        'Sujeto reproductivo vs. productivo',
        'Origen del cambio (externo vs. interno)',
        'Cambio cuantitativo vs. cualitativo',
        'Asociación vs. Reestructuración',
      ],
      rubricCriteria: [
        'Incluye las seis dimensiones sin invertir las columnas.',
        'Ubica correctamente al Procesamiento de Información dentro del mecanicismo.',
      ],
      commonMistakes: [
        'Colocar al Procesamiento de Información en la columna del organicismo.',
        'Olvidar que el organicismo incluye Gestalt, Piaget y Vygotsky.',
      ],
      structureTips: [
        'En un parcial escrito, podés dibujar un cuadro comparativo de 6 filas y acompañarlo de un párrafo breve de síntesis.',
      ],
    },
    level6Transfer: {
      scenario:
        'Una teoría describe la mente como un conjunto de partes independientes donde aprender consiste en sumar asociaciones provocadas por estímulos externos.',
      prompt:
        'Clasificá esa teoría en las 6 dimensiones de la tabla de Pozo.',
      expectedReasoning:
        'Pertenece al Mecanicismo: realismo/empirismo, elementismo, sujeto reproductivo/estático, origen externo, cambio cuantitativo y aprendizaje por asociación.',
      distinguishFrom:
        'No confundir elementismo (mecanicismo) con holismo (organicismo).',
      selfCheckPoints: [
        '¿Revisé las 6 dimensiones de la página 5 del PDF?',
      ],
    },
    tags: ['mecanicismo', 'organicismo', 'elementismo', 'holismo', 'tabla pág 5'],
  },
];
