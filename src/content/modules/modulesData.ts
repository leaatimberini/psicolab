import type { ModuleInfo, ModuleId } from '@/types/academic';

export const MODULES: ModuleInfo[] = [
  {
    id: 'm1-morin',
    number: 1,
    title: 'Epistemología de la complejidad',
    author: 'Edgar Morin',
    workTitle: 'Epistemología de la complejidad',
    pdfPages: 'PDF págs. 1–2',
    accentColor: '#7C3AED',
    shortDescription:
      'Complejidad, polos empírico y lógico, principio hologramático, paradigma de la simplicidad, cualidades emergentes, máquina trivial vs. viva, dialógica orden/desorden, programa vs. estrategia y meta-punto de vista.',
    estimatedMinutes: 35,
    keyQuestion:
      '¿Por qué no alcanza con dividir un fenómeno en partes aisladas para comprender la mente y los sistemas vivos?',
    summary:
      'Morin define la complejidad no como una explicación sino como una dificultad para explicar: un enmarañamiento de acciones, interacciones y retroacciones atravesado por el azar y la incertidumbre. Frente al paradigma de la simplicidad (disyuntivo y reductor), propone pensar la organización, las cualidades emergentes (el todo es más y menos que la suma de sus partes), el principio hologramático, la auto-eco-organización de las máquinas vivas, la dialógica entre orden y desorden, la estrategia frente al programa y el meta-punto de vista autocrítico.',
    commonTraps: [
      'Confundir «complejidad» con «complicación» o creer que es una respuesta cerrada en vez de una dificultad para explicar.',
      'Recordar solo que el todo es «más» que la suma de las partes y olvidar que también es «menos» por las constricciones e inhibiciones.',
      'Equiparar programa (rígido, a priori) con estrategia (dinámica ante la incertidumbre).',
    ],
    bibliographicReference:
      'Apunte págs. 1–2. Ampliación verificada: Morin, E. (1994), en D. Fried Schnitman (Comp.), Nuevos paradigmas, cultura y subjetividad (Paidós).',
  },
  {
    id: 'm2-chamorro',
    number: 2,
    title: 'Influencia de Morin en Pozo',
    author: 'Chamorro Martín',
    workTitle: 'La influencia de Edgar Morin en el pensamiento de Juan Ignacio Pozo',
    pdfPages: 'PDF págs. 2–3',
    accentColor: '#2DD4BF',
    shortDescription:
      'Cultura de la comprensión, rechazo del autismo conceptual, contradicción esencial de Fromm y los cuatro ejes de influencia de Morin en la teoría del aprendizaje de Pozo.',
    estimatedMinutes: 25,
    keyQuestion:
      '¿Cómo transforma el pensamiento complejo de Morin la manera en que Pozo entiende el aprendizaje humano?',
    summary:
      'Chamorro Martín analiza el paso de una cultura del aprendizaje reproductiva hacia una cultura de la comprensión, rechazando el «autismo conceptual» (estudiar el aprendizaje aislado de cultura y sociedad). Retoma la contradicción esencial de Erich Fromm (libertad, responsabilidad, ética y dignidad) y sistematiza 4 ejes de influencia de Morin en Pozo: (1) complejidad y complementariedad epistemológica, (2) constructivismo co-constructivo, (3) integración del conocimiento (religar, problematizar, aprender a aprender) y (4) contexto y posmodernidad frente a la incertidumbre.',
    commonTraps: [
      'Creer que «autismo conceptual» se refiere a un diagnóstico clínico: en este texto significa aislamiento teórico del aprendizaje respecto de su contexto cultural y social.',
      'Oponer de forma excluyente aprendizaje asociativo y constructivo, cuando el primer eje justamente plantea su complementariedad epistemológica.',
    ],
    bibliographicReference:
      'Apunte págs. 2–3 (Chamorro Martín; ficha editorial completa no consignada en el PDF).',
  },
  {
    id: 'm3-pozo-aprendices',
    number: 3,
    title: 'Aprendices y maestros (Cap. 2)',
    author: 'Juan Ignacio Pozo',
    workTitle: 'Aprendices y maestros (Capítulo 2)',
    pdfPages: 'PDF págs. 3–4',
    accentColor: '#F59E0B',
    shortDescription:
      'La Agenda Griega (racionalismo, empirismo, constructivismo), núcleo del asociacionismo/conductismo, construcción estática vs. dinámica e integración jerárquica entre asociar y construir.',
    estimatedMinutes: 35,
    keyQuestion:
      '¿Cómo se complementan la acumulación asociativa y la reestructuración constructiva en la mente humana?',
    summary:
      'Pozo recorre la «Agenda Griega»: racionalismo (Platón, mito de la caverna, llevado al extremo por Fodor), empirismo (Aristóteles, tabula rasa, contigüidad, similitud y contraste) y constructivismo (Kant/Piaget, metáfora del mapa de Borges). Examina el asociacionismo conductista (teoría de la copia, principio de correspondencia y equipotencialidad), diferencia construcción estática (asimilación) de dinámica (acomodación/reestructuración) y propone la integración jerárquica: procesos asociativos (cíclicos, reversibles, acumulativos) en la base de procesos constructivos (evolutivos, irreversibles, cualitativos).',
    commonTraps: [
      'Pensar que Pozo descarta el aprendizaje asociativo: explícitamente afirma que «sin la acumulación de información no podría haber reestructuración».',
      'Confundir construcción estática (asimilación sin modificar esquemas) con construcción dinámica (reorganización cualitativa).',
    ],
    bibliographicReference:
      'Apunte págs. 3–4. Ampliación verificada: Pozo, J. I. (1996/2008), Aprendices y maestros (Alianza Editorial).',
  },
  {
    id: 'm4-pozo-cognitivas',
    number: 4,
    title: 'Teorías cognitivas del aprendizaje (Cap. 3)',
    author: 'Juan Ignacio Pozo',
    workTitle: 'Teorías cognitivas del aprendizaje (Capítulo 3)',
    pdfPages: 'PDF págs. 4–5',
    accentColor: '#3B82F6',
    shortDescription:
      'Revolución cognitiva de 1956, metáfora computacional, asociacionismo computacional, paradoja del significado, Habitación China de Searle, innatismo/modularidad de Fodor y tabla Mecanicismo vs. Organicismo.',
    estimatedMinutes: 40,
    keyQuestion:
      '¿Por qué sostiene Pozo que el Procesamiento de Información conserva la metateoría asociacionista pese a oponerse al conductismo?',
    summary:
      'El Procesamiento de Información nace en 1956 (Simposio del MIT: Miller, Chomsky, Newell y Simon, Bruner) bajo la metáfora computacional (humano como «informívoro», descomposición recursiva, procesamiento serial/aditivo y puramente sintáctico). Pozo muestra que funciona como «asociacionismo computacional»: cambia E-R por Input-Output e intercala estructuras mediacionales, pero queda atrapado en la paradoja del significado (ilustrada por la Habitación China de Searle) y deriva en el innatismo semántico modular de Fodor. Culmina con la tabla comparativa entre Mecanicismo y Organicismo.',
    commonTraps: [
      'Creer que el Procesamiento de Información pertenece al organicismo por ser «cognitivo»: en la clasificación de Pozo pertenece a la tradición mecanicista/asociacionista.',
      'Tratar la Habitación China de Searle como un experimento empírico con sujetos reales: es un experimento mental filosófico.',
    ],
    bibliographicReference:
      'Apunte págs. 4–5. Ampliación verificada: Pozo, J. I. (1989), Teorías cognitivas del aprendizaje (Ediciones Morata); Searle (1980).',
  },
  {
    id: 'm5-colombo',
    number: 5,
    title: 'Emergencia de las funciones psicológicas superiores',
    author: 'María Elena Colombo',
    workTitle: 'La emergencia de las funciones psicológicas superiores',
    pdfPages: 'PDF pág. 5',
    accentColor: '#10B981',
    shortDescription:
      'Debate de la psicología soviética de 1920, Vygotsky y el materialismo dialéctico, actividad mediada (herramientas y signos), doble formación, interiorización, tres planos de regulación y gesto de señalar.',
    estimatedMinutes: 30,
    keyQuestion:
      '¿Cómo se transforma una acción social externa en una función psicológica superior consciente y voluntaria?',
    summary:
      'Colombo sitúa a Vygotsky en la URSS de 1920 superando la disyunción entre idealismo introspeccionista (Chelpanov) y materialismo mecanicista/reflexológico (Bechterev, Pavlov, Kornilov) mediante el materialismo dialéctico. Expone la actividad mediada (herramientas orientadas externamente vs. signos orientados internamente), la Ley Genética General del Desarrollo Cultural (doble formación: interpsicológico → intrapsicológico), la interiorización, los tres planos de regulación (externa, intersubjetiva, intrasubjetiva) y el desarrollo del gesto de señalar.',
    commonTraps: [
      'Invertir la orientación de herramientas y signos: las herramientas se orientan hacia afuera (modifican objetos físicos); los signos hacia adentro (autorregulan la conducta).',
      'Confundir «interpsicológico» (entre personas) con «intrapsicológico» (en el interior del individuo).',
    ],
    bibliographicReference:
      'Apunte pág. 5 (Colombo, Escuela Histórico-Cultural / compilaciones de Psicología General).',
  },
  {
    id: 'm6-klimovsky-kuhn',
    number: 6,
    title: 'Paradigmas y revoluciones científicas',
    author: 'Gregorio Klimovsky / Thomas Kuhn',
    workTitle: 'Las desventuras del conocimiento científico',
    pdfPages: 'PDF pág. 6',
    accentColor: '#EC4899',
    shortDescription:
      'Paradigma, matriz disciplinar, ciencia normal, invisibilidad del paradigma, anomalías, crisis, revolución científica, conversión, inconmensurabilidad y distinción entre Kuhn débil y Kuhn fuerte.',
    estimatedMinutes: 30,
    keyQuestion:
      '¿Cómo cambia el conocimiento científico y qué distingue la lectura metodológica (Kuhn débil) de la radical (Kuhn fuerte)?',
    summary:
      'Klimovsky presenta los conceptos centrales de Thomas Kuhn: paradigma (matriz disciplinar compartida), ciencia normal (resolución de enigmas) e invisibilidad del paradigma («anteojos»). Explica la dinámica del cambio científico: anomalía persistente → crisis por acumulación de anomalías graves → revolución científica por conversión hacia un nuevo paradigma. Finalmente, Klimovsky distingue entre «Kuhn débil» (sucesión histórico-metodológica aceptada) y «Kuhn fuerte» (inconmensurabilidad absoluta y cuestionamiento de criterios racionales objetivos).',
    commonTraps: [
      'Suponer que cualquier anomalía dispara automáticamente una revolución científica: muchas anomalías se archivan o se resuelven dentro de la ciencia normal.',
      'Confundir las ideas originales de Kuhn con la distinción pedagógica «Kuhn débil / Kuhn fuerte» que formula Klimovsky al analizarlo.',
    ],
    bibliographicReference:
      'Apunte pág. 6. Ampliación verificada: Klimovsky, G. (1994), Las desventuras del conocimiento científico (A-Z Editora, Caps. 21–22); Kuhn, T. (1962).',
  },
  {
    id: 'm7-wertsch',
    number: 7,
    title: 'Vygotsky y la formación social de la mente',
    author: 'James V. Wertsch',
    workTitle: 'Vygotsky y la formación social de la mente',
    pdfPages: 'PDF págs. 6–7',
    accentColor: '#06B6D4',
    shortDescription:
      'Método genético, saltos cualitativos, los cuatro dominios genéticos, descontextualización de mediadores, FPE vs. FPS (rudimentarias y avanzadas) y Zona de Desarrollo Próximo (ZDP).',
    estimatedMinutes: 35,
    keyQuestion:
      '¿Por qué el método genético y la Zona de Desarrollo Próximo exigen mirar las transformaciones cualitativas y no solo el rendimiento individual actual?',
    summary:
      'Wertsch expone el método genético o evolutivo de Vygotsky y los saltos cualitativos regidos por nuevos principios explicativos. Detalla los 4 dominios genéticos: filogénesis, historia sociocultural (principio de descontextualización de los instrumentos de mediación), ontogénesis (entrecruzamiento de línea natural y línea cultural) y microgénesis. Distingue FPE de FPS (rudimentarias y avanzadas) y desarrolla la Zona de Desarrollo Próximo (distancia entre nivel real y nivel potencial; la instrucción eficaz se adelanta al desarrollo real).',
    commonTraps: [
      'Confundir Zona de Desarrollo Próximo (distancia entre desarrollo real y potencial) con interiorización (proceso de reconstrucción interna).',
      'Creer que las FPS rudimentarias son biológicas: tanto rudimentarias (habla oral) como avanzadas (lectoescritura) son de origen social.',
    ],
    bibliographicReference:
      'Apunte págs. 6–7. Ampliación verificada: Wertsch, J. V. (1988), Vygotsky y la formación social de la mente (Paidós; orig. Harvard Univ. Press, 1985).',
  },
  {
    id: 'm8-relaciones',
    number: 8,
    title: 'Relación entre autores (4 ejes integradores)',
    author: 'Integración del Programa',
    workTitle: 'Relación entre autores',
    pdfPages: 'PDF págs. 7–9',
    accentColor: '#8B5CF6',
    shortDescription:
      'Eje de la Complejidad (Morin–Pozo), Eje del Aprendizaje (Pozo–Vygotsky), Eje Socio-Histórico y Cultural (Morin–Pozo–Chamorro–Vygotsky–Colombo–Wertsch) y Eje Epistemológico (Klimovsky–Kuhn–Morin–Pozo).',
    estimatedMinutes: 35,
    keyQuestion:
      '¿Cómo dialogan Morin, Chamorro, Pozo, Vygotsky, Colombo, Wertsch y Klimovsky/Kuhn en una mirada integrada de la Psicología?',
    summary:
      'El módulo integrador articula todo el programa en 4 ejes: (1) Complejidad: Morin critica el reduccionismo y Pozo adopta la complejidad para organizar jerárquicamente asociación y reestructuración; (2) Aprendizaje: Pozo ubica a Vygotsky en la tradición organicista-constructivista frente al mecanicismo; (3) Socio-Histórico y Cultural: la Ley de Doble Formación (Vygotsky/Colombo/Wertsch) dialoga con el principio hologramático (Morin) y el diseño cultural del aprendizaje (Pozo/Chamorro); (4) Epistemológico: los paradigmas de Kuhn/Klimovsky permiten analizar tanto el pasaje a la complejidad (Morin) como la «Revolución Cognitiva» de 1956 y su continuidad asociacionista (Pozo).',
    commonTraps: [
      'Presentar como teorías idénticas conceptos que solo tienen semejanzas parciales o puentes pedagógicos.',
      'Responder preguntas de relación resumiendo un autor después del otro sin explicitar el nexo conceptual que los une o diferencia.',
    ],
    bibliographicReference:
      'Apunte págs. 7–9. Distingue influencias documentadas (ej. Morin → Pozo; Vygotsky → Colombo/Wertsch) de conexiones pedagógicas.',
  },
];

export function getModuleById(id: string): ModuleInfo | undefined {
  return MODULES.find((m) => m.id === (id as ModuleId));
}
