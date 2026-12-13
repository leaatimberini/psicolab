import type { CaseStudy } from '@/types/academic';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'caso-01-repeticion-vs-comprension',
    moduleId: 'm3-pozo-aprendices',
    title: 'Recitar sin poder aplicar',
    category: 'Aprendizaje por repetición vs. comprensión',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Camila repite palabra por palabra la definición de constructivismo antes del parcial, pero cuando el examen le presenta una situación escolar nueva para analizar, queda bloqueada y no reconoce cómo aplicar la teoría.',
    guidingQuestions: [
      {
        question: '¿Cómo explicaría Pozo lo que le ocurre a Camila?',
        modelAnalysis:
          'Camila realizó un aprendizaje asociativo (repetitivo, acumulativo) y a lo sumo una construcción estática, pero no produjo una construcción dinámica o reestructuración cualitativa de sus esquemas previos.',
        authorLens: 'Juan Ignacio Pozo (Cap. 2)',
      },
      {
        question: '¿Cómo se vincula con Morin y Chamorro Martín?',
        modelAnalysis:
          'Refleja la cultura del aprendizaje reproductiva en lugar de la cultura de la comprensión crítica. Requiere «aprender a religar» y «problematizar» en vez de repetir fragmentos aislados.',
        authorLens: 'Edgar Morin / Chamorro Martín',
      },
      {
        question: '¿Qué estrategia educativa le ayudaría sin descartar lo memorizado?',
        modelAnalysis:
          'Aprovechar el vocabulario ya acumulado como base (integración jerárquica) y practicar transferencia con ejemplos nuevos, autoexplicación y comparación entre autores.',
        authorLens: 'Pozo / Ciencias del aprendizaje',
      },
    ],
    keyConcepts: ['Asociación', 'Reestructuración', 'Integración jerárquica', 'Cultura de la comprensión'],
    relatedAuthors: ['Juan Ignacio Pozo', 'Chamorro Martín', 'Edgar Morin'],
  },
  {
    id: 'caso-02-efecto-mariposa-aula',
    moduleId: 'm1-morin',
    title: 'El conflicto escolar de múltiples causas',
    category: 'Pensamiento complejo y contexto social',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'En un primer año universitario aumentan las bajas en el primer mes. Un informe atribuye todo exclusivamente a «falta de voluntad individual». Al entrevistar a estudiantes, aparecen horarios laborales, desconocimiento del vocabulario académico, miedo al fracaso y escasa interacción grupal.',
    guidingQuestions: [
      {
        question: '¿Qué paradigma expresa el primer informe?',
        modelAnalysis:
          'El paradigma de la simplicidad (pensamiento disyuntivo y reductor), que aísla una causa elemental e ignora la red de interacciones.',
        authorLens: 'Edgar Morin',
      },
      {
        question: '¿Qué aporta el polo empírico y el rechazo del «autismo conceptual»?',
        modelAnalysis:
          'Muestra el enmarañamiento de acciones, interacciones y retroacciones (Morin) y la necesidad de estudiar el aprendizaje en un marco relacional que integre cultura, enseñanza y sociedad (Chamorro Martín).',
        authorLens: 'Morin / Chamorro Martín',
      },
    ],
    keyConcepts: ['Polo empírico', 'Paradigma de la simplicidad', 'Autismo conceptual'],
    relatedAuthors: ['Edgar Morin', 'Chamorro Martín'],
  },
  {
    id: 'caso-03-simposio-mit-1956',
    moduleId: 'm4-pozo-cognitivas',
    title: 'El Simposio del M.I.T. de 1956 y la «Revolución Cognitiva»',
    category: 'Paradigmas científicos y psicología cognitiva',
    isRealCase: true,
    sourceType: 'caso_documentado',
    provenance:
      'Evento histórico documentado (11 de septiembre de 1956, MIT), analizado en Pozo (1989), Teorías cognitivas del aprendizaje, Cap. 3 (PDF págs. 4, 8–9).',
    limits:
      'El resumen sintetiza las figuras fundacionales (Miller, Chomsky, Newell y Simon, Bruner); la historia detallada de la ciencia cognitiva incluye múltiples corrientes posteriores.',
    scenario:
      'En 1956 se presentan trabajos clave de Miller (límites de memoria), Chomsky (estructuras sintácticas) y Newell y Simon (máquina lógica), inaugurando el Procesamiento de Información como alternativa al conductismo dominante.',
    guidingQuestions: [
      {
        question: '¿Por qué Pozo cuestiona que el Procesamiento de Información haya roto completamente con el conductismo?',
        modelAnalysis:
          'Porque conservó la metateoría asociacionista, elementista y cuantitativa: reemplazó E-R por Input-Output intercalando cajitas mediacionales, configurando un «asociacionismo computacional».',
        authorLens: 'Juan Ignacio Pozo (Cap. 3)',
      },
      {
        question: '¿Cómo se analiza este episodio con las categorías de Kuhn/Klimovsky?',
        modelAnalysis:
          'Frente a anomalías del conductismo (lenguaje, memoria), se proclamó una revolución científica; sin embargo, al examinar su núcleo paradigmático, Pozo detecta continuidad metateórica asociacionista.',
        authorLens: 'Klimovsky / Kuhn / Pozo',
      },
    ],
    keyConcepts: ['Revolución Cognitiva 1956', 'Asociacionismo computacional', 'Cambio de paradigma'],
    relatedAuthors: ['Juan Ignacio Pozo', 'Gregorio Klimovsky', 'Thomas Kuhn'],
  },
  {
    id: 'caso-04-habitacion-china-searle',
    moduleId: 'm4-pozo-cognitivas',
    title: 'La Habitación China: sintaxis sin semántica',
    category: 'Comprensión conceptual y tecnología',
    isRealCase: true,
    sourceType: 'caso_documentado',
    provenance:
      'Experimento mental filosófico formulado por John R. Searle (1980), Minds, brains, and programs, citado en Pozo (1989) (PDF pág. 4).',
    limits:
      'Es un argumento filosófico conceptual (experimento mental), no una investigación empírica con participantes.',
    scenario:
      'Una persona sin conocimientos de chino recibe símbolos por una ranura, aplica reglas sintácticas de un manual y devuelve otros símbolos que un hablante nativo considera respuestas coherentes.',
    guidingQuestions: [
      {
        question: '¿Qué paradoja del Procesamiento de Información queda expuesta?',
        modelAnalysis:
          'La paradoja del significado: se presupone contenido semántico en las representaciones, pero los procesos descriptos son estrictamente sintácticos.',
        authorLens: 'Juan Ignacio Pozo / John Searle',
      },
      {
        question: '¿A qué conclusión extrema llega Jerry Fodor ante este límite?',
        modelAnalysis:
          'Al no poder generar nuevos primitivos semánticos por mera sintaxis, postula un innatismo semántico radical respaldado por módulos autónomos e inmodificables («funcionarúnculi»).',
        authorLens: 'Fodor (en Pozo)',
      },
    ],
    keyConcepts: ['Paradoja del significado', 'Sintaxis vs. Semántica', 'Innatismo semántico'],
    relatedAuthors: ['Juan Ignacio Pozo', 'John Searle', 'Jerry Fodor'],
  },
  {
    id: 'caso-05-gesto-senalar-vygotsky',
    moduleId: 'm5-colombo',
    title: 'Del intento fallido de agarrar al gesto de señalar',
    category: 'Desarrollo del lenguaje e interiorización',
    isRealCase: true,
    sourceType: 'caso_documentado',
    provenance:
      'Análisis clásico de Lev Vygotsky (El desarrollo de los procesos psicológicos superiores, 1978), expuesto por María Elena Colombo (PDF pág. 5).',
    limits:
      'Es un modelo teórico-evolutivo clásico de la Escuela Histórico-Cultural para ilustrar la génesis social del signo.',
    scenario:
      'Un niño intenta alcanzar un objeto lejano sin éxito. Su madre interpreta la mano extendida como una indicación y le entrega el objeto. Con el tiempo, el niño dirige el gesto hacia las personas para comunicarse.',
    guidingQuestions: [
      {
        question: '¿Cómo se expresa aquí la Ley Genética General del Desarrollo Cultural?',
        modelAnalysis:
          'El significado comunicativo aparece primero en el plano interpsicológico (interpretación materna) y luego se reconstruye internamente en el plano intrapsicológico (gesto consciente).',
        authorLens: 'María Elena Colombo / Vygotsky',
      },
    ],
    keyConcepts: ['Doble formación', 'Interiorización', 'Signos', 'Gesto de señalar'],
    relatedAuthors: ['María Elena Colombo', 'Lev Vygotsky'],
  },
  {
    id: 'caso-06-habla-privada-autorregulacion',
    moduleId: 'm5-colombo',
    title: 'Hablarse en voz baja al armar un rompecabezas',
    category: 'Autorregulación e interiorización',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Lucía (5 años) primero armaba rompecabezas siguiendo las indicaciones paso a paso de su abuelo («buscá las esquinas»). Meses después, cuando está sola, se dice en voz baja «primero busco las esquinas» para guiar sus manos.',
    guidingQuestions: [
      {
        question: '¿Qué pasaje entre planos de regulación describe esta escena?',
        modelAnalysis:
          'Muestra la transición desde la regulación intersubjetiva (asistida por el abuelo) hacia la regulación intrasubjetiva mediante la interiorización progresiva del lenguaje como signo.',
        authorLens: 'María Elena Colombo',
      },
    ],
    keyConcepts: ['Regulación intersubjetiva', 'Regulación intrasubjetiva', 'Signos'],
    relatedAuthors: ['María Elena Colombo', 'Lev Vygotsky'],
  },
  {
    id: 'caso-07-zdp-escritura-academica',
    moduleId: 'm7-wertsch',
    title: 'El taller de escritura con andamiaje entre pares',
    category: 'Resolución colaborativa y ZDP',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Tomás no logra redactar solo una comparación crítica entre empirismo y constructivismo. En un taller con una compañera de tercer año que le propone tres preguntas orientadoras, logra escribir un texto claro y coherente.',
    guidingQuestions: [
      {
        question: '¿Cómo delimita Wertsch el nivel real, el nivel potencial y la ZDP en Tomás?',
        modelAnalysis:
          'El nivel real es lo que Tomás resuelve solo; el nivel potencial es la redacción lograda con colaboración de una par más capaz; la ZDP es la distancia entre ambos niveles donde maduran las FPS avanzadas.',
        authorLens: 'James V. Wertsch',
      },
    ],
    keyConcepts: ['Zona de Desarrollo Próximo', 'Nivel real y potencial', 'FPS avanzadas'],
    relatedAuthors: ['James V. Wertsch', 'Lev Vygotsky'],
  },
  {
    id: 'caso-08-descontextualizacion-matematica',
    moduleId: 'm7-wertsch',
    title: 'Contar manzanas vs. operar con ecuaciones abstractas',
    category: 'Mediación cultural y descontextualización',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'En primer grado un estudiante necesita contar objetos físicos sobre la mesa; años más tarde resuelve ecuaciones algebraicas con símbolos que ya no remiten a ningún objeto perceptible inmediato.',
    guidingQuestions: [
      {
        question: '¿Qué principio de Wertsch y qué tipo de FPS se ponen en juego?',
        modelAnalysis:
          'Opera el principio de descontextualización de los instrumentos de mediación (independización de los signos respecto del entorno perceptivo inmediato) propio de la historia sociocultural y de las FPS avanzadas adquiridas en la escolarización formal.',
        authorLens: 'James V. Wertsch',
      },
    ],
    keyConcepts: ['Descontextualización', 'Historia sociocultural', 'FPS avanzadas'],
    relatedAuthors: ['James V. Wertsch'],
  },
  {
    id: 'caso-09-organizacion-equipo-salud',
    moduleId: 'm1-morin',
    title: 'El equipo interdisciplinario: emergencias y constricciones',
    category: 'Organización y cualidades emergentes',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Un equipo integrado por psicóloga, trabajadora social y médica diseña un abordaje integral que ninguna habría ideado sola. Sin embargo, cada profesional debe respetar protocolos comunes y no puede tomar decisiones unilaterales.',
    guidingQuestions: [
      {
        question: '¿Cómo ilustra este caso que el todo es «más» y «menos» que la suma de las partes?',
        modelAnalysis:
          'Es «más» por la cualidad emergente del abordaje integral que no existe en cada disciplina aislada; es «menos» por las constricciones e inhibiciones organizacionales que limitan acciones individuales.',
        authorLens: 'Edgar Morin',
      },
    ],
    keyConcepts: ['Organización', 'Cualidades emergentes', 'Constricciones e inhibiciones'],
    relatedAuthors: ['Edgar Morin'],
  },
  {
    id: 'caso-10-programa-vs-estrategia-docente',
    moduleId: 'm1-morin',
    title: 'La clase que se quedó sin luz',
    category: 'Programa vs. estrategia ante la incertidumbre',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Un docente planificó una clase basada en 40 diapositivas. Se corta la electricidad. En vez de suspender o leer las diapositivas en voz alta, reorganiza el aula en semicírculo y propone debatir dos casos cotidianos.',
    guidingQuestions: [
      {
        question: '¿Qué diferencia de Morin se observa en la decisión docente?',
        modelAnalysis:
          'El abandono de un programa mecánico decidido a priori para actuar mediante una estrategia dinámica capaz de aprovechar el imprevisto y trabajar en la incertidumbre.',
        authorLens: 'Edgar Morin',
      },
    ],
    keyConcepts: ['Programa', 'Estrategia', 'Incertidumbre', 'Dialógica orden y desorden'],
    relatedAuthors: ['Edgar Morin'],
  },
  {
    id: 'caso-11-posmodernidad-dogmatismo',
    moduleId: 'm2-chamorro',
    title: 'Certezas instantáneas en redes sociales',
    category: 'Posmodernidad e incertidumbre',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Abrumado por la cantidad de enfoques psicológicos contradictorios en internet, un estudiante decide seguir únicamente a un influencer que promete «la verdad única y definitiva sobre la mente en 60 segundos».',
    guidingQuestions: [
      {
        question: '¿Cómo analiza Chamorro Martín esta reacción frente a la posmodernidad?',
        modelAnalysis:
          'Ante la inmediatez, el cortoplacismo y la descentralización del conocimiento posmoderno, alerta precisamente contra la tentación de suprimir la incertidumbre refugiándose en certezas sin fundamento, dogmatismos o miradas sectarias.',
        authorLens: 'Chamorro Martín',
      },
    ],
    keyConcepts: ['Posmodernidad', 'Incertidumbre', 'Dogmatismo', 'Contexto'],
    relatedAuthors: ['Chamorro Martín', 'Edgar Morin'],
  },
  {
    id: 'caso-12-transformacion-esquemas-tierra',
    moduleId: 'm3-pozo-aprendices',
    title: 'De la Tierra plana a la Tierra esférica',
    category: 'Transformación de conocimientos previos',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Un niño cree inicialmente que la Tierra es plana. Cuando le dicen que es redonda, imagina una «torta redonda y chata» para no abandonar su esquema. Años después reorganiza su noción de gravedad y espacio para concebir una esfera.',
    guidingQuestions: [
      {
        question: '¿Dónde hay construcción estática y dónde construcción dinámica según Pozo?',
        modelAnalysis:
          'Imaginar una torta redonda incorpora el dato nuevo sin modificar el esquema previo (construcción estática / asimilación). Reorganizar gravedad y espacio implica un cambio cualitativo estructural (construcción dinámica / acomodación y reestructuración).',
        authorLens: 'Juan Ignacio Pozo (Cap. 2)',
      },
    ],
    keyConcepts: ['Construcción estática', 'Construcción dinámica', 'Asimilación', 'Reestructuración'],
    relatedAuthors: ['Juan Ignacio Pozo'],
  },
  {
    id: 'caso-13-equipotencialidad-conductista',
    moduleId: 'm3-pozo-aprendices',
    title: 'Premios idénticos para cualquier aprendizaje',
    category: 'Aprendizaje escolar y asociacionismo',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Un programa educativo propone aplicar exactamente el mismo sistema de puntos y repetición mecánica para enseñar a multiplicar, redactar filosofía y resolver dilemas éticos, asumiendo que todo se aprende bajo las mismas leyes universales.',
    guidingQuestions: [
      {
        question: '¿Qué principio del núcleo asociacionista está presupuesto aquí?',
        modelAnalysis:
          'El principio de equipotencialidad: asume que las leyes del aprendizaje asociativo son universales e idénticas en todas las tareas, personas y especies.',
        authorLens: 'Juan Ignacio Pozo (Cap. 2)',
      },
    ],
    keyConcepts: ['Principio de equipotencialidad', 'Teoría de la copia', 'Asociacionismo'],
    relatedAuthors: ['Juan Ignacio Pozo'],
  },
  {
    id: 'caso-14-cronometria-mental',
    moduleId: 'm4-pozo-cognitivas',
    title: 'Sumar milisegundos para explicar la mente',
    category: 'Metáfora computacional',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Un experimento mide cuántos milisegundos tarda un sujeto en detectar una letra, luego en clasificarla y finalmente en apretar un botón, asumiendo que la mente ejecuta cada paso en fila de forma independiente.',
    guidingQuestions: [
      {
        question: '¿Qué supuestos de la metáfora computacional respaldan ese diseño?',
        modelAnalysis:
          'El procesamiento serial y aditivo (base de la cronometría mental) y la descomposición recursiva en unidades discretas, propios de la tradición mecanicista/elementista.',
        authorLens: 'Juan Ignacio Pozo (Cap. 3)',
      },
    ],
    keyConcepts: ['Procesamiento serial y aditivo', 'Cronometría mental', 'Descomposición recursiva'],
    relatedAuthors: ['Juan Ignacio Pozo'],
  },
  {
    id: 'caso-15-debate-sovietico-1920',
    moduleId: 'm5-colombo',
    title: 'Dos polos irreconciliables en la URSS de 1920',
    category: 'Contexto histórico-científico',
    isRealCase: true,
    sourceType: 'caso_documentado',
    provenance:
      'Debate histórico de la psicología soviética en la década de 1920 expuesto por María Elena Colombo (PDF pág. 5).',
    limits:
      'Resumen contextual del apunte centrado en Chelpanov vs. Bechterev, Pavlov y Kornilov y la respuesta de Vygotsky.',
    scenario:
      'Mientras un grupo defiende el estudio introspectivo de la conciencia separada del mundo material (Chelpanov), otro reduce toda la vida psíquica a cadenas de reflejos fisiológicos (Bechterev, Pavlov, Kornilov).',
    guidingQuestions: [
      {
        question: '¿Cómo supera Vygotsky esta disyunción?',
        modelAnalysis:
          'Fundando una psicología basada en el materialismo dialéctico marxista, donde la actividad mediada por instrumentos culturales explica la emergencia de las funciones psicológicas superiores sin idealismo ni mecanicismo.',
        authorLens: 'María Elena Colombo',
      },
    ],
    keyConcepts: ['Materialismo dialéctico', 'Idealismo introspeccionista', 'Reflexología'],
    relatedAuthors: ['María Elena Colombo', 'Lev Vygotsky'],
  },
  {
    id: 'caso-16-herramienta-vs-signo-cocina',
    moduleId: 'm5-colombo',
    title: 'La cuchara y la receta escrita',
    category: 'Mediación cultural',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Para preparar una comida compleja, Diego utiliza una batidora para mezclar los ingredientes y consulta una lista escrita de pasos para no olvidar el orden ni las cantidades.',
    guidingQuestions: [
      {
        question: 'Clasificá ambos mediadores culturales según Colombo/Vygotsky.',
        modelAnalysis:
          'La batidora es una herramienta (orientada externamente para transformar el objeto físico). La receta escrita funciona como signo (instrumento semiótico orientado internamente para regular su propia memoria y conducta).',
        authorLens: 'María Elena Colombo',
      },
    ],
    keyConcepts: ['Herramientas', 'Signos', 'Actividad mediada'],
    relatedAuthors: ['María Elena Colombo', 'Lev Vygotsky'],
  },
  {
    id: 'caso-17-anomalia-sin-crisis',
    moduleId: 'm6-klimovsky-kuhn',
    title: 'Un hallazgo anómalo que no derrumba la teoría',
    category: 'Paradigmas científicos',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'En una disciplina consolidada aparece un resultado experimental inesperado. Los investigadores revisan el calibrado, proponen una hipótesis auxiliar y continúan investigando bajo el mismo marco.',
    guidingQuestions: [
      {
        question: '¿Por qué este episodio sigue dentro de la ciencia normal?',
        modelAnalysis:
          'Porque no toda anomalía genera automáticamente una crisis ni una revolución científica: la ciencia normal absorbe o posterga anomalías aisladas mientras se mantiene la confianza en la matriz disciplinar.',
        authorLens: 'Gregorio Klimovsky / Thomas Kuhn',
      },
    ],
    keyConcepts: ['Ciencia normal', 'Anomalía', 'Crisis científica'],
    relatedAuthors: ['Gregorio Klimovsky', 'Thomas Kuhn'],
  },
  {
    id: 'caso-18-kuhn-fuerte-dialogo-escuelas',
    moduleId: 'm6-klimovsky-kuhn',
    title: '¿Imposible debatir entre paradigmas?',
    category: 'Paradigmas e inconmensurabilidad',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'En un congreso, un expositor afirma que dos paradigmas psicológicos son absolutamente incomparables y que elegir uno u otro depende únicamente de modas sociales sin ningún criterio racional u objetivo.',
    guidingQuestions: [
      {
        question: '¿Con qué lectura de Kuhn identificada por Klimovsky coincide esa postura?',
        modelAnalysis:
          'Con el «Kuhn fuerte»: formulación sociológico-epistemológica radical que defiende la inconmensurabilidad absoluta y cuestiona la existencia de criterios racionales objetivos.',
        authorLens: 'Gregorio Klimovsky',
      },
    ],
    keyConcepts: ['Kuhn fuerte', 'Kuhn débil', 'Inconmensurabilidad'],
    relatedAuthors: ['Gregorio Klimovsky', 'Thomas Kuhn'],
  },
  {
    id: 'caso-19-microgenesis-laboratorio',
    moduleId: 'm7-wertsch',
    title: 'Cambiar de estrategia en quince minutos',
    category: 'Cambios cualitativos y dominios genéticos',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Durante una sesión de evaluación de 15 minutos, un niño pasa de clasificar tarjetas al azar por color a descubrir un criterio conceptual oculto que transforma su manera de resolver toda la serie.',
    guidingQuestions: [
      {
        question: '¿Qué dominio genético de Wertsch estudia este fenómeno?',
        modelAnalysis:
          'La microgénesis: formación a corto plazo de un proceso psicológico determinado, observado en laboratorios o actos puntuales.',
        authorLens: 'James V. Wertsch',
      },
    ],
    keyConcepts: ['Microgénesis', 'Saltos cualitativos', 'Método genético'],
    relatedAuthors: ['James V. Wertsch'],
  },
  {
    id: 'caso-20-fps-rudimentarias-vs-avanzadas',
    moduleId: 'm7-wertsch',
    title: 'Hablar en casa vs. argumentar por escrito',
    category: 'Desarrollo del lenguaje y escolarización',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Un niño de 6 años conversa fluidamente con su familia sobre su día, pero recién al ingresar a la escuela primaria comienza a apropiarse de la escritura alfabética y de definiciones científicas sistemáticas.',
    guidingQuestions: [
      {
        question: '¿Cómo clasifica Wertsch ambas capacidades?',
        modelAnalysis:
          'Ambas son Funciones Psicológicas Superiores (origen social, control voluntario y mediación semiótica): el habla oral cotidiana es una FPS rudimentaria; la lectoescritura y los conceptos científicos son FPS avanzadas adquiridas en escolarización formal.',
        authorLens: 'James V. Wertsch',
      },
    ],
    keyConcepts: ['FPS rudimentarias', 'FPS avanzadas', 'FPE'],
    relatedAuthors: ['James V. Wertsch'],
  },
  {
    id: 'caso-21-hologramatico-cultura-universitaria',
    moduleId: 'm8-relaciones',
    title: 'El lenguaje académico que nos habita',
    category: 'Influencia del contexto social',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Al terminar su primer año de Psicología, Julieta nota que ya no usa palabras como «paradigma» o «esquema» solo para rendir exámenes: empezó a pensar sus propios problemas cotidianos con esos conceptos compartidos por su comunidad académica.',
    guidingQuestions: [
      {
        question: '¿Cómo se integra este caso desde el Eje Socio-Histórico y Cultural?',
        modelAnalysis:
          'Ilustra la interiorización de signos culturales (Vygotsky/Colombo/Wertsch) y dialoga con el Principio Hologramático de Morin (la cultura y el lenguaje de la comunidad se inscriben en el individuo) y el diseño cultural del aprendizaje (Pozo/Chamorro).',
        authorLens: 'Eje 3 — Socio-Histórico y Cultural',
      },
    ],
    keyConcepts: ['Principio hologramático', 'Interiorización', 'Diseño cultural'],
    relatedAuthors: ['Edgar Morin', 'Lev Vygotsky', 'Juan Ignacio Pozo', 'Chamorro Martín'],
  },
  {
    id: 'caso-22-dunlosky-tecnicas-estudio',
    moduleId: 'm3-pozo-aprendices',
    title: 'Releer subrayados vs. práctica de recuperación espaciada',
    category: 'Ciencias del aprendizaje (estudio documentado)',
    isRealCase: true,
    sourceType: 'caso_documentado',
    provenance:
      'Revisión empírica de Dunlosky, Rawson, Marsh, Nathan & Willingham (2013), Psychological Science in the Public Interest, 14(1), 4–58.',
    limits:
      'Ninguna técnica garantiza por sí sola el aprendizaje en todos los contextos; el estudio reporta niveles relativos de utilidad (alta, moderada, baja), no garantías absolutas.',
    scenario:
      'La mayoría de los estudiantes prefieren releer y subrayar porque produce una sensación rápida de familiaridad, aunque las evaluaciones empíricas muestran mayor utilidad general en la práctica de recuperación (practice testing) y la práctica distribuida/espaciada.',
    guidingQuestions: [
      {
        question: '¿Cómo dialoga esta evidencia con Pozo y Chamorro Martín?',
        modelAnalysis:
          'Releer pasivamente refuerza solo familiaridad superficial, mientras que la recuperación activa, la autoexplicación y la elaboración favorecen reorganizar esquemas y pasar a una cultura de la comprensión.',
        authorLens: 'Pozo / Chamorro / Dunlosky et al. (2013)',
      },
    ],
    keyConcepts: ['Recuperación activa', 'Repetición espaciada', 'Reestructuración'],
    relatedAuthors: ['Juan Ignacio Pozo', 'Chamorro Martín'],
  },
  {
    id: 'caso-23-maquina-viva-renovacion',
    moduleId: 'm1-morin',
    title: 'La bicicleta rota frente al organismo que cicatriza',
    category: 'Sistemas vivos vs. artificiales',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Si se fisura una pieza metálica de una bicicleta, la bicicleta no se repara sola y se degrada cada vez más. En cambio, cuando una persona sufre un corte, sus células se renuevan y reconstruyen el tejido.',
    guidingQuestions: [
      {
        question: '¿Qué contraste de Morin ilustra esta comparación?',
        modelAnalysis:
          'Máquina trivial artificial (piezas confiables que se degradan desde que funciona, no tolera desorden) vs. máquina viva o auto-eco-organización (elementos poco fiables que rejuvenecen por renovación constante bajo el principio de Heráclito: «vivir de muerte, morir de vida»).',
        authorLens: 'Edgar Morin',
      },
    ],
    keyConcepts: ['Máquina trivial', 'Máquina viva', 'Auto-eco-organización', 'Heráclito'],
    relatedAuthors: ['Edgar Morin'],
  },
  {
    id: 'caso-24-meta-punto-vista-sesgo',
    moduleId: 'm1-morin',
    title: 'Revisar los propios prejuicios teóricos',
    category: 'Autocrítica y epistemología',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Un estudiante descarta el capítulo de empirismo sin leerlo porque «ya sabe que está mal». Al notar su propia reacción automática, decide leerlo con atención para distinguir qué aportes siguen vigentes en la integración jerárquica de Pozo.',
    guidingQuestions: [
      {
        question: '¿Qué dos conceptos del programa se articulan en ese giro reflexivo?',
        modelAnalysis:
          'El meta-punto de vista de Morin (vuelta autoobservable y autocrítica del observador sobre sí mismo) y la superación del reduccionismo constructivista en Pozo.',
        authorLens: 'Edgar Morin / Juan Ignacio Pozo',
      },
    ],
    keyConcepts: ['Meta-punto de vista', 'Autoobservación', 'Complementariedad epistemológica'],
    relatedAuthors: ['Edgar Morin', 'Juan Ignacio Pozo'],
  },
  {
    id: 'caso-25-ontogenesis-dos-lineas',
    moduleId: 'm7-wertsch',
    title: 'Maduración biológica y apropiación del lenguaje en la infancia',
    category: 'Ontogénesis y líneas del desarrollo',
    isRealCase: false,
    sourceType: 'caso_hipotetico',
    scenario:
      'Durante los primeros dos años de vida, un bebé desarrolla simultáneamente la maduración de su aparato fonador y corteza cerebral mientras participa en diálogos diarios con su familia que le permiten apropiarse de palabras para pedir y recordar.',
    guidingQuestions: [
      {
        question: '¿Qué dominio genético y qué dos líneas describe Wertsch en este proceso?',
        modelAnalysis:
          'La ontogénesis, caracterizada por el entrecruzamiento simultáneo de la línea natural (maduración biológica, funciones elementales) y la línea cultural (apropiación de signos, funciones superiores).',
        authorLens: 'James V. Wertsch',
      },
    ],
    keyConcepts: ['Ontogénesis', 'Línea natural', 'Línea cultural'],
    relatedAuthors: ['James V. Wertsch'],
  },
];
