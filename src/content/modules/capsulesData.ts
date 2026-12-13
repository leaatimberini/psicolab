import type { ModuleId } from '@/types/academic';

export interface CapsuleScene {
  id: string;
  title: string;
  keyBadge: string;
  subtitle: string;
  narration: string;
  durationSec: number;
  visualType:
    | 'network'
    | 'hologram'
    | 'scale'
    | 'strategy'
    | 'axes'
    | 'greek'
    | 'hierarchy'
    | 'china'
    | 'table'
    | 'pointing'
    | 'glasses'
    | 'zdp'
    | 'constellation';
}

export interface ModuleCapsule {
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  totalDurationLabel: string;
  scenes: CapsuleScene[];
}

export const MODULE_CAPSULES: Record<ModuleId, ModuleCapsule> = {
  'm1-morin': {
    moduleId: 'm1-morin',
    title: 'Cápsula Audiovisual — Edgar Morin',
    subtitle: 'Epistemología de la complejidad en 4 escenas clave',
    totalDurationLabel: '~45 s',
    scenes: [
      {
        id: 'c1-1',
        title: 'Complejidad ≠ explicación cerrada',
        keyBadge: 'Polo empírico y polo lógico',
        subtitle: 'Complejidad señala una dificultad para explicar un tejido de interacciones e incertidumbre.',
        narration:
          'Para Edgar Morin, la palabra complejidad no es una explicación, sino una dificultad para explicar. En el polo empírico todo está interconectado, como el efecto mariposa y el principio de Pascal. En el polo lógico aparecen contradicciones complementarias, como onda y corpúsculo en Niels Bohr.',
        durationSec: 12,
        visualType: 'network',
      },
      {
        id: 'c1-2',
        title: 'Simplicidad vs. Principio Hologramático',
        keyBadge: 'El todo está en la parte',
        subtitle: 'Frente a pensar separado, cada parte lleva inscripto al todo.',
        narration:
          'El paradigma de la simplicidad nos impone un pensamiento disyuntivo y reductor. En cambio, el principio hologramático plantea que no solo la parte está en el todo, sino que el todo está en la parte: el genoma en cada célula y la cultura y el lenguaje en cada individuo.',
        durationSec: 11,
        visualType: 'hologram',
      },
      {
        id: 'c1-3',
        title: 'Más y menos que la suma de las partes',
        keyBadge: 'Emergencias y constricciones',
        subtitle: 'La organización crea cualidades nuevas pero limita libertades individuales.',
        narration:
          '¡Clave de parcial! En una organización, el todo es más que la suma de las partes por las cualidades emergentes, pero también es menos que la suma de las partes porque impone constricciones e inhibiciones sobre sus componentes.',
        durationSec: 11,
        visualType: 'scale',
      },
      {
        id: 'c1-4',
        title: 'Máquina viva, estrategia y meta-punto de vista',
        keyBadge: 'Actuar en la incertidumbre',
        subtitle: 'Renovación constante (Heráclito), estrategia flexible y autocrítica del observador.',
        narration:
          'A diferencia de la máquina trivial artificial, el organismo vivo tolera el desorden y se renueva constantemente. Por eso necesitamos estrategia frente al programa rígido, y un meta-punto de vista autocrítico que evite la ilusión de omnisciencia.',
        durationSec: 12,
        visualType: 'strategy',
      },
    ],
  },
  'm2-chamorro': {
    moduleId: 'm2-chamorro',
    title: 'Cápsula Audiovisual — Chamorro Martín',
    subtitle: 'Cómo influye Edgar Morin en Juan Ignacio Pozo',
    totalDurationLabel: '~42 s',
    scenes: [
      {
        id: 'c2-1',
        title: 'De reproducir saberes a comprender',
        keyBadge: 'Cultura de la comprensión',
        subtitle: 'Rechazo del «autismo conceptual»: nunca estudiar el aprendizaje aislado.',
        narration:
          'Chamorro Martín impulsa pasar de una cultura que reproduce saberes a una cultura de la comprensión crítica. Rechaza el autismo conceptual: el aprendizaje no puede aislarse de la educación, la enseñanza, la cultura y la sociedad.',
        durationSec: 11,
        visualType: 'hologram',
      },
      {
        id: 'c2-2',
        title: 'La contradicción esencial (Erich Fromm)',
        keyBadge: 'Ética y dignidad',
        subtitle: 'Venimos de la naturaleza pero no pertenecemos totalmente a ella.',
        narration:
          'Retomando a Erich Fromm, el ser humano proviene de la naturaleza pero no pertenece totalmente a ella. Esa contradicción esencial funda cuatro dimensiones clave: la libertad, la responsabilidad, la ética y la dignidad.',
        durationSec: 10,
        visualType: 'scale',
      },
      {
        id: 'c2-3',
        title: 'Ejes 1 y 2: Complejidad y Constructivismo',
        keyBadge: 'Complementariedad epistemológica',
        subtitle: 'Lo asociativo está en la base de la reestructuración con un sujeto co-constructivo.',
        narration:
          'En los dos primeros ejes de influencia de Morin en Pozo, se supera la disyunción: el aprendizaje asociativo está en la base de la reestructuración constructiva, y el conocimiento nace de la interacción activa entre nueva información y esquemas previos.',
        durationSec: 11,
        visualType: 'axes',
      },
      {
        id: 'c2-4',
        title: 'Ejes 3 y 4: Religar y Posmodernidad',
        keyBadge: 'Incertidumbre sin dogmatismos',
        subtitle: 'Morin: religar y problematizar · Pozo: aprender a aprender en un mundo cambiante.',
        narration:
          'En los ejes tres y cuatro, Morin propone aprender a religar y problematizar y Pozo aprender a aprender. Frente a la inmediatez y descentralización posmodernas, debemos evitar tapar la incertidumbre con dogmatismos o miradas sectarias.',
        durationSec: 11,
        visualType: 'strategy',
      },
    ],
  },
  'm3-pozo-aprendices': {
    moduleId: 'm3-pozo-aprendices',
    title: 'Cápsula Audiovisual — Pozo (Aprendices y maestros, Cap. 2)',
    subtitle: 'Agenda Griega, Conductismo e Integración Jerárquica',
    totalDurationLabel: '~45 s',
    scenes: [
      {
        id: 'c3-1',
        title: 'La Agenda Griega: tres tradiciones',
        keyBadge: 'Platón · Aristóteles · Kant/Piaget',
        subtitle: 'Racionalismo (innato), Empirismo (tabula rasa) y Constructivismo (interacción).',
        narration:
          'Pozo resume tres tradiciones: el racionalismo de Platón y las Ideas innatas, llevado al extremo por Fodor; el empirismo de Aristóteles con la tabula rasa y las leyes de contigüidad, similitud y contraste; y el constructivismo de Kant y Piaget, donde conocer es interactuar con saberes previos.',
        durationSec: 13,
        visualType: 'greek',
      },
      {
        id: 'c3-2',
        title: 'La metáfora del mapa de Borges',
        keyBadge: 'Modelos, nunca copias exactas',
        subtitle: 'Un mapa útil interpreta el territorio sin copiarlo escala uno a uno.',
        narration:
          'Frente a la teoría de la copia y los principios de correspondencia y equipotencialidad del conductismo, Pozo usa el mapa de Borges: nuestras representaciones son modelos interpretativos de la realidad, nunca una copia exacta.',
        durationSec: 11,
        visualType: 'hologram',
      },
      {
        id: 'c3-3',
        title: 'Construcción estática vs. dinámica',
        keyBadge: 'Asimilación vs. Reestructuración',
        subtitle: 'Sumar datos sin cambiar esquemas frente a reorganizarlos cualitativamente.',
        narration:
          'La construcción estática o asimilación incorpora información nueva sin modificar las estructuras previas. La construcción dinámica, o acomodación y reestructuración, reorganiza y transforma cualitativamente los esquemas.',
        durationSec: 10,
        visualType: 'scale',
      },
      {
        id: 'c3-4',
        title: 'Integración jerárquica: Asociar y Construir',
        keyBadge: 'Doble rechazo al reduccionismo',
        subtitle: 'Sin acumulación de información no podría haber reestructuración.',
        narration:
          'Pozo rechaza tanto el reduccionismo conductista como el constructivista. Los procesos asociativos, cíclicos y acumulativos, sostienen la base jerárquica para que emerjan procesos constructivos, evolutivos, irreversibles y cualitativos.',
        durationSec: 11,
        visualType: 'hierarchy',
      },
    ],
  },
  'm4-pozo-cognitivas': {
    moduleId: 'm4-pozo-cognitivas',
    title: 'Cápsula Audiovisual — Pozo (Teorías cognitivas, Cap. 3)',
    subtitle: 'Metáfora computacional, Habitación China y Mecanicismo vs. Organicismo',
    totalDurationLabel: '~46 s',
    scenes: [
      {
        id: 'c4-1',
        title: '1956 y la metáfora computacional',
        keyBadge: 'Simposio del M.I.T.',
        subtitle: 'Miller, Chomsky, Newell y Simon, y Bruner: el humano como «informívoro».',
        narration:
          'El Procesamiento de Información nace en el Simposio del M.I.T. de 1956. Concibe al humano como informívoro, apoyado en descomposición recursiva, procesamiento serial y aditivo para la cronometría mental, y reglas puramente sintácticas.',
        durationSec: 12,
        visualType: 'network',
      },
      {
        id: 'c4-2',
        title: 'Asociacionismo computacional',
        keyBadge: 'E-R → Input-Output',
        subtitle: 'Cambia el vocabulario y suma cajitas mediacionales sin romper con el asociacionismo.',
        narration:
          'Pozo demuestra que, pese a oponerse al conductismo, el Procesamiento de Información mantiene su metateoría asociacionista: reemplaza estímulo-respuesta por input-output e intercala cajitas de memoria, funcionando como un asociacionismo computacional.',
        durationSec: 12,
        visualType: 'hierarchy',
      },
      {
        id: 'c4-3',
        title: 'Paradoja del significado, Searle y Fodor',
        keyBadge: 'Sintaxis sin semántica',
        subtitle: 'La Habitación China (experimento mental) y los módulos innatos de Fodor.',
        narration:
          'Al postular solo procesos sintácticos, cae en la paradoja del significado, ilustrada por el experimento mental de la Habitación China de Searle. Sin poder crear significados por sintaxis, Fodor deriva en un innatismo semántico radical con módulos autónomos.',
        durationSec: 12,
        visualType: 'china',
      },
      {
        id: 'c4-4',
        title: 'Mecanicismo vs. Organicismo (Tabla pág. 5)',
        keyBadge: 'Seis dimensiones clave',
        subtitle: 'Elementismo y sujeto reproductivo frente a holismo y sujeto productivo.',
        narration:
          'En la tabla de la página cinco, Pozo opone el mecanicismo —asociacionismo y Procesamiento de Información— al organicismo —Gestalt, Piaget y Vygotsky— en seis dimensiones: epistemología, enfoque, sujeto, origen del cambio, naturaleza del cambio y aprendizaje.',
        durationSec: 11,
        visualType: 'table',
      },
    ],
  },
  'm5-colombo': {
    moduleId: 'm5-colombo',
    title: 'Cápsula Audiovisual — María Elena Colombo',
    subtitle: 'Actividad mediada, doble formación y gesto de señalar',
    totalDurationLabel: '~44 s',
    scenes: [
      {
        id: 'c5-1',
        title: 'Psicología soviética de 1920',
        keyBadge: 'Materialismo dialéctico',
        subtitle: 'Vygotsky supera el idealismo (Chelpanov) y la reflexología (Bechterev, Pavlov, Kornilov).',
        narration:
          'En la Unión Soviética de 1920, la psicología se dividía entre el idealismo introspeccionista de Chelpanov y el materialismo reflexológico de Bechterev, Pavlov y Kornilov. Vygotsky supera esa disyunción desde el materialismo dialéctico marxista.',
        durationSec: 11,
        visualType: 'scale',
      },
      {
        id: 'c5-2',
        title: 'Actividad mediada: Herramientas vs. Signos',
        keyBadge: 'Afuera vs. Adentro',
        subtitle: 'Herramientas transforman objetos físicos; signos autorregulan la conducta.',
        narration:
          'La mente humana está mediada por instrumentos culturales. Las herramientas se orientan externamente para modificar objetos físicos. Los signos son instrumentos semióticos orientados internamente para autorregular y dominar la conducta propia y ajena.',
        durationSec: 11,
        visualType: 'axes',
      },
      {
        id: 'c5-3',
        title: 'Doble formación e interiorización',
        keyBadge: 'Interpsicológico → Intrapsicológico',
        subtitle: 'Primero entre personas, luego reconstruido internamente de modo voluntario.',
        narration:
          'Según la Ley Genética General del Desarrollo Cultural, toda función superior aparece primero en el plano social o interpsicológico y luego en el interior del niño, en el plano intrapsicológico, mediante una reconstrucción interna llamada interiorización.',
        durationSec: 11,
        visualType: 'hierarchy',
      },
      {
        id: 'c5-4',
        title: 'El gesto de señalar y los tres planos',
        keyBadge: 'Externa → Intersubjetiva → Intrasubjetiva',
        subtitle: 'De intento fallido de asimiento a signo comunicativo consciente.',
        narration:
          'El gesto de señalar nace como un intento fallido de agarrar un objeto. La madre lo interpreta como indicación en el plano interpsicológico y finalmente el niño interioriza esa relación en un gesto voluntario, pasando de regulación externa a intersubjetiva e intrasubjetiva.',
        durationSec: 12,
        visualType: 'pointing',
      },
    ],
  },
  'm6-klimovsky-kuhn': {
    moduleId: 'm6-klimovsky-kuhn',
    title: 'Cápsula Audiovisual — Klimovsky y Thomas Kuhn',
    subtitle: 'Paradigmas, ciencia normal, crisis y Kuhn débil vs. fuerte',
    totalDurationLabel: '~43 s',
    scenes: [
      {
        id: 'c6-1',
        title: 'Paradigma, ciencia normal e invisibilidad',
        keyBadge: 'El par de anteojos',
        subtitle: 'Resolución de enigmas bajo una matriz disciplinar que no se cuestiona.',
        narration:
          'Un paradigma es un logro científico consensuado que provee una matriz disciplinar a la comunidad. Durante la ciencia normal se resuelven enigmas sin cuestionar sus supuestos: el paradigma actúa como un par de anteojos invisibles.',
        durationSec: 11,
        visualType: 'glasses',
      },
      {
        id: 'c6-2',
        title: 'Anomalías y crisis científica',
        keyBadge: 'No toda anomalía es crisis',
        subtitle: 'Solo la acumulación de anomalías graves quiebra la confianza comunitaria.',
        narration:
          'Una anomalía es un problema persistente que resiste las reglas del paradigma. Ojo: una anomalía aislada no produce revolución. Recién la acumulación de anomalías graves desata una crisis y reabre debates metodológicos y filosóficos.',
        durationSec: 11,
        visualType: 'network',
      },
      {
        id: 'c6-3',
        title: 'Revolución científica y conversión',
        keyBadge: 'Cambio extraordinario de marco',
        subtitle: 'Abandono del paradigma en crisis y adopción comunitaria de uno nuevo.',
        narration:
          'Cuando la comunidad abandona el paradigma en crisis y adopta un marco rival mediante un proceso de conversión, se produce una revolución científica que redefine problemas y soluciones legítimas.',
        durationSec: 10,
        visualType: 'strategy',
      },
      {
        id: 'c6-4',
        title: 'Kuhn «Débil» vs. Kuhn «Fuerte» (Klimovsky)',
        keyBadge: 'Distinción clave de Klimovsky',
        subtitle: 'Sucesión histórico-metodológica frente a inconmensurabilidad absoluta.',
        narration:
          'Al analizar a Kuhn, Klimovsky distingue entre el Kuhn débil —lectura histórico-metodológica aceptada de las fases científicas— y el Kuhn fuerte —tesis radical de inconmensurabilidad absoluta que cuestiona criterios racionales objetivos.',
        durationSec: 11,
        visualType: 'scale',
      },
    ],
  },
  'm7-wertsch': {
    moduleId: 'm7-wertsch',
    title: 'Cápsula Audiovisual — James V. Wertsch',
    subtitle: 'Método genético, cuatro dominios, FPE/FPS y ZDP',
    totalDurationLabel: '~45 s',
    scenes: [
      {
        id: 'c7-1',
        title: 'Método genético y saltos cualitativos',
        keyBadge: 'Nuevos principios explicativos',
        subtitle: 'Comprender la mente por su génesis y transformaciones revolucionarias.',
        narration:
          'Wertsch expone el método genético vygotskiano: los procesos psicológicos se comprenden estudiando su origen y transformaciones. Rechaza el reduccionismo cuantitativo porque el desarrollo avanza por saltos cualitativos regidos por nuevos principios explicativos.',
        durationSec: 11,
        visualType: 'hierarchy',
      },
      {
        id: 'c7-2',
        title: 'Los cuatro dominios genéticos',
        keyBadge: 'Descontextualización y dos líneas',
        subtitle: 'Filogénesis, historia sociocultural, ontogénesis y microgénesis.',
        narration:
          'Son cuatro dominios: filogénesis, con trabajo y herramientas; historia sociocultural, regida por la descontextualización de los signos; ontogénesis, donde se cruzan la línea natural y la cultural; y microgénesis, formación a corto plazo.',
        durationSec: 12,
        visualType: 'axes',
      },
      {
        id: 'c7-3',
        title: 'FPE vs. FPS (Rudimentarias y Avanzadas)',
        keyBadge: 'Toda FPS es de origen social',
        subtitle: 'Biológicas inmediatas frente a sociales voluntarias y mediadas.',
        narration:
          'Las funciones elementales son biológicas e inmediatas. Las funciones superiores son sociales, voluntarias, conscientes y mediadas semióticamente: se dividen en rudimentarias, como el habla oral cotidiana, y avanzadas, como la lectoescritura escolar.',
        durationSec: 11,
        visualType: 'table',
      },
      {
        id: 'c7-4',
        title: 'Zona de Desarrollo Próximo (ZDP)',
        keyBadge: 'Nivel real ↔ Nivel potencial',
        subtitle: 'Los «brotes» o «flores»: la buena instrucción se adelanta al desarrollo real.',
        narration:
          'La Zona de Desarrollo Próximo es la distancia entre el nivel de desarrollo real, resolver solo, y el nivel potencial, resolver con ayuda de adultos o pares más capaces. La instrucción escolar eficaz se sitúa allí y se adelanta al desarrollo real.',
        durationSec: 11,
        visualType: 'zdp',
      },
    ],
  },
  'm8-relaciones': {
    moduleId: 'm8-relaciones',
    title: 'Cápsula Audiovisual — Relación entre Autores (4 Ejes)',
    subtitle: 'Integración transversal de todo el programa para el parcial',
    totalDurationLabel: '~46 s',
    scenes: [
      {
        id: 'c8-1',
        title: 'Eje 1: Complejidad (Morin y Pozo)',
        keyBadge: 'Influencia documentada',
        subtitle: 'Crítica al reduccionismo e integración jerárquica de asociación y reestructuración.',
        narration:
          'En el primer eje, Pozo adopta explícitamente la epistemología de la complejidad de Morin para superar la disyunción entre conductismo y constructivismo, demostrando que lo asociativo sostiene la base jerárquica de la reestructuración.',
        durationSec: 11,
        visualType: 'constellation',
      },
      {
        id: 'c8-2',
        title: 'Eje 2: Aprendizaje (Pozo y Vygotsky)',
        keyBadge: 'Mecanicismo vs. Organicismo',
        subtitle: 'Vygotsky se ubica en el corazón del organicismo-constructivismo.',
        narration:
          'En el segundo eje, Pozo agrupa al conductismo y al Procesamiento de Información en el mecanicismo, mientras ubica a la Gestalt, Piaget y Lev Vygotsky en la tradición organicista de sujeto productivo y cambios cualitativos.',
        durationSec: 11,
        visualType: 'table',
      },
      {
        id: 'c8-3',
        title: 'Eje 3: Socio-Histórico y Cultural',
        keyBadge: 'Cultura como motor transformador',
        subtitle: 'Doble formación (Vygotsky) en diálogo con Hologramático (Morin) y Pozo/Chamorro.',
        narration:
          'En el tercer eje dialogan la Ley Genética General de Vygotsky, Colombo y Wertsch con el principio hologramático de Morin y el diseño cultural de Pozo y Chamorro: lo cultural transforma las capacidades elementales en funciones superiores.',
        durationSec: 12,
        visualType: 'hologram',
      },
      {
        id: 'c8-4',
        title: 'Eje 4: Epistemológico (Kuhn, Morin y Pozo)',
        keyBadge: 'Revoluciones y 1956',
        subtitle: 'Pasaje a la complejidad y continuidad del asociacionismo computacional.',
        narration:
          'En el cuarto eje, las categorías de Kuhn expuestas por Klimovsky permiten pensar la revolución hacia la complejidad en Morin y el análisis crítico de Pozo sobre 1956: el Procesamiento de Información conservó la metateoría asociacionista.',
        durationSec: 12,
        visualType: 'glasses',
      },
    ],
  },
};
