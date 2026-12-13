import type { StoryChapter } from '@/types/academic';

export const STORIES: StoryChapter[] = [
  {
    id: 'historia-1-sofia',
    number: 1,
    moduleId: 'm1-morin',
    title: 'El problema de Sofía',
    subtitle: 'Descubrir por qué una sola causa nunca explica todo (Edgar Morin)',
    author: 'Edgar Morin',
    fictionDisclaimer:
      'Ficción educativa original creada para ilustrar el pensamiento complejo. No representa un caso clínico real.',
    relatedConcepts: ['Complejidad', 'Polo empírico', 'Paradigma de la simplicidad', 'Estrategia'],
    scenes: [
      {
        id: 'h1-s1',
        title: 'El parcial desaprobado',
        character: 'sofia',
        emotion: 'pensativa',
        setting: 'Pasillo de la facultad después de recibir las notas',
        narration:
          'Sofía mira su primer parcial de Psicología con frustración. Durmió tres horas, estudió subrayando sin parar y se quedó en blanco en la pregunta de desarrollo.',
        dialogue: [
          { speaker: 'Sofía', text: 'Desaprobé porque tengo mala memoria. No hay otra explicación.' },
          { speaker: 'Valentina', text: '¿Segura que es una sola causa? Contame cómo llegaste a hoy.' },
        ],
        visualHint: 'Sofía sosteniendo su hoja de examen con una nube de factores alrededor.',
      },
      {
        id: 'h1-s2',
        title: 'La trampa de pensar separado',
        character: 'mateo',
        emotion: 'confundido',
        setting: 'Mesa de la biblioteca universitaria',
        narration:
          'Mateo propone una solución rápida: dividir todo y atacar una única pieza aislada.',
        dialogue: [
          { speaker: 'Mateo', text: 'Fácil: repetí el resumen diez veces más y listo. Es un problema de memoria pura.' },
          { speaker: 'Profesora', text: 'Eso suena al paradigma de la simplicidad de Morin: pensamiento disyuntivo y reductor.' },
        ],
        visualHint: 'Cajas separadas vs. una red iluminada de nodos interconectados.',
        choicePrompt: '¿Qué le responderías a Mateo desde el pensamiento complejo?',
        choices: [
          {
            label: 'Tiene razón: si repetimos una sola variable se resuelve todo.',
            feedback: 'Eso reduce el todo a una parte aislada (pensamiento reductor). Mirá cómo se retroalimentan sueño, ansiedad y técnica.',
            isOptimal: false,
          },
          {
            label: 'El sueño, la ansiedad, la técnica de estudio y los conocimientos previos se retroalimentan entre sí.',
            feedback: '¡Exacto! Eso expresa el polo empírico de la complejidad: acciones, interacciones y retroacciones.',
            isOptimal: true,
          },
        ],
      },
      {
        id: 'h1-s3',
        title: 'El efecto mariposa del estudio',
        character: 'valentina',
        emotion: 'entusiasmada',
        setting: 'Pizarrón de la sala de estudio',
        narration:
          'Valentina dibuja flechas en dos direcciones: dormir poco aumentó la ansiedad, la ansiedad bloqueó la recuperación de ideas y releer pasivamente no entrenó la relación entre autores.',
        dialogue: [
          { speaker: 'Valentina', text: 'Fijate: no es una línea recta, es un enmarañamiento de retroacciones.' },
          { speaker: 'Sofía', text: 'Ahora entiendo la frase de Pascal que cita Morin: no puedo entender una parte sin el todo.' },
        ],
        visualHint: 'Red de 5 nodos (sueño, ansiedad, técnica, saberes previos, consigna) con flechas bidireccionales.',
      },
      {
        id: 'h1-s4',
        title: 'De programa rígido a estrategia',
        character: 'profesora',
        emotion: 'calma',
        setting: 'Sala de estudio al atardecer',
        narration:
          'La profesora ayuda a Sofía a pasar de un cronograma rígido a priori a una estrategia viva.',
        dialogue: [
          { speaker: 'Profesora', text: 'Un programa sirve si nada cambia. Una estrategia se ajusta a los imprevistos y a tus errores reales.' },
          { speaker: 'Sofía', text: 'Y además necesito autoobservar cómo estudio: un meta-punto de vista sobre mí misma.' },
        ],
        visualHint: 'Sofía trazando un mapa flexible con rutas alternativas ante imprevistos.',
      },
    ],
    theoreticalExplanation:
      'Edgar Morin señala que la complejidad no es una explicación sino el reconocimiento de un tejido de acciones, interacciones, retroacciones e incertidumbre. Frente al paradigma de la simplicidad (disyuntivo y reductor), pensar complejamente implica captar el polo empírico (interconexión), pasar del programa rígido a la estrategia flexible y ejercer un meta-punto de vista autocrítico.',
    examQuestion: {
      prompt: '¿Por qué reducir un problema educativo a una sola causa responde al paradigma de la simplicidad y cómo lo aborda Morin?',
      modelAnswer:
        'Porque el paradigma de la simplicidad impone un pensamiento disyuntivo y reductor que aísla variables. Morin propone el pensamiento complejo, atendiendo a las interacciones, retroacciones, incertidumbre y a estrategias adaptativas con meta-punto de vista.',
    },
  },
  {
    id: 'historia-2-mateo',
    number: 2,
    moduleId: 'm3-pozo-aprendices',
    title: 'Memorizar no siempre es comprender',
    subtitle: 'Asociación y reestructuración en acción (Pozo y Chamorro Martín)',
    author: 'Juan Ignacio Pozo / Chamorro Martín',
    fictionDisclaimer:
      'Ficción educativa original para diferenciar acumulación asociativa y reestructuración constructiva.',
    relatedConcepts: ['Asociación', 'Reestructuración', 'Integración jerárquica', 'Cultura de la comprensión'],
    scenes: [
      {
        id: 'h2-s1',
        title: 'El recitado perfecto',
        character: 'mateo',
        emotion: 'entusiasmada',
        setting: 'Cafetería de la universidad',
        narration:
          'Mateo recita de corrido la definición de constructivismo sin saltearse una sola coma.',
        dialogue: [
          { speaker: 'Mateo', text: '¡Lo sé de memoria! Seguro me saco diez.' },
          { speaker: 'Valentina', text: 'Probemos algo: si un profe te da un caso nuevo del aula, ¿cómo lo analizás?' },
        ],
        visualHint: 'Mateo sosteniendo tarjetas con frases textuales repetidas.',
      },
      {
        id: 'h2-s2',
        title: 'El bloqueo ante un ejemplo nuevo',
        character: 'mateo',
        emotion: 'confundido',
        setting: 'Cafetería de la universidad',
        narration:
          'Valentina le presenta una situación donde un niño cambia su idea sobre los animales al descubrir que las ballenas son mamíferos. Mateo no sabe si eso es asimilación o reestructuración.',
        dialogue: [
          { speaker: 'Mateo', text: '¡Esa frase no estaba en el apunte! No me la acuerdo.' },
          { speaker: 'Profesora', text: 'Acumulaste datos por repetición (proceso asociativo), pero todavía no reorganizaste tus esquemas.' },
        ],
        visualHint: 'Piezas sueltas acumuladas frente a un mapa mental reorganizado.',
        choicePrompt: '¿Significa esto que memorizar datos básicos no sirve para nada según Pozo?',
        choices: [
          {
            label: 'Sí, Pozo propone eliminar todo aprendizaje asociativo.',
            feedback: '¡Ojo! Pozo rechaza también el reduccionismo constructivista. Sin acumulación de información no habría base para reestructurar.',
            isOptimal: false,
          },
          {
            label: 'No: asociación y reestructuración se integran jerárquicamente; acumular es la base para reorganizar.',
            feedback: '¡Correcto! Esa es la tesis central de la integración jerárquica de Pozo («Asociar y Construir»).',
            isOptimal: true,
          },
        ],
      },
      {
        id: 'h2-s3',
        title: 'El mapa de Borges',
        character: 'valentina',
        emotion: 'reflexiva',
        setting: 'Biblioteca',
        narration:
          'Valentina compara los apuntes de Mateo con la metáfora del mapa de Borges.',
        dialogue: [
          { speaker: 'Valentina', text: 'Si copiás el apunte palabra por palabra en tu cabeza, es como un mapa tamaño real: inútil para orientarte.' },
          { speaker: 'Mateo', text: 'Claro, construir un modelo propio me permite interpretar casos nuevos.' },
        ],
        visualHint: 'Un mapa esquemático claro contrastado con un rollo gigante inmanejable.',
      },
      {
        id: 'h2-s4',
        title: 'Hacia la cultura de la comprensión',
        character: 'profesora',
        emotion: 'calma',
        setting: 'Aula universitaria',
        narration:
          'Mateo conecta los términos que ya memorizó con ejemplos propios y comparaciones entre autores.',
        dialogue: [
          { speaker: 'Profesora', text: 'Acabás de pasar de la construcción estática a la dinámica y de reproducir saberes a una cultura de la comprensión.' },
          { speaker: 'Mateo', text: 'Lo que memoricé no se perdió: ahora es la base de mi comprensión.' },
        ],
        visualHint: 'Pirámide jerárquica: base asociativa sosteniendo la reestructuración constructiva.',
      },
    ],
    theoreticalExplanation:
      'Juan Ignacio Pozo demuestra que el aprendizaje humano integra jerárquicamente procesos asociativos (cíclicos, reversibles, acumulativos) en la base de procesos constructivos (evolutivos, irreversibles, cualitativos). Como destaca Chamorro Martín, esto exige superar la mera reproducción para avanzar hacia una cultura de la comprensión.',
    examQuestion: {
      prompt: 'Diferencie aprendizaje asociativo y aprendizaje por reestructuración en Pozo y explique por qué no son excluyentes.',
      modelAnswer:
        'Los procesos asociativos son cíclicos, reversibles y acumulativos (estabilidad rutinaria), mientras los constructivos son evolutivos, irreversibles y cualitativos (reorganización de esquemas). En la integración jerárquica de Pozo no se excluyen: sin acumulación de información no podría haber reestructuración.',
    },
  },
  {
    id: 'historia-3-habitacion',
    number: 3,
    moduleId: 'm4-pozo-cognitivas',
    title: 'La habitación misteriosa',
    subtitle: 'Manipular símbolos sin entender: la Habitación China de Searle (Pozo, Cap. 3)',
    author: 'Juan Ignacio Pozo / John Searle',
    fictionDisclaimer:
      'Recreación narrativa educativa del experimento mental filosófico de John Searle (1980). Aclaración: NO fue un experimento psicológico empírico.',
    relatedConcepts: ['Sintaxis vs. Semántica', 'Paradoja del significado', 'Asociacionismo computacional', 'Habitación China'],
    scenes: [
      {
        id: 'h3-s1',
        title: 'Un desafío en clase',
        character: 'profesora',
        emotion: 'reflexiva',
        setting: 'Seminario de Psicología Cognitiva',
        narration:
          'La profesora propone dramatizar el célebre experimento mental filosófico de John Searle para entender la crítica de Pozo al Procesamiento de Información.',
        dialogue: [
          { speaker: 'Profesora', text: 'Sofía, imaginá que estás en una sala cerrada sin saber una palabra de chino, pero con un manual gigante de reglas.' },
          { speaker: 'Sofía', text: '¿Y qué tengo que hacer con ese manual?' },
        ],
        visualHint: 'Una habitación con una ranura de entrada (Input), un manual de reglas y una ranura de salida (Output).',
      },
      {
        id: 'h3-s2',
        title: 'Reglas formales sin significado',
        character: 'sofia',
        emotion: 'sorprendida',
        setting: 'Interior imaginario de la Habitación China',
        narration:
          'Por la ranura entra una tarjeta con caracteres desconocidos. Sofía busca la forma en el manual: «Si entra el símbolo 龍, devolvé el símbolo 水». Ella obedece con precisión.',
        dialogue: [
          { speaker: 'Sofía', text: '¡Afuera creen que hablo chino perfecto! Pero yo no tengo idea de qué acabo de responder.' },
          { speaker: 'Mateo', text: 'Seguiste reglas sintácticas formales sin acceder jamás a la semántica.' },
        ],
        visualHint: 'Tarjetas con símbolos emparejadas por forma geométrica sin traducción.',
        choicePrompt: '¿Qué demuestra exactamente este experimento mental en el análisis de Pozo?',
        choices: [
          {
            label: 'Que la mera manipulación sintáctica de símbolos no genera comprensión semántica real.',
            feedback: '¡Exacto! Eso expone la «paradoja del significado» del Procesamiento de Información.',
            isOptimal: true,
          },
          {
            label: 'Que un experimento empírico en China demostró que las personas no pueden aprender idiomas.',
            feedback: 'Incorrecto: es un experimento mental filosófico de Searle (1980), no un estudio empírico sobre aprendizaje de idiomas.',
            isOptimal: false,
          },
        ],
      },
      {
        id: 'h3-s3',
        title: 'La salida radical de Fodor',
        character: 'valentina',
        emotion: 'pensativa',
        setting: 'Aula universitaria',
        narration:
          'Valentina pregunta qué pasa si una teoría computacional intenta explicar cómo nacen conceptos nuevos solo combinando reglas sintácticas.',
        dialogue: [
          { speaker: 'Valentina', text: 'Si la sintaxis nunca crea significados nuevos, ¿de dónde salen los conceptos?' },
          { speaker: 'Profesora', text: 'Por eso Fodor concluye que el aprendizaje conceptual es imposible y postula innatismo semántico radical con módulos autónomos.' },
        ],
        visualHint: 'Módulos cerrados e inmodificables etiquetados con conceptos primitivos innatos.',
      },
      {
        id: 'h3-s4',
        title: 'Asociacionismo computacional',
        character: 'profesora',
        emotion: 'calma',
        setting: 'Cierre del seminario',
        narration:
          'El grupo comprende por qué Pozo ubica al Procesamiento de Información dentro de la tradición mecanicista.',
        dialogue: [
          { speaker: 'Sofía', text: 'Entonces en 1956 cambiaron E-R por Input-Output, pero conservaron la metateoría asociacionista.' },
          { speaker: 'Profesora', text: 'Exacto: Pozo lo llama asociacionismo computacional.' },
        ],
        visualHint: 'Diagrama E-R transformándose en Input → [Cajitas mediacionales] → Output.',
      },
    ],
    theoreticalExplanation:
      'En el Capítulo 3 de Teorías cognitivas del aprendizaje, Pozo muestra que el Procesamiento de Información cae en la paradoja del significado: supone representaciones con semántica, pero opera mediante procesos puramente sintácticos. El experimento mental de la Habitación China (Searle) evidencia que manipular símbolos según reglas formales no produce comprensión real.',
    examQuestion: {
      prompt: 'Explique la paradoja del significado y el rol de la Habitación China de Searle en la crítica de Pozo al Procesamiento de Información.',
      modelAnswer:
        'La paradoja consiste en afirmar que las representaciones poseen semántica cuando todos los procesos postulados son exclusivamente sintácticos. El experimento mental de Searle demuestra que manipular símbolos mediante reglas formales no produce comprensión real, evidenciando los límites del asociacionismo computacional.',
    },
  },
  {
    id: 'historia-4-senalar',
    number: 4,
    moduleId: 'm5-colombo',
    title: 'Aprender a señalar',
    subtitle: 'Cómo un movimiento hacia un objeto se vuelve un signo social (Colombo / Vygotsky)',
    author: 'María Elena Colombo / Lev Vygotsky',
    fictionDisclaimer:
      'Historieta educativa basada en el clásico análisis vygotskiano del gesto de señalar expuesto por María Elena Colombo.',
    relatedConcepts: ['Doble formación', 'Interiorización', 'Plano interpsicológico', 'Plano intrapsicológico'],
    scenes: [
      {
        id: 'h4-s1',
        title: 'Paso 1: Intento fallido de asimiento',
        character: 'nino_madre',
        emotion: 'pensativa',
        setting: 'Living familiar',
        narration:
          'Un bebé estira su brazo y abre la mano hacia un juguete que está demasiado lejos sobre una mesa. Todavía no está comunicando nada: simplemente intenta agarrar el objeto.',
        dialogue: [
          { speaker: 'Profesora (relatando)', text: 'Al principio es una acción orientada al objeto físico: un intento fallido de asimiento.' },
        ],
        visualHint: 'Bebé estirando la mano hacia un bloque de madera fuera de su alcance.',
      },
      {
        id: 'h4-s2',
        title: 'Paso 2: La interpretación social (plano interpsicológico)',
        character: 'nino_madre',
        emotion: 'entusiasmada',
        setting: 'Living familiar',
        narration:
          'La madre observa el brazo extendido, interpreta ese movimiento como una indicación («quiere el juguete») y se lo acerca nombrándolo.',
        dialogue: [
          { speaker: 'Madre', text: '¡Ah, querés el bloque! Acá tenés.' },
          { speaker: 'Profesora (relatando)', text: 'El gesto adquiere significado social primero para el otro: aparece en el plano interpsicológico.' },
        ],
        visualHint: 'La madre mirando el gesto, conectando visualmente con el juguete y acercándoselo al niño.',
        choicePrompt: '¿En qué plano ocurre por primera vez el significado comunicativo del gesto?',
        choices: [
          {
            label: 'En el plano interpsicológico (en la interacción social con la madre).',
            feedback: '¡Exacto! Cumple la Ley Genética General del Desarrollo Cultural (primero social, luego individual).',
            isOptimal: true,
          },
          {
            label: 'En el plano intrapsicológico desde el nacimiento.',
            feedback: 'No: inicialmente es solo un intento motor fallido; el sentido comunicativo nace primero en el plano social.',
            isOptimal: false,
          },
        ],
      },
      {
        id: 'h4-s3',
        title: 'Paso 3: Reconstrucción interna (interiorización)',
        character: 'nino_madre',
        emotion: 'calma',
        setting: 'Living familiar semanas después',
        narration:
          'Tras repetidas interacciones, el niño conecta su propio movimiento con la respuesta de los adultos. El movimiento cambia incluso físicamente: se estiliza en el dedo índice señalando.',
        dialogue: [
          { speaker: 'Profesora (relatando)', text: 'Ahora el gesto deja de dirigirse al objeto y pasa a dirigirse a la persona: se ha interiorizado.' },
        ],
        visualHint: 'El niño mira a su madre y señala conscientemente con el índice.',
      },
      {
        id: 'h4-s4',
        title: 'De regulación externa a intrasubjetiva',
        character: 'sofia',
        emotion: 'entusiasmada',
        setting: 'Aula universitaria',
        narration:
          'Sofía resume los tres planos de regulación de la conducta presentados por Colombo.',
        dialogue: [
          { speaker: 'Sofía', text: 'Primero manda el estímulo del entorno (externa), luego media el adulto (intersubjetiva) y al interiorizar el signo surge la autorregulación (intrasubjetiva).' },
        ],
        visualHint: 'Tres escalones: Regulación externa → Intersubjetiva → Intrasubjetiva.',
      },
    ],
    theoreticalExplanation:
      'El gesto de señalar ilustra la Ley Genética General del Desarrollo Cultural (doble formación) y la interiorización expuestas por María Elena Colombo: nace como intento fallido de asimiento (plano objetivo), la madre lo dota de sentido comunicativo (plano interpsicológico) y el niño lo reconstruye internamente como gesto voluntario de señalamiento (plano intrapsicológico).',
    examQuestion: {
      prompt: 'Explique paso a paso el desarrollo del gesto de señalar y qué ley vygotskiana ilustra.',
      modelAnswer:
        'Ilustra la Ley Genética General del Desarrollo Cultural (doble formación): nace como intento fallido de alcanzar un objeto (asimiento); el adulto lo interpreta como indicación (plano interpsicológico); finalmente el niño interioriza esa relación y lo convierte en un gesto consciente de señalamiento (plano intrapsicológico).',
    },
  },
  {
    id: 'historia-5-anteojos',
    number: 5,
    moduleId: 'm6-klimovsky-kuhn',
    title: 'Los anteojos de la ciencia',
    subtitle: 'Paradigmas, anomalías, crisis y revoluciones (Klimovsky / Kuhn)',
    author: 'Gregorio Klimovsky / Thomas Kuhn',
    fictionDisclaimer:
      'Ficción educativa original para visualizar la invisibilidad del paradigma y el cambio científico.',
    relatedConcepts: ['Paradigma', 'Ciencia normal', 'Invisibilidad del paradigma', 'Anomalía', 'Crisis', 'Kuhn débil y fuerte'],
    scenes: [
      {
        id: 'h5-s1',
        title: 'Un laboratorio en calma',
        character: 'cientificos',
        emotion: 'calma',
        setting: 'Observatorio científico ficticio',
        narration:
          'Un equipo de investigadores trabaja confiado bajo una matriz disciplinar compartida. Todos resuelven rompecabezas técnicos sin cuestionar las reglas de base.',
        dialogue: [
          { speaker: 'Investigadora A', text: 'Nuestro marco explica todo con claridad. Solo faltan ajustar unos decimales.' },
          { speaker: 'Profesora', text: 'Están en ciencia normal: el paradigma actúa como unos anteojos invisibles.' },
        ],
        visualHint: 'Científicos usando anteojos de color azul mirando datos ordenados.',
      },
      {
        id: 'h5-s2',
        title: 'Aparece la primera anomalía',
        character: 'cientificos',
        emotion: 'sorprendida',
        setting: 'Observatorio científico',
        narration:
          'Un dato persistente no encaja con las predicciones del paradigma. El equipo intenta reajustar los instrumentos, pero el problema reaparece.',
        dialogue: [
          { speaker: 'Investigador B', text: '¿Ya tiramos el paradigma a la basura por este único dato?' },
        ],
        visualHint: 'Un dato rojo brillante rompiendo la grilla azul.',
        choicePrompt: 'Según Kuhn y Klimovsky, ¿toda anomalía provoca inmediatamente una revolución científica?',
        choices: [
          {
            label: 'No: una anomalía aislada puede archivarse o investigarse; hace falta acumulación de anomalías graves para desatar una crisis.',
            feedback: '¡Muy bien! Solo la acumulación de anomalías graves quiebra la confianza comunitaria y abre una crisis.',
            isOptimal: true,
          },
          {
            label: 'Sí: apenas aparece una anomalía, la ciencia cambia de paradigma ese mismo día.',
            feedback: 'Incorrecto: la ciencia normal tolera anomalías aisladas antes de entrar en crisis.',
            isOptimal: false,
          },
        ],
      },
      {
        id: 'h5-s3',
        title: 'Crisis y cambio de anteojos',
        character: 'cientificos',
        emotion: 'pensativa',
        setting: 'Congreso científico en debate',
        narration:
          'Al acumularse varias anomalías graves, estalla la crisis: vuelven los debates filosóficos y surge un paradigma rival. Parte de la comunidad experimenta una «conversión» al nuevo marco.',
        dialogue: [
          { speaker: 'Valentina', text: 'Al cambiar de paradigma cambian hasta los problemas considerados legítimos.' },
        ],
        visualHint: 'Transición de anteojos azules a anteojos violetas revelando patrones nuevos.',
      },
      {
        id: 'h5-s4',
        title: 'Kuhn débil vs. Kuhn fuerte',
        character: 'profesora',
        emotion: 'reflexiva',
        setting: 'Aula universitaria',
        narration:
          'La profesora cierra aclarando la distinción clave que introduce Gregorio Klimovsky.',
        dialogue: [
          { speaker: 'Profesora', text: 'Klimovsky llama «Kuhn débil» a esta descripción histórico-metodológica de fases, y «Kuhn fuerte» a la tesis radical de inconmensurabilidad absoluta que duda de criterios racionales objetivos.' },
        ],
        visualHint: 'Balanza comparando «Kuhn débil (histórico-metodológico)» y «Kuhn fuerte (inconmensurabilidad absoluta)».',
      },
    ],
    theoreticalExplanation:
      'Klimovsky expone la dinámica kuhniana: paradigma invisible en ciencia normal → anomalías persistentes → crisis por acumulación de anomalías graves → revolución científica por conversión. Además, distingue metodológicamente entre «Kuhn débil» y «Kuhn fuerte».',
    examQuestion: {
      prompt: '¿Qué significa la invisibilidad del paradigma y cuál es la diferencia entre Kuhn débil y Kuhn fuerte en Klimovsky?',
      modelAnswer:
        'Durante la ciencia normal el paradigma funciona como un par de anteojos a través de los cuales los científicos ven el mundo sin examinar el marco mismo. Klimovsky distingue Kuhn débil (sucesión histórico-metodológica aceptada) de Kuhn fuerte (inconmensurabilidad absoluta y cuestionamiento de criterios racionales objetivos).',
    },
  },
  {
    id: 'historia-6-tarea',
    number: 6,
    moduleId: 'm7-wertsch',
    title: 'La tarea imposible',
    subtitle: 'Descubrir la Zona de Desarrollo Próximo con ayudas progresivas (Wertsch / Vygotsky)',
    author: 'James V. Wertsch / Lev Vygotsky',
    fictionDisclaimer:
      'Ficción educativa original para experimentar la distancia entre desarrollo real y desarrollo potencial.',
    relatedConcepts: ['Zona de Desarrollo Próximo', 'Nivel de desarrollo real', 'Nivel de desarrollo potencial', 'Mediación social'],
    scenes: [
      {
        id: 'h6-s1',
        title: 'El muro inicial',
        character: 'sofia',
        emotion: 'confundido',
        setting: 'Escritorio de estudio',
        narration:
          'Sofía intenta resolver sola una consigna integradora: comparar a Morin, Pozo y Vygotsky en una misma respuesta. Se queda trabada en el primer renglón.',
        dialogue: [
          { speaker: 'Sofía', text: 'Sola todavía no me sale. Eso significa que no sé nada.' },
          { speaker: 'Valentina', text: 'No: solo marca tu nivel de desarrollo real hoy. Probemos juntas.' },
        ],
        visualHint: 'Sofía frente a una hoja en blanco con tres libros abiertos.',
      },
      {
        id: 'h6-s2',
        title: 'Mediación social progresiva',
        character: 'valentina',
        emotion: 'calma',
        setting: 'Mesa de estudio compartida',
        narration:
          'Valentina no le escribe la respuesta: le ofrece pistas graduadas. Primero pregunta qué tienen en común los tres frente al reduccionismo.',
        dialogue: [
          { speaker: 'Valentina', text: '¿Qué critican los tres cuando hablan de explicar la mente en pedacitos sueltos?' },
          { speaker: 'Sofía', text: '¡El reduccionismo! Morin lo llama simplicidad, Pozo elementismo mecanicista y Vygotsky rechaza reducir todo a estímulos y respuestas.' },
        ],
        visualHint: 'Puente iluminado conectando el nivel actual de Sofía con el objetivo asistido.',
        choicePrompt: '¿Qué está operando cuando Sofía resuelve la consigna gracias a las preguntas guía de Valentina?',
        choices: [
          {
            label: 'La Zona de Desarrollo Próximo (distancia entre nivel real y nivel potencial con mediación social).',
            feedback: '¡Exacto! Las funciones en maduración («brotes» o «flores») se activan mediante colaboración con pares más capaces.',
            isOptimal: true,
          },
          {
            label: 'Un proceso puramente biológico de la línea natural.',
            feedback: 'No: se trata de mediación social y semiótica (línea cultural y ZDP).',
            isOptimal: false,
          },
        ],
      },
      {
        id: 'h6-s3',
        title: 'Menos ayuda, más autonomía',
        character: 'sofia',
        emotion: 'entusiasmada',
        setting: 'Mesa de estudio',
        narration:
          'En la segunda pregunta integradora, Sofía ya solo necesita recordar el esquema de preguntas guía por sí misma y redacta la respuesta completa.',
        dialogue: [
          { speaker: 'Sofía', text: '¡Ahora sí pude sola! Lo que ayer hice con tu ayuda hoy ya me sale de forma independiente.' },
        ],
        visualHint: 'El puente asistido se integra dentro del esquema propio de Sofía.',
      },
      {
        id: 'h6-s4',
        title: 'La buena instrucción se adelanta al desarrollo',
        character: 'profesora',
        emotion: 'calma',
        setting: 'Aula universitaria',
        narration:
          'La profesora cierra conectando la escena con Wertsch: la instrucción eficaz no espera pasivamente al desarrollo real, sino que trabaja en la ZDP.',
        dialogue: [
          { speaker: 'Profesora', text: 'La ZDP muestra las funciones en estado de maduración —los «brotes» o «flores» del desarrollo— que la buena enseñanza despierta.' },
        ],
        visualHint: 'Gráfico con tres zonas: Nivel real → ZDP (con guía) → Nuevo nivel real.',
      },
    ],
    theoreticalExplanation:
      'Wertsch define la Zona de Desarrollo Próximo (ZDP) como la distancia entre el nivel de desarrollo real (resolución independiente) y el nivel de desarrollo potencial (resolución bajo guía de adultos o pares más capaces). La instrucción eficaz se sitúa en la ZDP y se adelanta al desarrollo real, despertando procesos latentes.',
    examQuestion: {
      prompt: 'Defina Zona de Desarrollo Próximo (Wertsch/Vygotsky) y explique cómo se relaciona con la instrucción escolar.',
      modelAnswer:
        'Es la distancia entre el nivel de desarrollo real (resolución independiente) y el nivel potencial (con guía de un adulto o pares más capaces). Representa funciones en maduración («brotes» o «flores»): la instrucción eficaz se sitúa en la ZDP y se adelanta al desarrollo real.',
    },
  },
];
