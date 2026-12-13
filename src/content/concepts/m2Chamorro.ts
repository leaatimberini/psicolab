import type { Concept } from '@/types/academic';

export const M2_CHAMORRO_CONCEPTS: Concept[] = [
  {
    id: 'm2-cultura-autismo-fromm',
    moduleId: 'm2-chamorro',
    author: 'Chamorro Martín',
    title: 'Cultura de la comprensión, rechazo del «autismo conceptual» y contradicción esencial (Fromm)',
    pdfReference: 'PDF pág. 2',
    sourceType: 'apunte',
    bibliographicNote:
      'Conceptos expuestos en el apunte sobre Chamorro Martín (ficha editorial completa no consignada en el PDF).',
    level1Simple:
      'Aprender hoy no puede reducirse a repetir de memoria lo que ya está escrito: necesitamos pasar a una cultura de la comprensión crítica. Además, no podemos estudiar el aprendizaje encerrado en una burbuja («autismo conceptual») sin mirar la cultura y la sociedad. Y como seres humanos vivimos una contradicción (Erich Fromm): venimos de la naturaleza, pero no somos solo instinto; ahí nacen nuestra libertad, responsabilidad, ética y dignidad.',
    level2Academic:
      'Chamorro Martín impulsa la transición desde una cultura del aprendizaje centrada en reproducir saberes preestablecidos hacia una cultura de la comprensión, basada en el análisis crítico y la reflexión sobre nuestras creencias y acciones. Rechaza el «autismo conceptual», sosteniendo que el aprendizaje no puede abordarse desde un aislamiento teórico, sino en un marco relacional que integre conocimiento, educación, enseñanza, cultura y sociedad. Asimismo, retoma la «contradicción esencial» planteada por Erich Fromm: el ser humano proviene de la naturaleza pero no pertenece totalmente a ella; esta tensión constitutiva funda las dimensiones de la libertad, la responsabilidad, la ética y la dignidad.',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Aprobar un examen recitando definiciones sin poder cuestionarlas ni aplicarlas refleja la cultura reproductiva; debatir qué teoría explica mejor un problema escolar refleja la cultura de la comprensión.',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Educación',
        text: 'Analizar la deserción estudiantil solo como un «déficit cognitivo individual», ignorando cultura, condiciones sociales y prácticas de enseñanza, incurre en «autismo conceptual».',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Paradigma de la simplicidad (Morin)',
        targetConceptId: 'm1-simplicidad-hologramatico',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'influencia_documentada',
        explanation:
          'El rechazo del autismo conceptual aplica al campo del aprendizaje la crítica moriniana al pensamiento disyuntivo que aísla fenómenos de su contexto.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique la transición entre cultura del aprendizaje y cultura de la comprensión, qué significa el rechazo del «autismo conceptual» y qué aporta la referencia a Erich Fromm en Chamorro Martín.',
      shortAnswer:
        'Propone pasar de reproducir saberes a comprender críticamente; rechaza estudiar el aprendizaje aislado de cultura y sociedad («autismo conceptual»); y retoma a Fromm para mostrar que la contradicción humana entre naturaleza y no-pertenencia total funda libertad, responsabilidad, ética y dignidad.',
      fullAnswer:
        'Chamorro Martín plantea la necesidad de transitar desde una cultura del aprendizaje orientada a reproducir saberes preestablecidos hacia una cultura de la comprensión, centrada en el análisis crítico y la reflexión sobre creencias y acciones. En esa línea, rechaza el «autismo conceptual», advirtiendo que el aprendizaje no puede comprenderse aislado de un marco relacional que articule conocimiento, educación, enseñanza, cultura y sociedad. Finalmente, retoma la contradicción esencial de Erich Fromm —el ser humano proviene de la naturaleza pero no pertenece totalmente a ella— para fundamentar las dimensiones de la libertad, la responsabilidad, la ética y la dignidad.',
      keyConcepts: [
        'Cultura del aprendizaje vs. cultura de la comprensión',
        'Autismo conceptual',
        'Marco relacional',
        'Contradicción esencial (Erich Fromm)',
        'Libertad, responsabilidad, ética y dignidad',
      ],
      rubricCriteria: [
        'Diferencia claramente reproducción de comprensión crítica.',
        'Define «autismo conceptual» en su sentido teórico/epistemológico (no clínico).',
        'Vincula la contradicción esencial de Fromm con libertad, responsabilidad, ética y dignidad.',
      ],
      commonMistakes: [
        'Confundir «autismo conceptual» con el trastorno del espectro autista.',
        'Omitir los cuatro valores que funda la contradicción esencial de Fromm.',
      ],
      structureTips: [
        'Definí cada uno de los tres conceptos en un bloque claro y cerrá mostrando cómo se articulan en una mirada humanista y compleja.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un manual universitario explica el aprendizaje usando únicamente experimentos de laboratorio con listas de sílabas sin sentido, sin mencionar nunca la cultura ni la institución escolar.',
      prompt:
        '¿Qué crítica de Chamorro Martín se aplica directamente a ese enfoque?',
      expectedReasoning:
        'El rechazo del «autismo conceptual»: aísla el aprendizaje del marco relacional que integra cultura, enseñanza, educación y sociedad.',
      distinguishFrom:
        'No confundir crítica al aislamiento teórico con rechazo a toda investigación psicológica.',
      selfCheckPoints: [
        '¿Expliqué por qué falta el marco relacional cultura–sociedad–enseñanza?',
      ],
    },
    tags: ['cultura de la comprensión', 'autismo conceptual', 'Erich Fromm', 'ética', 'libertad'],
  },
  {
    id: 'm2-cuatro-ejes',
    moduleId: 'm2-chamorro',
    author: 'Chamorro Martín',
    title: 'Los cuatro ejes de la influencia de Edgar Morin en Juan Ignacio Pozo',
    pdfReference: 'PDF págs. 2–3',
    sourceType: 'apunte',
    level1Simple:
      'Chamorro muestra cuatro puentes concretos entre Morin y Pozo: (1) complejidad: asociar y construir no son enemigos sino complementarios; (2) constructivismo: aprendemos interactuando con lo que ya sabemos; (3) integración: en vez de separar materias, religar y aprender a aprender; (4) contexto y posmodernidad: el contexto moldea el conocimiento y hay que bancarse la incertidumbre sin caer en dogmatismos.',
    level2Academic:
      'Chamorro Martín identifica cuatro ejes de influencia de Edgar Morin en Juan Ignacio Pozo: (1) El problema de la complejidad: postula la complementariedad epistemológica de las teorías del aprendizaje, rechazando la disyunción y sosteniendo que el aprendizaje asociativo (repetitivo) está en la base del aprendizaje por reestructuración (constructivo), concibiendo al sistema humano como una «máquina de aprender» jerárquicamente organizada. (2) El constructivismo como perspectiva teórica: el conocimiento surge de la interacción entre nueva información y esquemas previos, con un sujeto activo y co-constructivo en mutua afectación con el mundo. (3) Hacia una integración del conocimiento: oposición al pensamiento disyuntivo escolar que enseña a «pensar separado»; mientras Morin propone «aprender a religar» y «problematizar», Pozo propone «aprender a aprender» con estrategias aplicables a condiciones dinámicas. (4) La importancia del contexto y la posmodernidad: asume que «el contexto determina el conocimiento»; ante la inmediatez, el cortoplacismo, el cambio acelerado y la descentralización del conocimiento posmodernos, se debe evitar reducir la incertidumbre mediante certezas sin fundamento, dogmatismos o miradas sectarias.',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Eje 1: Para poder analizar un caso clínico complejo (reestructuración), primero necesitás haber incorporado cierta terminología básica (asociación) que funciona como base.',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Tecnología',
        text: 'Eje 4 (posmodernidad): Frente a la sobreabundancia de información descentralizada e inmediata en redes, buscar respuestas dogmáticas simples para calmar la ansiedad ilustra el error que advierte Chamorro.',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Educación',
        text: 'Eje 3: Relacionar autores de distintas unidades del programa (religar y problematizar) en lugar de estudiarlos como islas separadas.',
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
          'El Eje 1 de Chamorro resume exactamente la arquitectura jerárquica que Pozo desarrolla en el Capítulo 2 de Aprendices y maestros.',
      },
      {
        targetLabel: 'Programa vs. estrategia y co-constructivismo',
        targetConceptId: 'm1-conocimiento-metapunto',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'influencia_documentada',
        explanation:
          'Los ejes 2 y 3 trasladan el co-constructivismo y la estrategia moriniana al terreno del aprendizaje estratégico.',
      },
    ],
    level5ExamGuide: {
      question:
        'Desarrolle los cuatro ejes de la influencia de Edgar Morin en el pensamiento de Juan Ignacio Pozo según Chamorro Martín.',
      shortAnswer:
        '1) Complejidad y complementariedad epistemológica (asociación en la base de la reestructuración); 2) Constructivismo co-constructivo (interacción con esquemas previos); 3) Integración del conocimiento (religar/problematizar y aprender a aprender); 4) Contexto y posmodernidad (evitar dogmatismos ante la incertidumbre).',
      fullAnswer:
        'Chamorro Martín organiza la influencia de Morin en Pozo en cuatro ejes. Primero, el problema de la complejidad: promueve la complementariedad epistemológica, rechazando la disyunción y mostrando que el aprendizaje asociativo está en la base del aprendizaje por reestructuración en una «máquina de aprender» jerárquicamente organizada. Segundo, el constructivismo: ambos conciben el conocimiento como interacción entre nueva información y esquemas previos, con un sujeto activo y co-constructivo. Tercero, la integración del conocimiento: frente al pensamiento disyuntivo escolar, Morin propone «aprender a religar» y «problematizar», mientras Pozo impulsa «aprender a aprender» mediante estrategias para condiciones dinámicas. Cuarto, contexto y posmodernidad: bajo la premisa de que «el contexto determina el conocimiento», ante la inmediatez, el cortoplacismo y la descentralización posmodernas, instan a no sofocar la incertidumbre con dogmatismos ni certezas infundadas.',
      keyConcepts: [
        'Complementariedad epistemológica',
        'Máquina de aprender jerárquicamente organizada',
        'Co-constructivismo',
        'Aprender a religar / problematizar / aprender a aprender',
        'Posmodernidad e incertidumbre',
      ],
      rubricCriteria: [
        'Desarrolla los cuatro ejes completos, no solo uno o dos.',
        'Distingue el aporte de Morin (religar/problematizar) y el de Pozo (aprender a aprender) en el tercer eje.',
        'Menciona los rasgos de la posmodernidad y el riesgo del dogmatismo en el cuarto eje.',
      ],
      commonMistakes: [
        'Decir que el constructivismo elimina la necesidad del aprendizaje asociativo.',
        'Olvidar la dimensión posmoderna (inmediatez, cortoplacismo, descentralización).',
      ],
      structureTips: [
        'Numerá los cuatro ejes del 1 al 4 con subtítulos breves para facilitar la lectura del docente.',
      ],
    },
    level6Transfer: {
      scenario:
        'En redes sociales circula un video viral de 30 segundos que promete «la única fórmula infalible y definitiva para entender la mente humana».',
      prompt:
        '¿Con cuál de los cuatro ejes de Chamorro Martín analizarías este fenómeno y qué riesgo epistemológico representa?',
      expectedReasoning:
        'Con el Eje 4 (contexto y posmodernidad): la inmediatez y descentralización posmodernas empujan a reducir la incertidumbre adoptando certezas sin fundamento o dogmatismos.',
      distinguishFrom:
        'No confundir el Eje 3 (integración de saberes escolares) con el Eje 4 (impacto del contexto posmoderno sobre la incertidumbre).',
      selfCheckPoints: [
        '¿Vinculé inmediatez/cortoplacismo con el riesgo de dogmatismo?',
      ],
    },
    tags: ['cuatro ejes', 'complementariedad', 'religar', 'aprender a aprender', 'posmodernidad'],
  },
];
