// study_data.js - Base de datos con resúmenes, flashcards, quizzes y simuladores de casos prácticos

const STUDY_DATA = {
  // 1. TEXTOS Y CONCEPTOS CLAVE POR MÓDULO
  modules: {
    naturaleza: {
      title: "1. Naturaleza de la Negociación",
      concept: "La negociación es un proceso de relaciones humanas donde dos o más partes con diferencias buscan llegar a conclusiones que beneficien mutuamente a ambas.",
      thomasKilmann: [
        {
          estilo: "Competir",
          assert: "Alta Asertividad / Baja Cooperación",
          lema: "Yo gano, tú pierdes",
          caract: "Impone su punto de vista con autoridad. Decisión unilateral y firme.",
          ventajas: "Resolución rápida en emergencias; defiende posiciones vitales.",
          desventajas: "Genera resentimiento, baja moral y erosiona la confianza a largo plazo.",
          ejemplo: "Gerente de una fábrica textil en Gamarra impone turnos extras en crisis de pedidos, priorizando producción sobre quejas laborales.",
          color: "#ef4444" // rojo
        },
        {
          estilo: "Acomodar",
          assert: "Baja Asertividad / Alta Cooperación",
          lema: "Yo pierdo, tú ganas",
          caract: "Cede para preservar relaciones. Prioriza la armonía sobre metas personales.",
          ventajas: "Mantiene paz inmediata; fortalece lazos emocionales en equipos.",
          desventajas: "El problema raíz persiste; crea dependencia o explotación percibida.",
          ejemplo: "Jefe de equipo en una PYME agroexportadora en Ica cede ante reclamos sindicales menores para evitar huelgas, aunque afecta el presupuesto.",
          color: "#3b82f6" // azul
        },
        {
          estilo: "Evitar",
          assert: "Baja Asertividad / Baja Cooperación",
          lema: "Yo pierdo, tú pierdes",
          caract: "Ignora o pospone el conflicto; no confronta directamente.",
          ventajas: "Evita escaladas innecesarias; da tiempo para enfriamiento o recopilar datos.",
          desventajas: "Los conflictos se acumulan y explotan; oportunidades de mejora perdidas.",
          ejemplo: "Director de una universidad privada ignora disputa menor entre docentes por aulas, hasta que afecta los exámenes finales.",
          color: "#eab308" // amarillo
        },
        {
          estilo: "Comprometer",
          assert: "Asertividad y Cooperación Moderadas",
          lema: "Ambos ganamos algo (punto medio)",
          caract: "Cada parte cede parcialmente. Busca equilibrio pragmático y rápido.",
          ventajas: "Acuerdo factible y rápido; equilibra intereses sin agotar recursos.",
          desventajas: "Solución subóptima; no resuelve causas profundas y puede generar frustración.",
          ejemplo: "Dos departamentos en un banco limeño (Ventas y Finanzas) acuerdan reducir metas de venta a cambio de más presupuesto publicitario.",
          color: "#f97316" // naranja
        },
        {
          estilo: "Colaborar",
          assert: "Alta Asertividad / Alta Cooperación",
          lema: "Yo gano, tú ganas",
          caract: "Integra necesidades mutuas para soluciones creativas. Requiere diálogo abierto.",
          ventajas: "Fomenta la innovación y compromiso duradero; fortalece equipos.",
          desventajas: "Alto consumo de tiempo y energía; no apto para urgencias.",
          ejemplo: "Equipo de marketing en una startup tecnológica de Miraflores integra ideas de diseño y ventas para lanzar campaña híbrida, superando desacuerdos iniciales.",
          color: "#10b981" // verde
        }
      ],
      etapas: [
        { paso: 1, nombre: "Preparación", obj: "Ofrecer la oportunidad de planificar la situación.", claves: ["Reconocer necesidades, recursos y limitaciones.", "Establecer objetivos y niveles de aspiración.", "Preparar cursos de acción alternativos.", "Recabar datos relevantes y anticipar posibles objeciones."] },
        { paso: 2, nombre: "Contacto", obj: "Construir relación personal, clima de reunión y definir reglas básicas.", claves: ["Mostrar interés, preocupación y consideración hacia la otra parte.", "Compartir valores y posibles intenciones.", "Ubicación del 'Kairos' (momento oportuno).", "Definir lugar y aprovechamiento óptimo del tiempo."] },
        { paso: 3, nombre: "Apertura", obj: "Definir la posición de inicio y comprender las expectativas del otro.", claves: ["Plantear expectativas iniciales, exigencias y ofrecimiento.", "Expresar posibles desacuerdos en relación a las proposiciones planteadas."] },
        { paso: 4, nombre: "Desarrollo", obj: "Identificar necesidades encubiertas y explorar consecuencias.", claves: ["Sondear las necesidades reales de la otra persona.", "Mencionar y transparentar las propias necesidades.", "Revelar recursos disponibles y alternativos.", "Solicitar recursos disponibles y alternos de la contraparte."] },
        { paso: 5, font: "bold", nombre: "Cierre", obj: "Estructurar un acuerdo que resuelva el conflicto.", claves: ["Resumir los logros alcanzados durante la sesión.", "Resumir y formalizar los acuerdos por escrito."] },
        { paso: 6, nombre: "Seguimiento", obj: "Establecer convenios de control que aseguren el respeto a los acuerdos.", claves: ["Establecer fechas de seguimiento y revisión.", "Verificar si se está cumpliendo lo pretendido en la negociación."] }
      ],
      cualidades: [
        "Muy observador", "Sociable", "Creativo", "Ágil", "Paciente", "Psicólogo", "Honesto", "Persuasivo", "Profesional", "Meticuloso", "Respetuoso", "Autoconfianza", "Acepta el riesgo", "Entusiasta", "Le gusta negociar"
      ]
    },
    planificacion: {
      title: "2. Planificación de las Negociaciones",
      distributivoVsIntegrador: {
        meta: { dist: "Obtener la rebanada más grande del pastel", int: "Agrandar el pastel de modo que ambas partes queden satisfechas" },
        motivacion: { dist: "Ganar-Perder", int: "Ganar-Ganar" },
        enfoque: { dist: "Posturas rígidas ('En este asunto no puedo ir más allá')", int: "Intereses ('¿Me puedes explicar por qué es tan importante para ti?')" },
        intereses: { dist: "Opuestos", int: "Congruentes" },
        informacion: { dist: "Poca (compartir información solo permitirá ventaja del otro)", int: "Mucha (compartir información permite hallar formas de satisfacer intereses)" },
        relacion: { dist: "Corto plazo", int: "Largo plazo" }
      },
      proceso: [
        { etapa: "1. Preparación y Planeación", detalles: ["Analizar la naturaleza del conflicto.", "Determinar la historia que llevó a la negociación.", "Definir qué quieres y cuáles son tus metas reales.", "Evaluar metas e intereses de la contraparte.", "Determinar tu **MAPAN (Mejor Alternativa Para un Acuerdo Negociado / BATNA)**."] },
        { etapa: "2. Definición de Reglas Básicas", detalles: ["Definir quiénes negociarán, en qué lugar y con qué restricciones de tiempo.", "Limitar la negociación a temas específicos.", "Establecer procedimientos ante un estancamiento.", "Exponer demandas o propuestas iniciales."] },
        { etapa: "3. Aclaración y Justificación", detalles: ["Explicar, ampliar, aclarar, reforzar y justificar las demandas iniciales.", "No es confrontación: es oportunidad de educar e informar sobre los asuntos.", "Entregar documentación de respaldo si es necesario."] },
        { etapa: "4. Acuerdos y Solución de Problemas", detalles: ["El intercambio real (concesiones mutuas) para alcanzar el acuerdo.", "Es la esencia pura de la negociación."] },
        { etapa: "5. Cierre e Implementación", detalles: ["Formalización del acuerdo alcanzado.", "Desarrollo de procedimientos para su aplicación, monitoreo y seguimiento."] }
      ],
      tacticas: [
        { nombre: "Expectativas a Futuro", definicion: "Se habla y promete sobre posibles beneficios o negocios futuros para convencer hoy.", counter: "Exigir que esos beneficios futuros se firmen bajo condiciones objetivas actuales." },
        { nombre: "El Ancla", definicion: "Fijar un punto de partida inicial muy alto o muy bajo. La primera petición es extrema; la segunda es superior a ella y la tercera es inferior (efecto contraste).", counter: "No reaccionar al ancla; reenfocar de inmediato la discusión hacia criterios objetivos de mercado." },
        { nombre: "El Bueno y el Malo", definicion: "Un negociador toma la postura agresiva e intransigente ('el malo'), y su compañero se muestra conciliador ('el bueno') para ganarse la confianza.", counter: "Identificar la táctica en voz alta de forma profesional y negociar únicamente bajo bases objetivas." },
        { nombre: "El Frente Ruso", definicion: "Presentar al opositor dos propuestas de las cuales una es terrible y la otra mala, obligándole a aceptar la mala para evitar el peor escenario.", counter: "Rechazar ambas opciones y presentar una tercera opción colaborativa generada por uno mismo." },
        { nombre: "El Farol (Bluff)", definicion: "Una de las partes exige explícitamente mejorar el ofrecimiento, mintiendo o exagerando que tiene ofertas de terceros más ventajosas.", counter: "Pedir detalles específicos y documentación del tercero, o continuar con tu plan B si no ceden." },
        { nombre: "El Enlace", definicion: "Centrarse y aferrarse a un punto cuya debilidad en la postura del otro es evidente, con el fin de forzar concesiones en otros temas.", counter: "Aislar ese punto débil, solucionarlo por separado y no permitir que contamine el resto de temas." },
        { nombre: "Apuntar al Corazón", definicion: "Despertar compasión en la contraparte relacionando el conflicto con posibles efectos caóticos o sumamente negativos para el negociador.", counter: "Mostrar empatía por la situación personal, pero mantener la negociación sobre la base del problema y los datos." },
        { nombre: "Bolsillos Vacíos", definicion: "Convencer a la otra parte de que realmente se quiere llegar a un acuerdo, pero que no hay recursos ni presupuesto para dar más, buscando que reduzcan sus exigencias.", counter: "Proponer reestructurar el alcance, plazos o trueques no monetarios (tiempo, volumen, publicidad) en lugar de bajar el precio." },
        { nombre: "La Pluma en el Aire", definicion: "Pedir concesiones adicionales de última hora justo antes de firmar, cuando la otra parte ya siente que ha ganado y está ansiosa por terminar.", counter: "Mantenerse firme y decir: 'Excelente, cerramos el acuerdo tal como está redactado o reabrimos toda la negociación'." },
        { nombre: "Falta de Autoridad", definicion: "Negociar todo y, al llegar al acuerdo, decir que se debe consultar a una autoridad superior (gerencia o junta directiva) para presionar a más concesiones.", counter: "Establecer la capacidad de decisión de los presentes en la etapa de 'Reglas Básicas' antes de empezar." }
      ]
    },
    estrategias: {
      title: "3. Estrategias de Negociación Ganar-Ganar",
      conceptosBasicos: [
        { concepto: "Negociación", definicion: "Proceso de diálogo voluntario para llegar a un acuerdo aceptable entre personas con objetivos diferentes.", ejemplo: "Dos estudiantes quieren el mismo salón de proyectos y negocian turnos." },
        { concepto: "Posición", definicion: "Lo que dices que quieres. Tu demanda inicial rígida.", ejemplo: "'¡Quiero el salón toda la mañana del viernes!'" },
        { concepto: "Interés", definicion: "La razón real detrás de la posición. Lo que realmente necesitas. Permite flexibilidad y soluciones creativas.", ejemplo: "Necesitas terminar la presentación antes de tu clase del viernes a las 11 am." },
        { concepto: "Alternativas", definicion: "Las opciones de las que dispones fuera de la mesa si la negociación actual falla (tu Plan B). Da poder y determina tu límite.", ejemplo: "Usar la biblioteca ruidosa o trabajar desde casa sin internet." }
      ],
      herramientas: [
        {
          tipo: "1. Herramientas Conceptuales",
          desc: "Permiten comprender la estructura teórica de la negociación colaborativa.",
          ejemplo: "Distinguir de manera clara entre posiciones e intereses en cada parte de la mesa."
        },
        {
          tipo: "2. Herramientas Actitudinales",
          desc: "La actitud es tan clave como la aptitud. Involucra validar al interlocutor.",
          ejemplo: "¿Considero al otro un interlocutor válido? ¿Puedo mantener la calma y empatía ante su enojo?"
        },
        {
          tipo: "3. Herramientas Comunicacionales",
          desc: "Elementos para facilitar el intercambio de información y entendimiento.",
          ejemplo: "Formular preguntas abiertas, usar escucha activa, no atacar la posición del otro y replantear el problema."
        },
        {
          tipo: "4. Herramientas Procedimentales",
          desc: "Decisiones estratégicas sobre la logística y formato de la negociación.",
          ejemplo: "¿Voy solo o en equipo? ¿Cito formal o informalmente? ¿Cuándo conviene realizar reuniones paralelas?"
        }
      ],
      ganarGanarTacticas: [
        { num: 1, tactica: "Escucha activa + Preguntas abiertas", desc: "Permite explorar los intereses de la contraparte en lugar de chocar con sus posiciones." },
        { num: 2, tactica: "Separar a las personas del problema", desc: "Ser blando con las personas (empatía, respeto) pero duro y objetivo con el problema a resolver." },
        { num: 3, tactica: "Enfocarse en intereses, no en posiciones", desc: "Preguntar '¿Para qué?' o '¿Por qué?' quieren lo que piden para encontrar soluciones alternativas compatibles." },
        { num: 4, tactica: "Generar opciones de mutuo beneficio", desc: "Hacer lluvias de ideas conjuntas antes de tomar decisiones finales para agrandar el pastel." },
        { num: 5, tactica: "Usar criterios objetivos", desc: "Basar el acuerdo en estándares independientes (precios de mercado, ley, opiniones técnicas, precedentes)." },
        { num: 6, tactica: "Logrolling (Intercambio de concesiones)", desc: "Intercambiar asuntos que son de baja prioridad para ti pero de alta prioridad para el otro, y viceversa." },
        { num: 7, tactica: "Ampliar el tiempo o recursos", desc: "Si el conflicto es por falta de recursos inmediatos, buscar plazos de pago o recursos alternativos." },
        { num: 8, tactica: "Acuerdos condicionales y de contingencia", desc: "Estructurar cláusulas de 'si pasa X, entonces hacemos Y' para mitigar el riesgo si hay desconfianza." }
      ]
    }
  },

  // 2. BANCO DE TARJETAS DE MEMORIA (FLASHCARDS)
  flashcards: [
    { id: 1, category: "Naturaleza", question: "¿Qué define el Modelo Thomas-Kilmann?", answer: "Es un marco que evalúa el comportamiento de una persona ante situaciones de conflicto basado en dos dimensiones: Asertividad (grado en que intenta satisfacer sus propios intereses) y Cooperación (grado en que intenta satisfacer los intereses del otro)." },
    { id: 2, category: "Naturaleza", question: "¿Cuál es el lema y características del estilo 'Acomodar'?", answer: "Lema: 'Yo pierdo, tú ganas'. Se caracteriza por una baja asertividad y alta cooperación. Cede para conservar la relación y armonía del grupo, aunque posterga sus propias metas." },
    { id: 3, category: "Naturaleza", question: "¿Cuál es el lema y características del estilo 'Colaborar'?", answer: "Lema: 'Yo gano, tú ganas'. Alta asertividad y alta cooperación. Integra las necesidades y puntos de vista de ambas partes para crear soluciones innovadoras. Consume mucho tiempo." },
    { id: 4, category: "Naturaleza", question: "¿Cuáles son las 6 etapas del proceso de negociación según el primer PDF?", answer: "1. Preparación, 2. Contacto, 3. Apertura, 4. Desarrollo, 5. Cierre, 6. Seguimiento." },
    { id: 5, category: "Planificación", question: "¿Qué significa MAPAN (o BATNA en inglés)?", answer: "Significa 'Mejor Alternativa Para un Acuerdo Negociado'. Es el plan de acción de repuesto del que dispones de forma realista si la negociación actual fracasa. Determina tu límite mínimo y tu nivel de poder." },
    { id: 6, category: "Planificación", question: "¿Qué diferencia a la negociación distributiva de la integrativa?", answer: "La distributiva se enfoca en reclamar valor (ganar-perder, recursos fijos, posiciones rígidas, corto plazo). La integrativa se enfoca en crear valor (ganar-ganar, agrandar el pastel, enfocada en intereses, relación de largo plazo)." },
    { id: 7, category: "Planificación", question: "¿En qué consiste la táctica de negociación 'El Ancla'?", answer: "Establecer una oferta inicial extrema (muy alta o muy baja) para fijar el rango mental de negociación. Las propuestas subsecuentes se comparan con esta cifra de referencia." },
    { id: 8, category: "Planificación", question: "¿Cómo se combate la táctica 'Bolsillos Vacíos'?", answer: "No bajando el precio automáticamente. Se debe proponer reestructurar el acuerdo: reducir el volumen, extender los tiempos de entrega, quitar servicios adicionales o pedir trueques de valor no monetario." },
    { id: 9, category: "Estrategias", question: "¿Cuál es la diferencia crítica entre Posición e Interés?", answer: "La Posición es 'lo que dices que quieres' (la demanda concreta y rígida). El Interés es 'la razón real de por qué lo quieres' (necesidades, miedos o deseos subyacentes). Resolver intereses permite acuerdos creativos ganar-ganar." },
    { id: 10, category: "Estrategias", question: "¿Qué es la técnica del 'Logrolling'?", answer: "Consiste en un intercambio inteligente de concesiones. Tú cedes en un tema que es muy importante para el otro pero poco importante para ti, y la otra parte hace lo mismo en un tema invertido." },
    { id: 11, category: "Estrategias", question: "¿Cuáles son las 4 herramientas de la negociación colaborativa?", answer: "1. Conceptuales (saber la teoría), 2. Actitudinales (respeto y validación mutua), 3. Comunicacionales (preguntas, escucha activa) y 4. Procedimentales (logística y reglas de reunión)." },
    { id: 12, category: "Planificación", question: "¿Qué es la táctica de 'La Pluma en el Aire'?", answer: "Consiste en pedir concesiones menores en el último instante antes de firmar, aprovechando que el oponente ya está relajado mentalmente y ansioso por cerrar." }
  ],

  // 3. CUESTIONARIO INTERACTIVO (QUIZ)
  quiz: [
    {
      id: 1,
      question: "Si te enfrentas a una situación de conflicto en la cual la velocidad en la toma de decisión es vital (por ejemplo, una emergencia médica o de seguridad), ¿qué estilo de Thomas-Kilmann es el más adecuado?",
      options: [
        "Acomodar, porque mantiene la calma en el grupo.",
        "Evitar, porque permite enfriar el clima emocional.",
        "Competir, porque permite una resolución unilateral rápida y firme ante emergencias.",
        "Comprometer, porque busca un punto medio rápidamente."
      ],
      correct: 2,
      explanation: "El modelo Thomas-Kilmann indica que 'Competir' (Alta asertividad, baja cooperación) tiene la ventaja de una resolución rápida en emergencias, permitiendo defender posiciones vitales de forma unilateral."
    },
    {
      id: 2,
      question: "En una negociación entre un proveedor y una fábrica en Gamarra, el proveedor dice: 'Solo te puedo vender el hilo a 20 soles el kilo'. Esto corresponde a:",
      options: [
        "Un Interés real de la empresa.",
        "Una Posición rígida inicial.",
        "Una Alternativa de negociación.",
        "Un MAPAN."
      ],
      correct: 1,
      explanation: "La posición es 'lo que dices que quieres' de manera rígida. Al fijar un precio inamovible como demanda inicial, el proveedor está planteando una posición. El interés subyacente podría ser cubrir sus costos fijos o rentabilidad."
    },
    {
      id: 3,
      question: "Si durante una negociación descubres que no hay forma de llegar a un acuerdo y decides retirarte para trabajar con un proveedor alternativo con el que ya tienes un pre-acuerdo estable. Este plan de escape se denomina:",
      options: [
        "Posición de inicio.",
        "Interés común.",
        "Concesión mutua.",
        "MAPAN (Mejor Alternativa Para un Acuerdo Negociado)."
      ],
      correct: 3,
      explanation: "El MAPAN (o BATNA) es tu 'Plan B': la mejor alternativa realista fuera de la mesa de negociación si el acuerdo actual no se materializa."
    },
    {
      id: 4,
      question: "Tu contraparte en una mesa de negociación empieza a quejarse diciendo de forma dramática que si no le das el descuento su área quebrará y sus empleados perderán el empleo. ¿Qué táctica está utilizando?",
      options: [
        "El Frente Ruso.",
        "Apuntar al Corazón.",
        "El Farol.",
        "La Pluma en el Aire."
      ],
      correct: 1,
      explanation: "La táctica 'Apuntar al Corazón' consiste en intentar despertar la compasión o culpa en la contraparte, vinculando el conflicto a efectos negativos y caóticos para influir en las concesiones."
    },
    {
      id: 5,
      question: "¿Cuál es la esencia de la negociación integradora en contraste con la distributiva?",
      options: [
        "Centrarse en las posiciones para que nadie ceda demasiado.",
        "Agrandar el pastel buscando satisfacer los intereses reales de ambas partes (Ganar-Ganar).",
        "Dividir el pastel a la mitad exactamente en la primera oferta.",
        "Ocultar toda la información posible para evitar que el otro tome ventaja."
      ],
      correct: 1,
      explanation: "La negociación integrativa busca la cooperación mutua centrada en intereses para expandir el pastel y crear soluciones donde todos obtengan beneficios sustanciales."
    },
    {
      id: 6,
      question: "En las Etapas de la Negociación de la Naturaleza (PDF 5), ¿en qué fase se definen las necesidades encubiertas y se sondean los recursos de ambas partes?",
      options: [
        "Apertura",
        "Contacto",
        "Desarrollo",
        "Seguimiento"
      ],
      correct: 2,
      explanation: "En la fase de Desarrollo, el objetivo es identificar las necesidades encubiertas de la contraparte y de uno mismo, sondeando los recursos disponibles para satisfacer a ambos."
    },
    {
      id: 7,
      question: "Si tu contraparte aplica la táctica del 'Bueno y el Malo', ¿cuál es la mejor respuesta estratégica?",
      options: [
        "Enojarte con el malo e intentar agradar al bueno.",
        "Identificar públicamente la táctica y exigir negociar sobre bases objetivas.",
        "Aplicar también la táctica del bueno y el malo con tu equipo.",
        "Ceder inmediatamente ante el bueno para terminar la reunión."
      ],
      correct: 1,
      explanation: "La mejor defensa contra tácticas manipuladoras como 'El Bueno y el Malo' es identificarlas racionalmente y reenfocar la mesa de negociación hacia datos y criterios objetivos."
    },
    {
      id: 8,
      question: "¿Qué es el 'Logrolling' en las estrategias Ganar-Ganar?",
      options: [
        "Una técnica para alargar la reunión hasta cansar al rival.",
        "Una táctica para obligar al otro a aceptar una mala propuesta.",
        "El intercambio de concesiones en temas con prioridades invertidas para las partes.",
        "Registrar todos los acuerdos en un libro de actas oficial."
      ],
      correct: 2,
      explanation: "El Logrolling es negociar paquetes de temas donde intercambias concesiones: cedes en lo que es prioritario para el otro y de bajo costo para ti, a cambio de recibir concesiones en lo que a ti te importa mucho."
    }
  ],

  // 4. SIMULADOR DE CASOS PRÁCTICOS (ROLEPLAYING)
  cases: [
    {
      id: "caso1",
      title: "Caso 1: Crisis por Horno en Fábrica de Alimentos",
      description: "Conflicto en Alimentos Andinos S.A. (La Molina) por un horno clave. Javier Morales (turno diurno) necesita el 100% de capacidad para un pedido urgente de 8,000 kg a EE.UU. (plazo 48h, multa de S/15,000). El horno está desgastado y Carla Vargas (turno nocturno) exige 4 horas diarias de mantenimiento por fallos previos (que costaron S/40,000) y reclamos sindicales. Presupuesto anual de mantenimiento: S/50,000. Alternativa: subcontratar horneado a S/5 por kg o comprar horno nuevo por S/300,000 (demora 3 meses).",
      role: "Gerente / Mediador de la Planta",
      introduction: "Como gerente, tienes a Javier y a Carla en tu oficina discutiendo acaloradamente. El cliente de EE.UU. amenaza con cancelar relaciones. ¿Cómo inicias la mediación?",
      steps: [
        {
          id: 1,
          question: "Paso 1: Apertura de la reunión",
          options: [
            {
              text: "Ordenar a Carla suspender el mantenimiento por 48 horas. La entrega a EE.UU. es prioridad absoluta.",
              feedback: "Decisión Competitiva. Javier está feliz, pero Carla se enfurece y advierte que el sindicato detendrá operaciones si el horno falla y pone en riesgo la seguridad.",
              metrics: { assertiveness: 90, cooperation: 10, relation: -30, agreement: 40 }
            },
            {
              text: "Pedir a ambos que expongan sus necesidades reales de forma calmada para entender el fondo.",
              feedback: "Decisión Colaborativa. Ambos se calman. Javier expone la penalidad de S/15,000 y Carla detalla las pérdidas previas de S/40,000 y el riesgo de avería total.",
              metrics: { assertiveness: 50, cooperation: 80, relation: 20, agreement: 20 }
            },
            {
              text: "Decir que no te meterás en disputas operativas y que ellos deben solucionarlo y darte una respuesta en 1 hora.",
              feedback: "Decisión Evitativa. Ambos se van molestos y continúan discutiendo sin llegar a nada. El tiempo corre.",
              metrics: { assertiveness: 10, cooperation: 10, relation: -10, agreement: 0 }
            }
          ]
        },
        {
          id: 2,
          question: "Paso 2: Exploración de alternativas",
          options: [
            {
              text: "Proponer subcontratar la mitad del horneado (4,000 kg) a S/5 el kilo (Costo: S/20,000) para bajar la carga del horno y permitir a Carla hacer su mantenimiento.",
              feedback: "Decisión Integradora. El costo es de S/20,000, pero evitas la penalidad de S/15,000, salvas la cuenta del cliente de EE.UU. y mantienes el horno seguro.",
              metrics: { assertiveness: 70, cooperation: 90, relation: 30, agreement: 70 }
            },
            {
              text: "Exigir a Carla que reduzca el mantenimiento a solo 1 hora al día durante los próximos 3 días a cambio de pagar horas extra de supervisión.",
              feedback: "Decisión de Compromiso. Carla acepta a regañadientes, pero avisa que si hay fallas, la responsabilidad recaerá sobre ti.",
              metrics: { assertiveness: 60, cooperation: 50, relation: 0, agreement: 60 }
            }
          ]
        },
        {
          id: 3,
          question: "Paso 3: Cierre del Acuerdo",
          options: [
            {
              text: "Aprobar el presupuesto de subcontratación parcial de S/20,000 usando fondos de contingencia, y programar la compra del horno nuevo de S/300,000 para solucionar el problema en 3 meses.",
              feedback: "Solución Excelente. Resolviste el problema de corto plazo (EE.UU. y mantenimiento) y planificaste el largo plazo.",
              metrics: { assertiveness: 100, cooperation: 100, relation: 40, agreement: 100 }
            },
            {
              text: "Obligar a Javier a cancelar el pedido a EE.UU. y pagar la penalidad de S/15,000 para cuidar el horno a toda costa.",
              feedback: "Solución de Acomodación Extrema. La fábrica pierde dinero y al cliente clave, aunque el horno no corre riesgos de dañarse.",
              metrics: { assertiveness: 10, cooperation: 70, relation: 10, agreement: 50 }
            }
          ]
        }
      ]
    },
    {
      id: "caso2",
      title: "Caso 2: Disputa de Comisiones en Ventas",
      description: "En Distribuidora Norte (Lima), el equipo cierra un contrato de S/50,000 con un supermercado. Roberto Guzmán (vendedor senior) lideró 8 reuniones (40 horas de trabajo); Laura Peña (junior) generó el lead inicial clave en LinkedIn. La política de comisiones de la empresa es ambigua ('reparto proporcional'). Roberto exige recibir el 70% de la comisión (S/17,500 de S/25,000 totales); Laura exige un reparto equitativo 50-50. La tensión es alta, Laura amenaza con renunciar y el equipo está desmotivado.",
      role: "Gerente de Ventas / Mediador",
      introduction: "Roberto y Laura entran a tu oficina. Roberto argumenta su experiencia y las 40 horas invertidas. Laura argumenta que sin su contacto en LinkedIn no habría negocio. ¿Qué haces?",
      steps: [
        {
          id: 1,
          question: "Paso 1: Postura inicial",
          options: [
            {
              text: "Darle la razón a Roberto y asignarle el 70% debido a su antigüedad y horas trabajadas.",
              feedback: "Estilo Competitivo/Jerárquico. Roberto se siente respaldado, pero Laura se siente infravalorada y comienza a buscar otro empleo.",
              metrics: { assertiveness: 80, cooperation: 20, relation: -40, agreement: 50 }
            },
            {
              text: "Proponer un reparto 50-50 estricto para evitar conflictos y aplicar igualdad.",
              feedback: "Acomodación / Solución Fácil. Laura está conforme, pero Roberto se siente sumamente frustrado e indignado porque su esfuerzo de 40h valió igual que un click.",
              metrics: { assertiveness: 20, cooperation: 80, relation: -10, agreement: 50 }
            },
            {
              text: "Reunirlos a ambos y pedirles que expliquen qué es lo que realmente valoran del aporte del otro en este negocio.",
              feedback: "Estilo Colaborativo. Roberto admite que el lead de Laura fue con un directivo clave de compras. Laura admite que ella no habría sabido cómo armar la propuesta técnica compleja.",
              metrics: { assertiveness: 50, cooperation: 90, relation: 30, agreement: 30 }
            }
          ]
        },
        {
          id: 2,
          question: "Paso 2: Generar opciones creativas",
          options: [
            {
              text: "Proponer un reparto 60% para Roberto y 40% para Laura, y que Laura sea asignada oficialmente para co-liderar la cuenta y ganar experiencia.",
              feedback: "Estilo Integrativo / Logrolling. Roberto cede un 10% de su pretensión a cambio de que Laura asuma tareas administrativas de la cuenta. Laura gana más del 30% inicial y obtiene plan de desarrollo.",
              metrics: { assertiveness: 80, cooperation: 90, relation: 40, agreement: 80 }
            },
            {
              text: "Dividir la comisión 50-50 pero que Roberto se quede con los puntos de métricas de ventas individuales para su bono anual.",
              feedback: "Compromiso. Ambos obtienen algo de valor diferente y se reduce el conflicto financiero directo.",
              metrics: { assertiveness: 60, cooperation: 60, relation: 10, agreement: 70 }
            }
          ]
        },
        {
          id: 3,
          question: "Paso 3: Regla del Futuro",
          options: [
            {
              text: "Establecer una nueva política de comisiones clara para la distribuidora: 15% para el generador del lead, 65% para el cerrador y 20% para soporte técnico.",
              feedback: "Excelente Cierre de Proceso. Solucionaste el conflicto actual y fijaste reglas básicas claras para evitar futuras disputas organizacionales.",
              metrics: { assertiveness: 100, cooperation: 100, relation: 45, agreement: 100 }
            },
            {
              text: "Dejar la política ambigua como está para 'evaluar caso por caso' en el futuro.",
              feedback: "Evitación Organizacional. Esto garantiza más conflictos idénticos el próximo mes.",
              metrics: { assertiveness: 20, cooperation: 20, relation: -20, agreement: 40 }
            }
          ]
        }
      ]
    },
    {
      id: "caso3",
      title: "Caso 3: Alianza de Marketing Digital",
      description: "Negociación de alianza entre Marketingpro (agencia local con 50,000 seguidores en Perú) y Technova (startup de Inteligencia Artificial). Buscan lanzar un proyecto piloto de S/100,000 en 3 meses. Ana López (Marketingpro) propone ganancias 60-40 a su favor debido a su cartera de clientes. Miguel Ruiz (Technova) contraoferta 40-60 a su favor debido a que su software de IA es el core tecnológico. Alternativas (BATNA): Marketingpro puede contratar programadores estándar (menor calidad de IA). Technova tiene alianzas en México pero ninguna en Perú. Presupuesto inicial compartido: S/50,000 cada uno.",
      role: "Ana López (Marketingpro)",
      introduction: "Miguel Ruiz te propone iniciar el piloto, pero se mantiene firme en que la tecnología de IA merece el 60% de los ingresos. ¿Cómo respondes?",
      steps: [
        {
          id: 1,
          question: "Paso 1: Manejar las posturas iniciales",
          options: [
            {
              text: "Decirle a Miguel que sin tus clientes en Perú su software no vale nada localmente, por lo que mantienes tu demanda de 60% o cancelas la alianza.",
              feedback: "Postura Competitiva/Distributiva. Miguel se tensiona y menciona que puede buscar otra agencia en Perú, aunque sabe que le tomará 6 meses.",
              metrics: { assertiveness: 90, cooperation: 10, relation: -30, agreement: 30 }
            },
            {
              text: "Proponer analizar los costos y aportes de cada uno para ver si el reparto se puede basar en hitos de desempeño en lugar de porcentajes fijos.",
              feedback: "Postura Colaborativa. Miguel acepta. Se dan cuenta de que ambos asumen riesgos y que necesitan trabajar en confianza.",
              metrics: { assertiveness: 60, cooperation: 85, relation: 25, agreement: 25 }
            }
          ]
        },
        {
          id: 2,
          question: "Paso 2: Ampliar el pastel (Creación de Valor)",
          options: [
            {
              text: "Aceptar un reparto 50-50 sobre los ingresos del piloto de S/100,000, pero incluir una cláusula donde Technova otorgue a Marketingpro licencia exclusiva de su software en Perú por 1 año.",
              feedback: "Estrategia Ganar-Ganar (Logrolling). Cedes un 10% del piloto inmediato, pero ganas una ventaja competitiva masiva y exclusividad en el mercado peruano.",
              metrics: { assertiveness: 90, cooperation: 90, relation: 40, agreement: 80 }
            },
            {
              text: "Acordar un 45-55 a favor de Technova y que ellos asuman S/10,000 adicionales del costo operativo de marketing.",
              feedback: "Compromiso financiero. Ajuste rápido del flujo de caja, aunque no genera valor estratégico de largo plazo.",
              metrics: { assertiveness: 70, cooperation: 70, relation: 15, agreement: 70 }
            }
          ]
        },
        {
          id: 3,
          question: "Paso 3: Acuerdo Condicional",
          options: [
            {
              text: "Redactar un acuerdo de contingencia: si el piloto supera las metas en 20%, el reparto de los siguientes contratos pasa a 50-50; si no las alcanza, se mantiene 45-55.",
              feedback: "Excelente uso de Acuerdos de Contingencia. Resuelve la incertidumbre y motiva a ambas partes a colaborar al máximo.",
              metrics: { assertiveness: 100, cooperation: 100, relation: 45, agreement: 100 }
            },
            {
              text: "Firmar sin cláusulas de futuro, asumiendo que ya verán qué hacer después del piloto.",
              feedback: "Planificación débil. Deja abierta la puerta a una nueva negociación conflictiva en 3 meses.",
              metrics: { assertiveness: 30, cooperation: 40, relation: -10, agreement: 60 }
            }
          ]
        }
      ]
    },
    {
      id: "caso4",
      title: "Caso 4: Equipo Híbrido Logístico",
      description: "Logiperú (La Molina) busca optimizar rutas para reducir un 15% de costos (proyecto de S/200,000, 6 semanas de plazo). Diego Salazar (gerente en Lima) es flexible y relacional, prefiere reuniones informales y comunicación fluida. Elena Vargas (consultora externa en España, remota) es sumamente estructurada y exige reportes semanales rigurosos y agendas estrictas de reunión. Los choques culturales y de estilo frenan el avance del proyecto, arriesgando multas del cliente final. Recursos: S/20,000 para software. Alternativa: reemplazar a Elena demora 1 mes y cuesta S/30,000 adicionales.",
      role: "Mediador Organizacional",
      introduction: "El proyecto lleva 2 semanas de retraso. Diego se queja de que Elena es una burócrata rígida. Elena se queja de que Diego es informal e impuntual. ¿Cómo intervienes?",
      steps: [
        {
          id: 1,
          question: "Paso 1: Diagnóstico y actitud",
          options: [
            {
              text: "Despedir a Elena inmediatamente. La cultura interna de Logiperú debe respetarse por sobre los consultores externos.",
              feedback: "Acción Competitiva Excesiva. Pierdes S/30,000 adicionales y el proyecto se retrasa 1 mes más por la búsqueda del reemplazo. El cliente final cobrará la multa.",
              metrics: { assertiveness: 70, cooperation: 10, relation: -40, agreement: 20 }
            },
            {
              text: "Reunir a ambos y explicarles las diferencias culturales entre el estilo formal-estructurado de España y el relacional-flexible de Perú, validando ambos enfoques.",
              feedback: "Herramienta Actitudinal y Comunicacional. Ambos entienden que no es un ataque personal, sino un choque de estilos de trabajo.",
              metrics: { assertiveness: 60, cooperation: 90, relation: 40, agreement: 40 }
            }
          ]
        },
        {
          id: 2,
          question: "Paso 2: Reglas básicas de comunicación",
          options: [
            {
              text: "Establecer un término medio: solo 1 reunión formal semanal de 30 minutos los lunes (estilo Elena) y comunicación libre por WhatsApp el resto de la semana (estilo Diego).",
              feedback: "Compromiso Procedimental. Se reduce el desgaste de reuniones pero se mantiene el flujo de información estructurada.",
              metrics: { assertiveness: 75, cooperation: 85, relation: 30, agreement: 80 }
            },
            {
              text: "Exigir a Diego que se adapte 100% a las plantillas e informes de Elena para asegurar la calidad de la consultoría.",
              feedback: "Acomodación unilateral forzada. Diego se frustrará y omitirá detalles en las plantillas por falta de tiempo.",
              metrics: { assertiveness: 30, cooperation: 70, relation: 10, agreement: 60 }
            }
          ]
        },
        {
          id: 3,
          question: "Paso 3: Monitoreo y herramientas",
          options: [
            {
              text: "Implementar un tablero visual en la nube (Trello/Asana) usando los S/20,000 del software de rutas para automatizar el seguimiento. Así Diego no hace reportes manuales y Elena ve el avance en tiempo real.",
              feedback: "Solución de Ganar-Ganar Increíble. Usaste la tecnología como herramienta procedimental para eliminar la fricción humana y optimizar los procesos.",
              metrics: { assertiveness: 100, cooperation: 100, relation: 50, agreement: 100 }
            },
            {
              text: "Dejar que sigan enviando correos y Word adjuntos y esperar que la relación mejore sola.",
              feedback: "Falta de seguimiento. La fricción persistirá y el proyecto corre peligro de fracasar.",
              metrics: { assertiveness: 20, cooperation: 20, relation: -20, agreement: 40 }
            }
          ]
        }
      ]
    }
  ]
};

// Exportar datos si estamos en Node.js o declarar global en navegador
if (typeof module !== 'undefined' && module.exports) {
  module.exports = STUDY_DATA;
} else {
  window.STUDY_DATA = STUDY_DATA;
}
