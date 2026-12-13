import type { Concept } from '@/types/academic';

export const M5_COLOMBO_CONCEPTS: Concept[] = [
  {
    id: 'm5-contexto-sovietico',
    moduleId: 'm5-colombo',
    author: 'María Elena Colombo',
    title: 'Contexto de la Psicología Soviética (1920) y Materialismo Dialéctico en Vygotsky',
    pdfReference: 'PDF pág. 5',
    sourceType: 'apunte',
    level1Simple:
      'En la Rusia de los años 20 la psicología estaba partida en dos bandos: los idealistas que solo miraban la conciencia hacia adentro (Chelpanov) y los mecanicistas/reflexólogos que reducían todo a reflejos físicos (Bechterev, Pavlov, Kornilov). Vygotsky buscó superar esa grieta construyendo una psicología histórica y cultural basada en el materialismo dialéctico.',
    level2Academic:
      'María Elena Colombo enmarca la obra de Lev Vygotsky en el debate de la década de 1920 en la URSS entre dos posturas enfrentadas: (1) las posturas idealistas e introspeccionistas, representadas por Chelpanov, y (2) las posturas materialistas mecanicistas y reflexológicas, representadas por Bechterev, Pavlov y Kornilov. Vygotsky busca superar esta disyunción construyendo una psicología científica fundada en el materialismo dialéctico marxista, capaz de estudiar la conciencia humana y las funciones psicológicas superiores sin caer ni en el idealismo subjetivo ni en el reduccionismo mecanicista.',
    level3Examples: [
      {
        context: 'Situación psicológica',
        text: 'Explicar el pensamiento humano solo como «reflejos condicionados» caería en el mecanicismo reflexológico; estudiarlo como un alma separada de la historia y la cultura caería en el idealismo. Vygotsky integra lo material, lo histórico y lo semiótico.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Crítica al pensamiento disyuntivo (Morin)',
        targetConceptId: 'm1-simplicidad-hologramatico',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'relacion_pedagogica',
        explanation:
          'Al igual que Morin supera falsas disyunciones, Vygotsky rechaza elegir entre idealismo sin materia o materialismo mecánico sin conciencia.',
      },
    ],
    level5ExamGuide: {
      question:
        'Describa el debate de la psicología soviética de la década de 1920 según Colombo y explique qué posición adopta Vygotsky para superarlo.',
      shortAnswer:
        'En la URSS de 1920 se enfrentaban el idealismo introspeccionista (Chelpanov) y el materialismo mecanicista/reflexológico (Bechterev, Pavlov, Kornilov). Vygotsky supera esa disyunción fundando una psicología en el materialismo dialéctico marxista.',
      fullAnswer:
        'Según Colombo, en la década de 1920 la psicología soviética atravesaba un debate polarizado entre las corrientes idealistas e introspeccionistas (Chelpanov) y las corrientes materialistas mecanicistas o reflexológicas (Bechterev, Pavlov, Kornilov). Lev Vygotsky rechaza ambos extremos y busca superar esa disyunción elaborando una psicología basada en el materialismo dialéctico marxista, que explica la emergencia de las funciones psicológicas superiores a partir de la actividad mediada histórico-cultural.',
      keyConcepts: [
        'URSS década de 1920',
        'Idealismo / introspeccionismo (Chelpanov)',
        'Materialismo mecanicista / reflexología (Bechterev, Pavlov, Kornilov)',
        'Materialismo dialéctico marxista (Vygotsky)',
      ],
      rubricCriteria: [
        'Identifica correctamente los dos polos y sus representantes.',
        'Explicita el fundamento filosófico elegido por Vygotsky (materialismo dialéctico).',
      ],
      commonMistakes: [
        'Ubicar a Pavlov o Bechterev del lado idealista.',
        'Confundir materialismo mecanicista con materialismo dialéctico.',
      ],
      structureTips: [
        'Presentá la tensión (polo A vs. polo B) y luego la superación dialéctica de Vygotsky.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un compañero afirma que Vygotsky era un psicólogo reflexólogo igual que Pavlov porque ambos trabajaban en la URSS.',
      prompt:
        '¿Por qué es errónea esa afirmación según el texto de Colombo?',
      expectedReasoning:
        'Porque Pavlov representaba el materialismo mecanicista/reflexológico, postura que Vygotsky buscó superar junto con el idealismo de Chelpanov mediante el materialismo dialéctico.',
      distinguishFrom:
        'No confundir materialismo mecanicista (reflejos) con materialismo dialéctico (actividad histórico-cultural mediada).',
      selfCheckPoints: [
        '¿Diferencié reflexología de materialismo dialéctico?',
      ],
    },
    tags: ['psicología soviética', 'Chelpanov', 'Pavlov', 'Bechterev', 'Kornilov', 'materialismo dialéctico'],
  },
  {
    id: 'm5-actividad-mediada',
    moduleId: 'm5-colombo',
    author: 'María Elena Colombo',
    title: 'La Actividad Mediada: Instrumentos culturales (Herramientas y Signos)',
    pdfReference: 'PDF pág. 5',
    sourceType: 'apunte',
    level1Simple:
      'Los seres humanos no actuamos en directo contra el mundo: usamos «puentes» creados por la cultura. Hay dos tipos: las herramientas (como un martillo o una pala), que apuntan hacia afuera para transformar objetos físicos; y los signos (como el lenguaje, los números o un nudo en un pañuelo para acordarte de algo), que apuntan hacia adentro para dirigir y regular nuestra propia conducta y la de los demás.',
    level2Academic:
      'El concepto central de la perspectiva histórico-cultural es la actividad mediada: la actividad cognoscitiva humana está intrínsecamente mediada por instrumentos culturales. Colombo distingue dos clases de mediadores: (1) Herramientas: instrumentos orientados externamente, cuyo fin es modificar y transformar el objeto físico o la naturaleza. (2) Signos: instrumentos semióticos orientados internamente, destinados a autorregular y dominar la propia conducta y la de los demás (por ejemplo, el lenguaje, los sistemas de escritura o cálculo).',
    level3Examples: [
      {
        context: 'Vida cotidiana',
        text: 'Un destornillador es una herramienta (modifica el objeto externo); una lista de tareas o un recordatorio escrito es un signo (regula tu propia atención y memoria internamente).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Contexto universitario',
        text: 'Un cuadro sinóptico o los términos técnicos de una teoría funcionan como signos semióticos que reorganizan y regulan cómo pensás y recordás el material.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Historia sociocultural y descontextualización (Wertsch)',
        targetConceptId: 'm7-dominios-geneticos',
        targetModuleId: 'm7-wertsch',
        author: 'James V. Wertsch',
        relationType: 'influencia_documentada',
        explanation:
          'Wertsch muestra que en la filogénesis predomina el uso de herramientas y en la historia sociocultural la mediación semiótica y su descontextualización.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique el concepto de actividad mediada en Vygotsky (según Colombo) y establezca la diferencia fundamental entre herramientas y signos.',
      shortAnswer:
        'La actividad cognoscitiva humana está mediada por instrumentos culturales: las herramientas se orientan externamente para transformar objetos físicos; los signos son instrumentos semióticos orientados internamente para autorregular y dominar la conducta propia y ajena.',
      fullAnswer:
        'Para la Escuela Histórico-Cultural expuesta por Colombo, la actividad humana no es una respuesta directa al ambiente sino una actividad mediada por instrumentos culturales. Vygotsky diferencia dos tipos de mediadores según su orientación funcional: las herramientas están orientadas externamente y buscan modificar o transformar el objeto físico y la naturaleza; los signos son instrumentos semióticos orientados internamente, cuya función no es alterar el objeto material sino autorregular, controlar y dominar la propia conducta psicológica y la de los demás.',
      keyConcepts: [
        'Actividad mediada',
        'Instrumentos culturales',
        'Herramientas (orientación externa)',
        'Signos (instrumentos semióticos, orientación interna)',
        'Autorregulación de la conducta',
      ],
      rubricCriteria: [
        'Distingue claramente la orientación externa (herramienta) de la interna (signo).',
        'Precisa el objeto de acción de cada uno (naturaleza/objeto físico vs. conducta propia y ajena).',
      ],
      commonMistakes: [
        'Decir que el lenguaje es una herramienta física o que las herramientas regulan la mente directamente.',
      ],
      structureTips: [
        'Usá la oposición «orientados externamente» vs. «orientados internamente» como eje de tu respuesta.',
      ],
    },
    level6Transfer: {
      scenario:
        'Una niña cuenta con los dedos en voz alta para no perderse al sumar, mientras su hermano usa una tijera para recortar cartulina.',
      prompt:
        'Identificá qué mediador usa cada uno y justificá según su orientación funcional.',
      expectedReasoning:
        'La tijera es una herramienta (orientada externamente para modificar el objeto físico cartulina). Contar con los dedos/palabras cumple función de signo (mediador semiótico orientado internamente para regular su propia operación cognitiva).',
      distinguishFrom:
        'No confundir el soporte físico de un signo (un papel o los dedos) con su función semiótica interna.',
      selfCheckPoints: [
        '¿Diferencié orientación externa vs. interna?',
      ],
    },
    tags: ['actividad mediada', 'herramientas', 'signos', 'semiótica', 'Vygotsky'],
  },
  {
    id: 'm5-doble-formacion',
    moduleId: 'm5-colombo',
    author: 'María Elena Colombo',
    title: 'Ley Genética General (Doble Formación), Interiorización, Tres Planos de Regulación y Gesto de Señalar',
    pdfReference: 'PDF pág. 5',
    sourceType: 'apunte',
    bibliographicNote:
      'Colombo expone la Ley Genética General y el gesto de señalar formulados por Vygotsky (1978, El desarrollo de los procesos psicológicos superiores).',
    level1Simple:
      'Todo lo más complejo que hacemos con la mente nace primero afuera, entre personas (plano interpsicológico), y después pasa adentro nuestro (plano intrapsicológico): eso es la doble formación y la interiorización. Mirá el gesto de señalar: el bebé primero solo intenta agarrar un juguete que no alcanza; la mamá interpreta ese movimiento como «me está señalando lo que quiere»; y recién después el bebé entiende ese sentido y empieza a señalar a propósito para comunicarse.',
    level2Academic:
      'La Ley Genética General del Desarrollo Cultural (Doble Formación) establece que toda función en el desarrollo cultural del niño aparece dos veces: primero en el plano social o interindividual (plano interpsicológico) y luego en el interior del propio niño (plano intrapsicológico). La interiorización es la reconstrucción interna mediante la cual una operación realizada externamente con mediadores semióticos se transforma en una función psicológica interna de regulación voluntaria, consciente y autónoma. Colombo detalla tres planos de regulación de la conducta: (1) Regulación externa (plano objetivo): conductas automáticas dirigidas por estímulos directos del entorno. (2) Regulación intersubjetiva: acciones guiadas, asistidas y mediadas socialmente por adultos en la interacción. (3) Regulación intrasubjetiva: autorregulación consciente lograda por la interiorización del sistema semiótico. El gesto de señalar ilustra este proceso: nace como un intento fallido de alcanzar un objeto (asimiento); la madre lo interpreta como indicación (plano interpsicológico); finalmente el niño interioriza la relación y lo convierte en un gesto consciente de señalamiento (plano intrapsicológico).',
    level3Examples: [
      {
        context: 'Desarrollo infantil',
        text: 'El gesto de señalar: (1) intento motor fallido de agarrar un objeto lejano → (2) la madre le acerca el objeto interpretando el gesto como señal comunicativa (interpsicológico) → (3) el niño pasa a señalar deliberadamente para comunicarse (intrapsicológico).',
        sourceType: 'caso_documentado',
      },
      {
        context: 'Educación',
        text: 'Primero un tutor te pregunta en voz alta «¿qué autor sostiene esto?» para guiarte (regulación intersubjetiva); semanas después te hacés esa misma pregunta internamente al estudiar solo (regulación intrasubjetiva).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Zona de Desarrollo Próximo (Wertsch)',
        targetConceptId: 'm7-zdp-funciones',
        targetModuleId: 'm7-wertsch',
        author: 'James V. Wertsch',
        relationType: 'diferencia_teorica',
        explanation:
          'Se complementan pero no son sinónimos: la interiorización es el proceso de reconstrucción interna; la ZDP es la distancia entre desarrollo real y potencial.',
      },
      {
        targetLabel: 'Principio Hologramático (Morin)',
        targetConceptId: 'm1-simplicidad-hologramatico',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'relacion_pedagogica',
        explanation:
          'El Eje Socio-Histórico del apunte vincula cómo la cultura del «todo» social se inscribe en la «parte» individual mediante la interiorización.',
      },
    ],
    level5ExamGuide: {
      question:
        'Enuncie la Ley Genética General del Desarrollo Cultural, defina interiorización, describa los tres planos de regulación de la conducta e ilustre el proceso con el gesto de señalar.',
      shortAnswer:
        'Toda función superior aparece primero en el plano interpsicológico y luego en el intrapsicológico (doble formación) mediante reconstrucción interna (interiorización). Se transita de regulación externa → intersubjetiva → intrasubjetiva, tal como ocurre en el gesto de señalar (asimiento fallido → interpretación materna → señalamiento consciente).',
      fullAnswer:
        'Según la Ley Genética General del Desarrollo Cultural (doble formación), toda función psicológica superior aparece dos veces: primero entre personas (plano interpsicológico) y luego en el interior del sujeto (plano intrapsicológico). El pasaje ocurre mediante la interiorización, entendida como una reconstrucción interna —no copia pasiva— por la cual una operación externa mediada semióticamente deviene regulación voluntaria, consciente y autónoma. En la regulación de la conducta se observan tres planos: regulación externa (estímulos directos del entorno), regulación intersubjetiva (asistida socialmente por adultos) y regulación intrasubjetiva (autorregulación consciente). El gesto de señalar ejemplifica esta génesis: comienza como un intento fallido de asimiento dirigido al objeto; al ser interpretado por la madre como indicación adquiere significado social (interpsicológico); finalmente el niño interioriza esa relación y lo transforma en un gesto comunicativo consciente (intrapsicológico).',
      keyConcepts: [
        'Ley Genética General / Doble formación',
        'Plano interpsicológico e intrapsicológico',
        'Interiorización como reconstrucción interna',
        'Regulación externa, intersubjetiva e intrasubjetiva',
        'Gesto de señalar (asimiento → indicación → señalamiento)',
      ],
      rubricCriteria: [
        'Respetar el orden social → individual (nunca al revés).',
        'Definir interiorización como reconstrucción interna, no simple copia.',
        'Explicar las tres etapas del gesto de señalar.',
      ],
      commonMistakes: [
        'Decir que el bebé ya nace señalando para comunicarse desde el primer momento.',
        'Confundir interiorización con Zona de Desarrollo Próximo.',
      ],
      structureTips: [
        'Narrá el gesto de señalar en tres pasos claros nombrando entre paréntesis cada plano (objetivo → interpsicológico → intrapsicológico).',
      ],
    },
    level6Transfer: {
      scenario:
        'Un niño pequeño toca un enchufe cuando nadie lo mira; luego frena cuando su padre le dice «¡no!»; meses más tarde se acerca, dice en voz baja «no» para sí mismo y retira la mano.',
      prompt:
        'Identificá los tres planos de regulación de la conducta en esa secuencia.',
      expectedReasoning:
        'Tocar impulsivamente el estímulo: regulación externa (plano objetivo); frenar ante la voz del padre: regulación intersubjetiva; decirse «no» y autocontrolarse: regulación intrasubjetiva tras la interiorización del signo verbal.',
      distinguishFrom:
        'No confundir regulación intersubjetiva (mediada por otro) con regulación externa (control directo del estímulo físico sin mediación social).',
      selfCheckPoints: [
        '¿Ubicaste correctamente los tres planos de regulación?',
      ],
    },
    tags: ['doble formación', 'interpsicológico', 'intrapsicológico', 'interiorización', 'gesto de señalar'],
  },
];
