import type { Concept } from '@/types/academic';

export const M1_MORIN_CONCEPTS: Concept[] = [
  {
    id: 'm1-complejidad-polos',
    moduleId: 'm1-morin',
    author: 'Edgar Morin',
    title: 'Complejidad, incertidumbre y los dos polos (empírico y lógico)',
    pdfReference: 'PDF pág. 1',
    sourceType: 'apunte',
    bibliographicNote:
      'Morin (1994) en Fried Schnitman (Comp.), Nuevos paradigmas, cultura y subjetividad (Paidós).',
    level1Simple:
      '«Complejidad» no es una palabra mágica que resuelve un problema, sino una señal de alerta: indica que las cosas están tejidas juntas y no se pueden entender mirando una sola pieza suelta. Además, siempre hay azar e incertidumbre que no podemos eliminar del todo.',
    level2Academic:
      'Para Edgar Morin, la palabra «complejidad» no constituye una explicación, sino que señala una dificultad para explicar. Designa un enmarañamiento de acciones, interacciones y retroacciones atravesado por fenómenos aleatorios e indeterminaciones que introducen incertidumbre en el pensamiento. Se manifiesta en dos polos: (1) el polo empírico, cuando nada está aislado y todo se encuentra interconectado —ilustrado por el «efecto mariposa» y el principio de Pascal («considero imposible conocer las partes si no conozco el todo, pero considero imposible conocer el todo si no conozco las partes»)—; y (2) el polo lógico, cuando la lógica deductiva clásica resulta insuficiente y emergen contradicciones insuperables, como mostró Niels Bohr en microfísica al señalar que las concepciones ondulatoria y corpuscular de la materia son contradictorias pero complementarias.',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Cuando una estudiante desaprueba un parcial, no hay una única causa aislada: interactúan sus horas de sueño, la ansiedad, el método de estudio, sus conocimientos previos y el formato de la consigna (polo empírico).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Situación psicológica',
        text: 'En psicología clínica, una persona puede experimentar simultáneamente deseo de cercanía y temor al rechazo: una lógica rígida que exija «o A o no-A» no capta esa complementariedad paradójica (analogía con el polo lógico).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Tecnología',
        text: 'En redes sociales, una publicación mínima puede desencadenar una tendencia masiva por retroacciones entre usuarios y algoritmos (ilustración del efecto mariposa en sistemas interconectados).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Paradigma de la simplicidad',
        targetConceptId: 'm1-simplicidad-hologramatico',
        targetModuleId: 'm1-morin',
        author: 'Edgar Morin',
        relationType: 'diferencia_teorica',
        explanation:
          'Mientras la simplicidad intenta aislar y eliminar la incertidumbre, la complejidad reconoce las interacciones, retroacciones y contradicciones.',
      },
      {
        targetLabel: 'Complementariedad epistemológica en Pozo',
        targetConceptId: 'm2-cuatro-ejes',
        targetModuleId: 'm2-chamorro',
        author: 'Chamorro Martín / Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Pozo retoma la noción de complejidad de Morin para integrar asociación y reestructuración sin reducir el aprendizaje a una sola corriente.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique cómo define Edgar Morin la complejidad y diferencie sus dos polos (empírico y lógico) con un ejemplo de cada uno.',
      shortAnswer:
        'La complejidad señala una dificultad para explicar un tejido de acciones, interacciones, retroacciones e incertidumbre. Su polo empírico expresa la interconexión total (efecto mariposa, Pascal) y su polo lógico el límite de la lógica deductiva ante contradicciones complementarias (Bohr).',
      fullAnswer:
        'Según Edgar Morin, la palabra «complejidad» no es una explicación sino el señalamiento de una dificultad para explicar: refiere a un enmarañamiento de acciones, interacciones y retroacciones cruzado por el azar y la indeterminación, lo cual introduce incertidumbre en el pensamiento. Morin distingue dos polos. El polo empírico emerge cuando nada está aislado y todo se interconecta, ilustrado por el «efecto mariposa» y el principio de Pascal (imposibilidad de conocer las partes sin el todo y el todo sin las partes). El polo lógico surge cuando la lógica deductiva resulta insuficiente frente a contradicciones insuperables, como demostró Niels Bohr en microfísica con la complementariedad onda-corpúsculo.',
      keyConcepts: [
        'Dificultad para explicar',
        'Acciones, interacciones y retroacciones',
        'Incertidumbre y azar',
        'Polo empírico (efecto mariposa / Pascal)',
        'Polo lógico (Niels Bohr / complementariedad)',
      ],
      rubricCriteria: [
        'Aclara que la complejidad no es una respuesta cerrada sino una dificultad para explicar.',
        'Define correctamente ambos polos sin confundirlos.',
        'Incluye los ejemplos de referencia del apunte (Pascal/efecto mariposa y Bohr).',
      ],
      commonMistakes: [
        'Definir complejidad simplemente como «algo difícil o largo».',
        'Atribuir el principio de Pascal al polo lógico o a Bohr al polo empírico.',
      ],
      structureTips: [
        'Abrí con la definición negativa («no es una explicación, sino...»).',
        'Desarrollá cada polo en un párrafo separado con su ejemplo correspondiente.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un equipo escolar sostiene que el bajo rendimiento en matemáticas se debe únicamente a «falta de memoria» y propone solo repetir tablas mecánicamente.',
      prompt:
        '¿Por qué desde el polo empírico de Morin ese diagnóstico es insuficiente? ¿Qué elementos interconectados habría que considerar?',
      expectedReasoning:
        'Porque aísla una sola variable desconociendo el enmarañamiento de interacciones y retroacciones (vínculo docente, emociones, comprensión previa, contexto familiar).',
      distinguishFrom:
        'No confundir polo empírico (interconexión de hechos y fenómenos en la realidad) con polo lógico (insuficiencia de la lógica deductiva ante contradicciones).',
      selfCheckPoints: [
        '¿Mencioné interacciones y retroacciones?',
        '¿Diferencié por qué aislar una causa responde a la simplicidad?',
      ],
    },
    tags: ['complejidad', 'polo empírico', 'polo lógico', 'incertidumbre', 'Pascal', 'Bohr'],
  },
  {
    id: 'm1-simplicidad-hologramatico',
    moduleId: 'm1-morin',
    author: 'Edgar Morin',
    title: 'Paradigma de la simplicidad y Principio Hologramático',
    pdfReference: 'PDF pág. 1',
    sourceType: 'apunte',
    level1Simple:
      'Nos acostumbraron a estudiar separando todo en cajitas cerradas (pensamiento disyuntivo) y explicando lo grande solo por sus piezas chiquitas (pensamiento reductor). El principio hologramático rompe esa idea: no solo vos estás dentro de la sociedad, sino que la sociedad (su idioma, normas y cultura) también está dentro tuyo.',
    level2Academic:
      'El Paradigma de la Simplicidad es un paradigma profundo y oculto que impone un pensamiento disyuntivo y reductor: enseña a «pensar separado», aislando las disciplinas entre sí y reduciendo la explicación del todo a sus partes elementales para evitar la complejidad. En contraposición, el Principio Hologramático plantea que no solo la parte está en el todo, sino que el todo está en la parte. Morin lo ilustra con tres ejemplos centrales: cada célula posee la totalidad del patrimonio genético del organismo; cada individuo lleva inscriptos el lenguaje, las normas y la cultura de su sociedad; y los átomos de nuestro cuerpo albergan la historia del cosmos.',
    level3Examples: [
      {
        context: 'Relaciones sociales',
        text: 'Cuando un estudiante argentino usa el voseo y las normas implícitas de cortesía en el aula, el «todo» social y lingüístico está operando dentro de esa «parte» individual (principio hologramático).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Educación',
        text: 'Enseñar biología, historia y psicología como compartimentos estancos sin dialogar entre sí refleja el pensamiento disyuntivo del paradigma de la simplicidad.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Ley Genética General del Desarrollo Cultural',
        targetConceptId: 'm5-doble-formacion',
        targetModuleId: 'm5-colombo',
        author: 'Vygotsky / Colombo',
        relationType: 'relacion_pedagogica',
        explanation:
          'El eje socio-histórico del apunte conecta el principio hologramático (la cultura en el individuo) con la interiorización vygotskiana de signos culturales.',
      },
      {
        targetLabel: 'Rechazo del autismo conceptual y «aprender a religar»',
        targetConceptId: 'm2-cultura-autismo-fromm',
        targetModuleId: 'm2-chamorro',
        author: 'Chamorro Martín',
        relationType: 'influencia_documentada',
        explanation:
          'Chamorro retoma la crítica al pensamiento disyuntivo escolar para oponerse a estudiar el aprendizaje de manera aislada.',
      },
    ],
    level5ExamGuide: {
      question:
        'Caracterice el Paradigma de la Simplicidad y explique el Principio Hologramático de Edgar Morin brindando al menos dos ejemplos.',
      shortAnswer:
        'El paradigma de la simplicidad impone un pensamiento disyuntivo (separa disciplinas) y reductor (reduce el todo a partes). El principio hologramático afirma que la parte está en el todo y el todo está en la parte (ej. ADN en cada célula; cultura y lenguaje en cada individuo).',
      fullAnswer:
        'Morin señala que operamos bajo un paradigma profundo y oculto —el paradigma de la simplicidad— que impone un pensamiento disyuntivo y reductor: enseña a «pensar separado», aislando disciplinas y reduciendo la explicación de los fenómenos complejos a sus partes elementales. Frente a esta visión fragmentada, el principio hologramático sostiene que no solo la parte está contenida en el todo, sino que el todo está inscripto en cada parte. Esto se observa tanto a nivel biológico (cada célula porta el genoma completo) como a nivel sociocultural (cada sujeto incorpora el lenguaje, las normas y la cultura de su sociedad) y físico (los átomos del cuerpo condensan la historia del cosmos).',
      keyConcepts: [
        'Paradigma oculto',
        'Pensamiento disyuntivo',
        'Pensamiento reductor',
        'Principio hologramático',
        'El todo está en la parte',
      ],
      rubricCriteria: [
        'Menciona tanto disyunción como reducción al caracterizar la simplicidad.',
        'Enuncia la doble relación del principio hologramático (parte en el todo y todo en la parte).',
        'Aporta ejemplos pertinentes (célula/genoma, individuo/cultura o átomos/cosmos).',
      ],
      commonMistakes: [
        'Definir el principio hologramático solo como «la parte está en el todo» (eso es trivial; lo distintivo es que el todo también está en la parte).',
      ],
      structureTips: [
        'Contrastá explícitamente «pensar separado» (simplicidad) con la inscripción mutua todo–parte (hologramático).',
      ],
    },
    level6Transfer: {
      scenario:
        'Un investigador sostiene que para entender una depresión solo hace falta medir un neurotransmisor aislado, sin considerar la historia vincular ni la cultura del paciente.',
      prompt:
        '¿Qué rasgo del paradigma de la simplicidad aparece aquí y cómo lo cuestionaría el principio hologramático?',
      expectedReasoning:
        'Aparece el pensamiento reductor y disyuntivo (reducir el todo subjetivo a una parte bioquímica aislada). El principio hologramático muestra que la cultura, el lenguaje y las normas sociales están inscriptos en la subjetividad del individuo.',
      distinguishFrom:
        'No confundir principio hologramático (el todo en la parte) con cualidades emergentes (propiedades nuevas del todo ausentes en las partes).',
      selfCheckPoints: [
        '¿Identifiqué disyunción y reducción?',
        '¿Expliqué cómo el todo social opera en el sujeto?',
      ],
    },
    tags: ['simplicidad', 'disyunción', 'reducción', 'hologramático', 'cultura'],
  },
  {
    id: 'm1-organizacion-emergencias',
    moduleId: 'm1-morin',
    author: 'Edgar Morin',
    title: 'Organización, cualidades emergentes y el todo más/menos que la suma',
    pdfReference: 'PDF pág. 1',
    sourceType: 'apunte',
    level1Simple:
      'Cuando juntás piezas distintas en una organización (como ingredientes en una receta o músicos en una banda), nacen propiedades nuevas que no existían por separado: por eso el todo es MÁS que la suma de las partes. Pero al mismo tiempo, cada parte pierde cierta libertad para encajar en el grupo: por eso el todo también es MENOS que la suma de las partes.',
    level2Academic:
      'La organización ensambla elementos heterogéneos en un sistema. A partir de ella surgen emergencias: cualidades o propiedades nuevas que nacen a nivel del todo y no existen en las partes aisladas. Por esta razón, el todo es MÁS que la suma de las partes (debido a las cualidades emergentes). Sin embargo, Morin subraya la cara complementaria: el todo es también MENOS que la suma de las partes, porque toda organización impone constricciones e inhibiciones que reducen o bloquean potencialidades y libertades de sus componentes individuales.',
    level3Examples: [
      {
        context: 'Relaciones sociales',
        text: 'En un grupo de estudio universitario, el intercambio produce comprensiones nuevas que nadie tenía solo (emergencia: más que la suma), pero cada integrante debe respetar turnos y tiempos comunes, cediendo parte de su ritmo individual (constricción: menos que la suma).',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Vida cotidiana',
        text: 'La molécula de agua (H₂O) tiene propiedades líquidas a temperatura ambiente que no existen en el hidrógeno ni el oxígeno aislados (emergencia), mientras que sus átomos pierden grados de libertad al quedar enlazados (constricción).',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Holismo vs. Elementismo (Pozo)',
        targetConceptId: 'm4-mecanicismo-organicismo',
        targetModuleId: 'm4-pozo-cognitivas',
        author: 'Juan Ignacio Pozo',
        relationType: 'relacion_pedagogica',
        explanation:
          'El enfoque organicista/holista de Pozo coincide en que las globalidades son irreductibles a la mera suma de partes elementales.',
      },
    ],
    level5ExamGuide: {
      question:
        '¿Por qué afirma Edgar Morin que, en un sistema organizado, el todo es simultáneamente «más» y «menos» que la suma de las partes?',
      shortAnswer:
        'Es más por las cualidades emergentes que nacen a nivel del todo y no existen en las partes aisladas; es menos por las constricciones e inhibiciones que la organización impone reduciendo la libertad de sus componentes.',
      fullAnswer:
        'Para Morin, la organización articula elementos heterogéneos en un sistema. El todo es más que la suma de las partes porque genera cualidades emergentes, es decir, propiedades nuevas que solo existen a nivel del sistema global y no en sus elementos aislados. A la vez, el todo es menos que la suma de las partes porque la propia organización impone constricciones, reglas e inhibiciones que limitan la libertad y algunas potencialidades de cada componente individual.',
      keyConcepts: [
        'Organización',
        'Elementos heterogéneos',
        'Cualidades emergentes',
        'Constricciones e inhibiciones',
      ],
      rubricCriteria: [
        'Explica ambas dimensiones («más» y «menos») sin omitir las constricciones.',
        'Define correctamente qué es una cualidad emergente.',
      ],
      commonMistakes: [
        'Responder solo la frase célebre «el todo es más que la suma de las partes» olvidando la segunda mitad que exige el apunte.',
      ],
      structureTips: [
        'Usá dos viñetas claras: «Más que la suma (emergencias)» y «Menos que la suma (constricciones)».',
      ],
    },
    level6Transfer: {
      scenario:
        'Una célula de la piel posee todo el genoma humano, pero no puede comportarse como neurona porque el organismo inhibe la expresión de ciertos genes en ese tejido.',
      prompt:
        '¿Qué parte de la fórmula de Morin sobre el todo y las partes ilustra esa inhibición celular?',
      expectedReasoning:
        'Ilustra que el todo es MENOS que la suma de las partes: la organización del organismo impone constricciones e inhibiciones sobre sus componentes.',
      distinguishFrom:
        'No confundir constricción (reducción de libertad de la parte) con emergencia (propiedad nueva del todo).',
      selfCheckPoints: [
        '¿Identifiqué el concepto de constricción/inhibición?',
      ],
    },
    tags: ['organización', 'emergencias', 'constricciones', 'todo y partes'],
  },
  {
    id: 'm1-maquinas-dialogica-estrategia',
    moduleId: 'm1-morin',
    author: 'Edgar Morin',
    title: 'Máquina trivial vs. Máquina viva, dialógica orden/desorden y programa vs. estrategia',
    pdfReference: 'PDF págs. 1–2',
    sourceType: 'apunte',
    level1Simple:
      'Una máquina artificial (trivial) siempre responde igual si apretás el mismo botón y se rompe si hay desorden. Un ser vivo (máquina no trivial) se renueva constantemente (como decía Heráclito: «vivir de muerte, morir de vida»), tolera el desorden y lo usa para crear. Por eso en la vida no alcanza con un «programa» rígido: necesitamos «estrategia» para adaptarnos sobre la marcha.',
    level2Academic:
      'Morin opone la máquina trivial (artificial) —compuesta por piezas confiables que se degradan desde que empieza a funcionar, con outputs totalmente predecibles a partir de sus inputs y sin tolerancia al desorden— a la máquina viva (organismo / auto-eco-organización), hecha de elementos poco fiables que se degradan continuamente pero rejuvenece bajo el principio de Heráclito («Vivir de muerte, morir de vida») mediante renovación celular constante; es no trivial, tolera el desorden y lo aprovecha para la creación, desviación e invención. Esto se inscribe en la dialógica de orden y desorden: ambos se rechazan mutuamente, pero el desorden cumple un papel productor indispensable en la generación de organizaciones. En el plano de la acción, distingue programa (secuencia de actos decididos a priori que funciona mecánicamente mientras las condiciones no varíen) de estrategia (escenario de acción dinámico que se modifica según información, acontecimientos y azar; es el arte de trabajar y actuar en la incertidumbre).',
    level3Examples: [
      {
        context: 'Contexto universitario',
        text: 'Estudiar siguiendo un cronograma rígido aunque te enfermes o cambie la fecha del parcial es un «programa»; reorganizar los tiempos priorizando tus errores reales frente a imprevistos es una «estrategia».',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Tecnología',
        text: 'Una calculadora básica es una máquina trivial (mismo input → mismo output siempre); un ser humano en una conversación terapéutica es no trivial porque puede responder de modos creativos e imprevisibles.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Sujeto reproductivo vs. sujeto productivo (Pozo)',
        targetConceptId: 'm4-mecanicismo-organicismo',
        targetModuleId: 'm4-pozo-cognitivas',
        author: 'Juan Ignacio Pozo',
        relationType: 'relacion_pedagogica',
        explanation:
          'La máquina trivial se emparenta con el modelo mecanicista/computacional, mientras la máquina viva dialoga con la concepción organicista de un sujeto dinámico.',
      },
      {
        targetLabel: 'Aprender a aprender en condiciones dinámicas',
        targetConceptId: 'm2-cuatro-ejes',
        targetModuleId: 'm2-chamorro',
        author: 'Chamorro Martín / Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Pozo propone estrategias flexibles para contextos cambiantes, directamente alineadas con la noción moriniana de estrategia frente al programa.',
      },
    ],
    level5ExamGuide: {
      question:
        'Diferencie máquina trivial y máquina viva (auto-eco-organización), y explique cómo se vincula esto con la distinción entre programa y estrategia.',
      shortAnswer:
        'La máquina trivial tiene outputs predecibles y no tolera el desorden; la máquina viva se renueva constantemente (Heráclito), tolera el desorden y crea. Por eso los sistemas vivos en entornos inciertos requieren estrategia (acción dinámica) y no solo programas rígidos decididos a priori.',
      fullAnswer:
        'Morin distingue la máquina trivial (artificial), construida con piezas confiables que se degradan al operar, cuyos outputs son predecibles a partir de sus inputs y que no tolera el desorden, de la máquina viva (auto-eco-organización), compuesta por elementos poco fiables en constante renovación («Vivir de muerte, morir de vida», Heráclito), que es no trivial y aprovecha el desorden para crear e inventar, en el marco de la dialógica entre orden y desorden. En consonancia, un programa es una secuencia fija decidida a priori útil solo si nada cambia, mientras que la estrategia es un escenario dinámico que se ajusta a la información y al azar para actuar en la incertidumbre.',
      keyConcepts: [
        'Máquina trivial',
        'Máquina viva / auto-eco-organización',
        'Principio de Heráclito',
        'Dialógica orden y desorden',
        'Programa vs. estrategia',
      ],
      rubricCriteria: [
        'Contrasta predictibilidad y tolerancia al desorden entre ambas máquinas.',
        'Incluye la dialógica orden/desorden (rechazo mutuo + papel productor del desorden).',
        'Define con precisión programa (a priori) frente a estrategia (dinámica ante incertidumbre).',
      ],
      commonMistakes: [
        'Creer que «dialógica» significa armonía sin conflicto: orden y desorden se rechazan mutuamente a la vez que colaboran.',
        'Afirmar que el programa no sirve para nada: funciona bien en condiciones estables, pero falla ante cambios inesperados.',
      ],
      structureTips: [
        'Ordená la respuesta en tres bloques breves: Máquinas → Dialógica → Programa/Estrategia.',
      ],
    },
    level6Transfer: {
      scenario:
        'Un docente prepara una clase con un guion minuto a minuto. A los diez minutos nota que el curso no entendió un concepto base, pero decide seguir el guion igual para «cumplir con la planificación».',
      prompt:
        '¿Actuó bajo un programa o una estrategia según Morin? ¿Qué implicaría pasar a una estrategia?',
      expectedReasoning:
        'Actuó bajo un programa (secuencia a priori ciega a las variaciones). Pasar a una estrategia implica leer el acontecimiento inesperado y modificar el recorrido en función de la nueva información.',
      distinguishFrom:
        'No confundir estrategia con improvisación sin rumbo: la estrategia parte de un escenario pensado, pero abierto a modificarse ante la incertidumbre.',
      selfCheckPoints: [
        '¿Diferencié secuencia a priori de escenario dinámico?',
      ],
    },
    tags: ['máquina trivial', 'máquina viva', 'Heráclito', 'dialógica', 'programa', 'estrategia'],
  },
  {
    id: 'm1-conocimiento-metapunto',
    moduleId: 'm1-morin',
    author: 'Edgar Morin',
    title: 'Conocimiento como traducción y reconstrucción, co-constructivismo y meta-punto de vista',
    pdfReference: 'PDF pág. 2',
    sourceType: 'apunte',
    level1Simple:
      'Tu mente no es una cámara de fotos que copia el mundo tal cual es: traduce estímulos en señales neuronales y reconstruye una representación. Además, como observadores podemos equivocarnos; por eso Morin propone el «meta-punto de vista»: dar un paso atrás para observarnos a nosotros mismos y evitar creernos dueños de la verdad absoluta.',
    level2Academic:
      'Para Morin, el conocimiento no es un espejo ni un reflejo fotográfico de la realidad. El cerebro percibe estímulos externos que son traducidos a códigos binarios neuronales y reconstruidos en representaciones mentales; por eso Morin se define como co-constructivista (mutua construcción entre espíritu y mundo). Complementariamente, el meta-punto de vista exige la vuelta autoobservable y autocrítica del observador-conceptor sobre sí mismo, descentrándose para construir miradores reflexivos que eviten la ilusión de una omnisciencia o un «trono supremo de verdad».',
    level3Examples: [
      {
        context: 'Situación psicológica',
        text: 'Dos testigos presencian la misma discusión y relatan hechos distintos: no necesariamente mienten, sino que cada uno tradujo y reconstruyó la experiencia desde sus esquemas y emociones.',
        sourceType: 'ejemplo_didactico',
      },
      {
        context: 'Contexto universitario',
        text: 'Revisar críticamente por qué rechazamos una teoría antes de leerla completa es ejercer un meta-punto de vista sobre nuestros propios sesgos.',
        sourceType: 'ejemplo_didactico',
      },
    ],
    level4Connections: [
      {
        targetLabel: 'Crítica a la teoría de la copia (Pozo)',
        targetConceptId: 'm3-asociacionismo-conductismo',
        targetModuleId: 'm3-pozo-aprendices',
        author: 'Juan Ignacio Pozo',
        relationType: 'influencia_documentada',
        explanation:
          'Tanto Morin (conocimiento no es espejo) como Pozo (metáfora del mapa de Borges) rechazan la teoría empirista de la copia fiel.',
      },
      {
        targetLabel: 'Invisibilidad del paradigma (Kuhn / Klimovsky)',
        targetConceptId: 'm6-paradigma-ciencia-normal',
        targetModuleId: 'm6-klimovsky-kuhn',
        author: 'Klimovsky / Kuhn',
        relationType: 'relacion_pedagogica',
        explanation:
          'El meta-punto de vista invita a examinar los propios «anteojos» desde los cuales observamos la realidad.',
      },
    ],
    level5ExamGuide: {
      question:
        'Explique por qué Morin rechaza la idea del conocimiento como reflejo fotográfico y qué función cumple el meta-punto de vista.',
      shortAnswer:
        'Porque el cerebro traduce estímulos a códigos neuronales y reconstruye representaciones (co-constructivismo). El meta-punto de vista exige autoobservación y autocrítica del observador para evitar la ilusión de omnisciencia.',
      fullAnswer:
        'Morin sostiene que el conocimiento no es un espejo ni un reflejo fotográfico de la realidad: los estímulos externos son traducidos por el cerebro a códigos binarios neuronales y reconstruidos en representaciones mentales, motivo por el cual se define como co-constructivista. Dado que todo conocimiento implica traducción y riesgo de error, propone el meta-punto de vista: la vuelta autoobservable y autocrítica del observador-conceptor sobre sí mismo, descentrándose para construir miradores reflexivos sin pretender un trono supremo de verdad.',
      keyConcepts: [
        'Traducción y reconstrucción',
        'Códigos neuronales',
        'Co-constructivismo',
        'Meta-punto de vista',
        'Autoobservación y autocrítica',
      ],
      rubricCriteria: [
        'Rechaza explícitamente la metáfora del espejo/copia.',
        'Explica la traducción y reconstrucción.',
        'Define el meta-punto de vista como descentramiento autocrítico del observador.',
      ],
      commonMistakes: [
        'Confundir meta-punto de vista con «mirar desde afuera con objetividad absoluta» (justamente Morin critica la ilusión de omnisciencia).',
      ],
      structureTips: [
        'Conectá la idea de «traducción» con la necesidad de «autocrítica» (toda traducción puede cometer errores).',
      ],
    },
    level6Transfer: {
      scenario:
        'Un psicólogo en formación afirma: «Yo observo a los pacientes de manera 100% neutral, como una cámara que registra hechos puros».',
      prompt:
        '¿Qué dos conceptos de Morin cuestionan esa afirmación y cómo?',
      expectedReasoning:
        'El conocimiento como traducción/reconstrucción (no existe registro fotográfico puro) y el meta-punto de vista (exige reconocerse como observador situado y autocrítico, sin ilusión de omnisciencia).',
      distinguishFrom:
        'No confundir co-constructivismo (interacción activa entre espíritu y mundo) con relativismo absoluto donde la realidad externa no existe.',
      selfCheckPoints: [
        '¿Mencioné traducción/reconstrucción y meta-punto de vista?',
      ],
    },
    tags: ['traducción', 'reconstrucción', 'co-constructivismo', 'meta-punto de vista', 'autocrítica'],
  },
];
