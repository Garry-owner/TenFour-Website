import { en } from '@/lib/copy/en'

export const es: typeof en = {
  chrome: {
    skip: 'Saltar al contenido',
    nav: [
      { path: '/how-it-works', label: 'Cómo funciona' },
      { path: '/pricing', label: 'Precios' },
      { path: '/about', label: 'Nosotros' },
      { path: '/roger', label: 'Conoce a Roger' },
      { path: '/faq', label: 'Preguntas' },
    ],
    bookDemo: 'Aparta un lugar de fundador',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    footerBlurb:
      'Texto de regreso por llamada perdida para contratistas de Texas. Hecho en Terrell, TX. Los números de quienes te llaman nunca se venden ni se comparten.',
    footerTagline: 'Nosotros cubrimos el segundo turno para que tú no tengas que hacerlo.',
    navigate: 'Navegación',
    coverage: 'Cobertura destacada',
    coverageNote: 'Para oficios de servicio en el hogar en el metroplex de DFW.',
    contact: 'Contacto',
    privacy: 'Política de privacidad',
    terms: 'Términos del servicio',
    rights: 'Todos los derechos reservados.',
    homeLabel: 'Inicio de TenFour Systems',
    logoAlt: 'Logotipo de TenFour Systems',
    theme: 'Cambiar tema',
    callLabel: 'Llama a TenFour al (469) 837-5820',
    callTitle: '(469) 837-5820',
    tradeIn: (trade: string, city: string) => `${trade} en ${city}`,
    allAreas: 'Ver todas las áreas',
  },
  cta: {
    title: 'Deja de perder trabajos por el buzón.',
    subtitle:
      'TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo.',
    book: 'Aparta un lugar de fundador',
    pricing: 'Ver precios',
  },
  hero: {
    badge: 'Pendiente de llamadas perdidas',
    title: 'Texto de regreso por llamada perdida para negocios de servicio en el hogar en Texas',
    taglineBefore: 'Nosotros cubrimos el ',
    taglineEmphasis: 'segundo turno',
    taglineAfter: ' para que tú no tengas que hacerlo.',
    body: 'Cuando no alcanzas a contestar, Roger le escribe a quien llamó, le hace unas preguntas y te pasa el prospecto.',
    rogerAlt: 'Roger',
    roger:
      'El nombre viene de un código viejo de radio, ten-four, mensaje recibido. Ese es todo el trabajo de Roger. No duerme, no sale a comer y no deja que una llamada perdida se enfríe.',
    primary: 'Aparta un lugar de fundador',
    secondary: 'Mira a Roger en acción',
    stats: [
      { k: 'Mediodía o medianoche', v: 'Cubierto' },
      { k: 'Rápido', v: 'Velocidad del texto' },
    ],
  },
  industries: {
    eyebrow: 'Hecho para los oficios',
    description:
      'Pensado para negocios de servicio en el hogar, donde una llamada perdida es un trabajo perdido.',
    items: [
      'Techos',
      'HVAC',
      'Plomería',
      'Electricidad',
      'Restauración',
      'Puertas de garaje',
      'Jardinería',
      'Control de plagas',
      'Paneles solares',
      'Reparación de cimientos',
      'Cercas',
      'Servicio de árboles',
      'Contratista general',
    ],
  },
  problem: {
    eyebrow: 'El problema',
    title: 'El teléfono suena después de las 5. Nadie contesta. El trabajo se va.',
    description:
      'El dueño no puede vivir pegado al teléfono, pero el cliente espera que alguien le hable en cuanto algo se descompone.',
    note: 'Fuente del 27%: investigación de Invoca sobre llamadas a negocios de servicio en el hogar (2024, en inglés).',
    sourceLabel: 'Leer el artículo de Invoca',
    sourceUrl: 'https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses',
    cards: [
      {
        stat: '27%',
        label: 'de las llamadas a negocios de servicio en el hogar no se contestan',
        body: 'Cada timbre que cae en el buzón es un cliente que puede marcar el siguiente nombre de la lista.',
      },
      {
        stat: '<3%',
        label: 'de quienes caen en el buzón dejan un mensaje',
        body: 'La mayoría de quienes llegan al buzón cuelgan y marcan el siguiente nombre de la lista.',
      },
      {
        stat: 'Una llamada',
        label: 'puede ser un trabajo grande',
        body: 'Una sola llamada de emergencia que se pierde puede mandar un trabajo grande directo con la competencia.',
      },
    ],
  },
  capabilities: {
    eyebrow: 'El sistema',
    title: 'Quien llamó recibe un texto de regreso, en automático',
    description:
      'Cuando nadie puede tomar el teléfono, TenFour le escribe a quien llamó, para que tu cuadrilla siga en el techo y no en la llamada.',
    items: [
      {
        title: 'Le escribe a tus llamadas perdidas',
        body: 'Cuando tu teléfono se queda sin contestar, Roger le escribe rápido a esa persona, también de noche y en fin de semana. Sin música de espera y sin buzón muerto.',
      },
      {
        title: 'Califica al prospecto',
        body: 'Hace las preguntas de tu oficio: tipo de servicio, ubicación y urgencia.',
      },
      {
        title: 'Te deja un prospecto listo',
        body: 'Califica a quien llamó y le manda tu enlace para agendar cuando lo tienes. Si no, te deja lo que necesitas para agendar el trabajo tú mismo.',
      },
      {
        title: 'Confirma la solicitud',
        body: 'Le manda un texto confirmando que su solicitud llegó y que alguien le va a dar seguimiento.',
      },
      {
        title: 'Avisa a tu equipo',
        body: 'Cada prospecto calificado te llega con la conversación por texto y los datos que importan.',
      },
      {
        title: 'Se siente como tu negocio',
        body: 'El guion y el tono del texto se ajustan a tu negocio, para que quien escribió sienta que habla contigo.',
      },
    ],
  },
  proof: {
    items: [
      {
        k: 'Capturadas',
        v: 'Llamadas perdidas fuera de horario',
        note: 'noches, fines de semana y días festivos',
      },
      {
        k: 'Más rápido',
        v: 'Rápido, no horas después',
        note: 'un texto de regreso mientras quien llamó sigue buscando',
      },
      {
        k: 'Calificados',
        v: 'Listos para ti',
        note: 'tu enlace, o un prospecto que tu equipo puede agendar',
      },
    ],
  },
  steps: {
    eyebrow: 'Cómo funciona',
    title: 'Listo rápido. Deja de perder prospectos.',
    description:
      'Sin aplicaciones que cuidar ni guiones que memorizar. Nosotros hacemos la conexión y tú recuperas tus tardes.',
    items: [
      {
        title: 'Vigilamos tu línea',
        body: 'Desviamos las llamadas perdidas de tu número actual. Conservas tu número, sin instalar ninguna aplicación.',
      },
      {
        title: 'Ajustamos a Roger',
        body: 'Escribimos el guion de texto de Roger para tu oficio y definimos las preguntas que hace.',
      },
      {
        title: 'Quien llamó recibe un texto',
        body: 'Quien llamó y no logró comunicarse recibe un texto en menos de 30 segundos preguntando qué necesita (fuga, daño por tormenta, techo nuevo, etc.).',
      },
      {
        title: 'Tú recibes el prospecto',
        body: 'Recibes el prospecto por texto y correo, con su nombre, su número y lo que necesita.',
      },
    ],
  },
  calculator: {
    eyebrow: 'Herramienta gratis',
    heading: '¿Cuánto te cuestan las llamadas perdidas?',
    trade: 'Oficio',
    choose: 'Elige tu oficio',
    calls: 'Llamadas perdidas por semana',
    value: 'Valor promedio del trabajo',
    rate: 'Llamadas perdidas que cerrarías',
    month: 'Estimado / mes',
    year: 'Estimado / año',
    formula:
      'fórmula: (llamadas perdidas por semana × 4.33 semanas) × tasa de cierre × valor promedio del trabajo.',
    estimate: 'Solo un estimado. Ajústalo a tu negocio.',
    sources:
      'Los valores de trabajo son promedios aproximados. Mueve las barras para ajustarlas a tu negocio.',
    trades: [
      'Techos',
      'HVAC',
      'Plomería',
      'Electricidad',
      'Restauración',
      'Puertas de garaje',
      'Jardinería',
      'Control de plagas',
      'Paneles solares',
      'Reparación de cimientos',
      'Cercas',
      'Servicio de árboles',
      'Contratista general',
    ],
  },
  race: {
    watching: 'PENDIENTE DE LLAMADAS PERDIDAS',
    onIt: 'ROGER YA LE ESCRIBIÓ',
    missed: 'Llamada perdida.',
    money: 'Hay dinero en juego.',
    ready: 'Prospecto enviado a ti.',
    caption: 'Tiempo desde que se perdió la llamada',
    example: 'Ejemplo',
    sequence: 'Secuencia después de la llamada perdida',
    avoided: 'EVITADO',
    steps: [
      'Llamada perdida',
      'El cliente cuelga',
      'Roger manda el texto',
      'Llama a la competencia',
      'Prospecto enviado a ti',
    ],
  },
  about: {
    eyebrow: 'Nosotros',
    title: 'Deja de perder trabajos por llamadas perdidas.',
    description:
      'TenFour Systems nació para el dueño que está en el techo, debajo del fregadero o dormido después de un día de 14 horas, y no alcanza a contestar.',
    storyEyebrow: 'Nuestra historia',
    storyTitle: 'Yo cubro el segundo turno para que tú no tengas que hacerlo',
    storyDescription:
      'Los dueños de negocios de servicio son de la gente más trabajadora que conozco. Pero el día no alcanza, y las llamadas no paran.',
    paragraphs: [
      'Armé TenFour Systems después de ver a buenos contratistas de aquí perder dinero de verdad por algo que sí tiene arreglo: el teléfono sonaba cuando nadie podía contestar. Una fuga a medianoche, una tormenta en sábado, un cliente que simplemente marca el siguiente nombre de la lista.',
      'Con más de 35 años en sistemas, y experiencia en seguros comerciales, estoy construyendo un sistema que sigue trabajando cuando tú ya cerraste turno. Cuando una llamada se queda sin contestar, le manda un texto a esa persona en el nombre de tu negocio, le hace unas preguntas por mensaje y después te pasa el prospecto con lo que necesitas para dar seguimiento.',
      'Me da orgullo estar en Terrell, Texas, sirviendo a negocios de servicio en el hogar que no quieren que un teléfono sonando se quede en nada.',
    ],
    valuesEyebrow: 'En qué creo',
    valuesTitle: 'Los principios detrás de Roger',
    values: [
      {
        title: 'En el aire fuera de horario',
        body: '«Ten-four» significa mensaje recibido. Esa es la idea: una llamada perdida recibe un texto en vez de silencio.',
      },
      {
        title: 'Más de 35 años en sistemas',
        body: 'Décadas armando y operando sistemas, más experiencia en seguros comerciales. Esto lo hizo alguien que entiende la automatización y también el riesgo.',
      },
      {
        title: 'La rapidez se queda con el trabajo',
        body: 'El primer negocio que le responde al cliente muchas veces se queda con el trabajo. TenFour te ayuda a que ese negocio seas tú.',
      },
    ],
    location: 'Con orgullo desde Terrell, Texas',
    ctaTitle: 'Que la próxima llamada perdida no se enfríe.',
    ctaSubtitle:
      'TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo.',
  },
  how: {
    eyebrow: 'Cómo funciona',
    title: 'Tu segundo turno, en automático',
    description:
      'TenFour vigila las llamadas perdidas en tu línea. Roger le escribe a cada persona, le hace unas preguntas, manda tu enlace para agendar cuando lo tienes, y si no, le pasa el prospecto a tu equipo.',
    flowEyebrow: 'El recorrido de la llamada',
    flowTitle: 'Qué pasa con una llamada perdida',
    flowDescription:
      'Este es el camino, de la llamada perdida a tu enlace para agendar, o a un prospecto que tu equipo puede agendar.',
    flow: [
      {
        title: 'Vigilamos tu línea',
        body: 'Desviamos las llamadas perdidas de tu número actual. Conservas tu número, sin instalar ninguna aplicación.',
      },
      {
        title: 'Ajustamos a Roger',
        body: 'Escribimos el guion de texto de Roger para tu oficio y definimos las preguntas que hace.',
      },
      {
        title: 'Quien llamó recibe un texto',
        body: 'Quien llamó y no logró comunicarse recibe un texto en menos de 30 segundos preguntando qué necesita (fuga, daño por tormenta, techo nuevo, etc.).',
      },
      {
        title: 'Tú recibes el prospecto',
        body: 'Recibes el prospecto por texto y correo, con su nombre, su número y lo que necesita.',
      },
    ],
    includedEyebrow: 'Qué incluye',
    includedTitle: 'Ayuda con las llamadas perdidas, sin la nómina',
    includedDescription:
      'Un solo sistema para la llamada perdida, el ida y vuelta del buzón y el desorden fuera de horario.',
    included: [
      'Guion de texto de regreso a la medida de tu oficio',
      'Calificación según tu zona de servicio',
      'Texto de confirmación de que la solicitud llegó',
      'Avisos del prospecto con la conversación por texto',
      'Responde por texto en el idioma de quien escribió',
    ],
  },
  pricing: {
    eyebrow: 'Precios',
    title: 'Precio fijo. Sin cuentas raras por llamada perdida.',
    description:
      'Un solo trabajo que se te habría ido puede pagar el mes. Nosotros hacemos la instalación. Roger no duerme, así que cada llamada perdida recibe un texto, de día o de noche.',
    tradeFrame:
      'Hecho para contratistas de Texas cuyo trabajo promedio es de $2,000 o más, así que una sola llamada salvada puede cubrir meses de Roger.',
    plans: [
      {
        name: 'Base',
        tag: 'Plan Base',
        price: '$299',
        cadence: '/mes',
        setup: '$299 de instalación, una sola vez',
        blurb:
          'Texto automático para llamadas perdidas, con bandeja de prospectos y seguimiento de estado.',
        features: [
          'Texto de regreso para llamadas perdidas',
          'Bandeja de prospectos y seguimiento de estado',
          'Incluye una asignación mensual de textos',
          'Conserva tu número de negocio (Roger usa una línea dedicada detrás de escena)',
        ],
        cta: 'Aparta un lugar de fundador',
      },
      {
        name: 'Pro',
        tag: 'Plan Pro',
        price: '$499',
        cadence: '/mes',
        setup: '$499 de instalación, una sola vez',
        blurb:
          'Todo lo de Base, más un seguimiento después de la tormenta para los oficios que dependen del clima.',
        features: [
          'Todo lo de Base',
          'Seguimiento después de la tormenta para oficios que dependen del clima',
          'Incluye una asignación mensual de textos más alta',
          'Soporte prioritario',
        ],
        cta: 'Aparta un lugar de fundador',
      },
      {
        name: 'Elite',
        tag: 'Cobertura completa',
        price: '$699',
        cadence: '/mes',
        setup: '$699 de instalación, una sola vez',
        blurb:
          'Todo lo de Pro, más un aviso por teléfono a tu equipo cuando el prospecto es urgente.',
        features: [
          'Todo lo de Pro',
          'Aviso por teléfono a tu equipo cuando el prospecto es urgente',
          'Incluye la asignación mensual de textos más alta',
          'Acompañamiento dedicado al empezar',
        ],
        cta: 'Aparta un lugar de fundador',
      },
    ],
    setupNote:
      'La instalación equivale a un mes de tu plan. Incluye escribir tu mensaje de respuesta y tus preguntas, y probar todo en tu línea. Pro y Elite tienen más que armar y probar, como el seguimiento después de la tormenta y el aviso de prospectos urgentes.',
    overageTitle: 'Mensajes extra',
    overageBody:
      'Los mensajes que pasen de la cuota del mes se cobran a 5 centavos cada uno. Se registran solos y se cobran al cierre del mes. Sin sorpresas y sin que se corte el servicio.',
    offerTitle: 'Oferta para los primeros clientes',
    offerBody:
      'Ahora estamos integrando a nuestros primeros 5 contratistas fundadores de Texas. Los clientes fundadores no pagan la instalación. Te pediremos comentarios honestos después de usarlo, sin obligación. Si más adelante te parece bien, nos encantaría tu permiso para compartir resultados. El plan mensual se paga completo desde el primer día.',
    contracts: 'Mes a mes. Sin contratos.',
    questions: '¿Dudas? Háblanos',
    ctaTitle: '¿No sabes qué plan te queda?',
    ctaSubtitle:
      'Cuéntanos tu volumen de llamadas y tu oficio. Te recomendamos la configuración correcta. TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo.',
  },
  roger: {
    eyebrow: 'Conoce a Roger',
    title: 'El que le escribe a tus llamadas perdidas',
    description: 'Roger es quien escribe cuando tu teléfono se queda sin contestar.',
    alt: 'Roger',
    paragraphs: [
      'El nombre viene de un código viejo de radio: ten-four, mensaje recibido. Ese es todo el trabajo de Roger. No duerme, no sale a comer y no deja que una llamada perdida se enfríe.',
      'Cuando una llamada a tu negocio se queda sin contestar, Roger le manda un texto rápido a esa persona, para que sea menos probable que marque el siguiente nombre de la lista. Hace unas preguntas de tu oficio, junta los datos que necesitas y te pasa el prospecto.',
      'Roger no contesta la llamada en vivo y no agenda la cita. Eso es de frente, y así está pensado. Lo que sí hace es escribir más rápido que un buzón de voz, y sale más barato que tener a alguien de tiempo completo en recepción.',
      'Roger es software automatizado, no una persona y no un centro de llamadas.',
    ],
    ctaTitle: 'Pon a Roger en tus llamadas perdidas',
    ctaSubtitle: 'TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo.',
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Las preguntas que sí hacen',
    description: 'Respuestas claras de cómo trabaja Roger, sin adorno.',
    items: [
      {
        q: '¿Roger reemplaza a mi recepcionista?',
        a: 'No del todo. Roger le escribe a las llamadas que nadie pudo tomar, fuera de horario o en medio de un trabajo, hace unas preguntas y te pasa el prospecto. Está pensado para lo que se habría ido al buzón, no para reemplazar una recepción que ya tienes cubierta.',
      },
      {
        q: '¿Roger contesta el teléfono en vivo?',
        a: 'No, y lo decimos de frente. Roger trabaja solo por texto. Cuando una llamada a tu negocio se queda sin contestar, le escribe a ese cliente, hace las preguntas de tu oficio y te pasa el prospecto. Hoy no hay una conversación de voz en vivo. Tampoco agenda la cita por ti.',
      },
      {
        q: '¿Qué pasa fuera de horario o en fin de semana?',
        a: 'Lo mismo que en el día. Roger está hecho para escribirle a las llamadas perdidas también de noche, en fin de semana y en días festivos. Lo que hace es escribir. No contesta la llamada.',
      },
      {
        q: '¿Tengo que cambiar mi número?',
        a: 'No. Roger trabaja junto a tu número actual con una función normal del teléfono: el desvío de llamadas condicional. Solo se desvían las llamadas que nadie contesta. Tu número sigue igual, y las llamadas que sí contestas siguen igual que hoy.',
      },
      {
        q: '¿Qué tan rápido escribe Roger?',
        a: 'Rápido. Roger manda el texto en cuanto entra la llamada perdida, para que quien llamó sepa de ti mientras sigue buscando.',
      },
      {
        q: '¿Y si el cliente quiere el precio de una vez?',
        a: 'Roger no da un precio cerrado ni una hora de llegada por texto. Pregunta el tipo de servicio, la ubicación y la urgencia. Después te pasa el prospecto con todos los datos para que tú des seguimiento con números de verdad. La cita la agendas tú, o el cliente, si le mandas tu enlace.',
      },
      {
        q: '¿Hay contrato largo?',
        a: 'No. TenFour va mes a mes.',
      },
    ],
    ctaTitle: '¿Sigues con dudas?',
    ctaSubtitle: 'TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo.',
  },
  contact: {
    eyebrow: 'Ahora integrando',
    title: 'Aparta un lugar de fundador',
    description:
      'TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo. Cuéntanos de tu negocio y te buscamos para dejarte listo.',
    heading: 'Cuéntanos de tu negocio',
    intro:
      'Llena el formulario y te buscamos para dejarte listo. ¿Prefieres hablar primero? Aquí abajo están los datos.',
    cards: [
      { label: 'Correo', value: 'garry@tenfoursystems.com', href: 'mailto:garry@tenfoursystems.com' },
      { label: 'Teléfono', value: '(469) 837 5820', href: 'tel:+14698375820' },
      { label: 'Ubicación', value: 'Terrell, Texas', href: '' },
      { label: 'Hecho para', value: 'Llamadas perdidas fuera de horario', href: '' },
    ],
    online: 'Ahora integrando',
    onlineBody:
      'Cuando tu línea quede lista, las llamadas perdidas reciben un texto, entre semana, de noche y en fin de semana. Roger le escribe a quien llamó. No contesta la llamada.',
  },
  form: {
    first: 'Nombre',
    firstPlaceholder: 'Jordan',
    last: 'Apellido',
    lastPlaceholder: 'Rivera',
    phone: 'Teléfono',
    phonePlaceholder: '(214) 555 0148',
    email: 'Correo',
    emailPlaceholder: 'tu@negocio.com',
    message: '¿Qué quieres resolver? (opcional)',
    messagePlaceholder: 'Se nos van muchas llamadas fuera de horario en temporada de tormentas.',
    timezone: '¿En qué zona horaria estás?',
    timezonePlaceholder: 'Elige tu zona horaria',
    zones: [
      { value: 'Eastern', label: 'Este' },
      { value: 'Central', label: 'Centro' },
      { value: 'Mountain', label: 'Montaña' },
      { value: 'Pacific', label: 'Pacífico' },
    ],
    consent:
      'Al marcar esta casilla, acepto recibir mensajes de texto automáticos de TenFour Systems en el número que indiqué, sobre mi consulta de servicio, la programación de citas y actualizaciones de seguimiento. La frecuencia de los mensajes varía. El consentimiento no es condición de compra. Pueden aplicar tarifas de mensajes y datos. Responde HELP para ayuda o STOP para cancelar. Consulta nuestra {{privacy}} y los {{terms}}.',
    submitConsent:
      'Al enviar, aceptas recibir llamadas o textos de TenFour Systems. La frecuencia de los mensajes varía. Responde STOP para cancelar. Consulta nuestra {{privacy}}.',
    sending: 'Enviando',
    submit: 'Aparta un lugar de fundador',
    error:
      'Algo salió mal. Escríbele a garry@tenfoursystems.com o llama al (469) 837 5820.',
    turnstilePending: 'Completa la verificación de seguridad antes de enviar.',
    turnstileLoad: 'No se pudo cargar la verificación de seguridad. Actualiza la página e inténtalo de nuevo.',
    turnstileFailed: 'La verificación de seguridad falló. Inténtalo de nuevo.',
    fine: 'Sin spam. Sin compromiso. Respondemos rápido.',
    doneTitle: 'Mensaje recibido. Ten four.',
    doneBody:
      'Gracias por escribirnos. Te contactamos para dejar a Roger listo en tu negocio.',
    another: 'Enviar otra solicitud',
    honeypot: 'Sitio web de la empresa',
  },
  notFound: {
    title: 'Parece que esta página se perdió.',
    body: 'Algo así como una llamada que nadie alcanzó. A diferencia de esta página, Roger ya te habría mandado un texto.',
    home: 'Volver al inicio',
    demo: 'Aparta un lugar de fundador',
  },
  serviceArea: {
    ctaSubtitle: 'TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo.',
    allAreas: 'Todas las áreas',
    indexEyebrow: 'Áreas de servicio',
    indexTitle: 'Hecho en Terrell. Trabajamos en todo Texas.',
    indexDescription:
      'TenFour Systems atiende a contratistas en todo Texas, con apoyo en persona en el metroplex de DFW. Roger le manda un texto a las llamadas perdidas de oficios del hogar en cada ciudad que cubrimos.',
    indexMetaTitle: 'Áreas de servicio. TenFour Systems',
    indexMetaDescription:
      'Texto de regreso por llamada perdida para contratistas en todo Texas, con apoyo en persona en DFW. Hecho en Terrell, TX.',
    whereEyebrow: 'Dónde trabajamos',
    whereTitle: 'Contratistas en todo Texas',
    whereLead:
      'TenFour Systems atiende a contratistas en todo Texas. La instalación se hace por teléfono o Zoom. El apoyo en persona está disponible en el metroplex de DFW.',
    texasTitle: 'En cualquier parte de Texas',
    texasBody: 'Te dejamos listo por teléfono o Zoom. La misma instalación, el mismo precio.',
    dfwTitle: 'En persona en DFW',
    dfwBody:
      '¿Quieres hablar en persona? Nos reunimos con contratistas en el metroplex de DFW desde nuestra base en Terrell.',
    citiesLabel: 'Ciudades de DFW que atendemos',
    tradesEyebrow: 'Oficios que atendemos',
    tradesTitle: 'El mismo texto por llamada perdida, en cada ciudad',
    tradesLead:
      'Roger le manda un texto a las llamadas perdidas de estos oficios, donde sea que trabajes. Hace unas preguntas sobre el trabajo y te pasa el prospecto.',
    ctaTitle: 'Evitemos que la próxima llamada perdida se enfríe.',
    ctaLead:
      'TenFour Systems ya está en marcha y ahora estamos integrando a los primeros 5 contratistas fundadores de Texas. La instalación va sin costo.',
    ctaBook: 'Aparta un lugar de fundador',
    ctaBookShort: 'Aparta un lugar',
    ctaCall: 'Llama o manda un texto al (469) 837-5820',
    navHow: 'Cómo funciona',
    navPricing: 'Precios',
    navAbout: 'Nosotros',
    navRoger: 'Conoce a Roger',
    navFaq: 'Preguntas',
    navAreas: 'Áreas',
    navLabel: 'Principal',
    legalLabel: 'Legal',
    tagline: 'Nunca pierdas una llamada. Nunca pierdas un trabajo.',
    footerBlurb:
      'Texto de regreso por llamada perdida para contratistas de Texas. Hecho en Terrell, TX. Los números de quienes te llaman nunca se venden ni se comparten.',
    footerSite: 'Sitio',
    footerTalk: 'Habla con TenFour',
    footerContact: 'Página de contacto',
    footerPlace: 'Terrell, Texas',
    rights: 'Todos los derechos reservados.',
    privacy: 'Política de privacidad',
    terms: 'Términos del servicio',
    themeLight: 'Cambiar a modo claro',
    themeDark: 'Cambiar a modo oscuro',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    callLabel: 'Llama a TenFour al (469) 837-5820',
    homeLabel: 'Inicio de TenFour Systems',
    language: 'Idioma',
    skip: 'Saltar al contenido',
    backToAreas: 'Todas las áreas',
  },
  privacy: {
    title: 'Política de privacidad',
    updated: 'Última actualización: 19 de diciembre de 2026',
    sections: [
      {
        heading: '1. Quiénes somos',
        paragraphs: [
          'TenFour Systems («TenFour», «nosotros») opera tenfoursystems.com y ofrece a negocios de contratistas un servicio automático de texto de regreso por llamada perdida. Esta política explica qué información recopilamos en el sitio y cómo la usamos.',
        ],
      },
      {
        heading: '2. Información que recopilamos',
        paragraphs: [
          'Cuando envía nuestro formulario de contacto, recopilamos su nombre, correo, teléfono, el mensaje que escribe, si marcó la casilla de consentimiento para mensajes de texto y en qué momento, y la página desde la que envió el formulario. No recopilamos información de pago en el sitio. La facturación de los clientes que firman se maneja con un procesador de pagos de terceros.',
        ],
      },
      {
        heading: '3. Personas que llaman a nuestros clientes contratistas',
        paragraphs: [
          'Cuando se pierde una llamada a uno de nuestros clientes contratistas, TenFour le escribe a quien llamó, en nombre de ese cliente. Recopilamos el número de teléfono de quien llamó, los mensajes que envía y las respuestas que da. Compartimos esa información solo con ese contratista y con los proveedores de servicio que operan el servicio para nosotros. Quien llama puede responder STOP en cualquier momento para cancelar, o HELP para pedir ayuda. Pueden aplicar tarifas de mensajes y datos. La frecuencia de los mensajes varía. El consentimiento no es condición de compra.',
        ],
      },
      {
        heading: '4. Cómo usamos su información',
        paragraphs: [
          'Usamos la información que nos da para responder a su consulta, enviarle mensajes de texto automáticos si marcó la casilla de consentimiento, guardar el registro de ese consentimiento como lo pide la ley de protección al consumidor telefónico (TCPA) y mejorar nuestros servicios y el sitio.',
        ],
      },
      {
        heading: '5. Mensajes de texto (SMS)',
        paragraphs: [
          'Si marca la casilla de consentimiento en el formulario, acepta recibir mensajes de texto automáticos de TenFour Systems en el número que indicó. El consentimiento no es condición de compra. Pueden aplicar tarifas de mensajes y datos. La frecuencia de los mensajes varía. Responda STOP en cualquier momento para cancelar, o HELP para pedir ayuda.',
        ],
      },
      {
        heading: '6. Herramientas de inteligencia artificial y traducción',
        paragraphs: [
          'Los mensajes pueden procesarse con herramientas de inteligencia artificial y de traducción para responder en el idioma de quien llamó y para entregar una copia en inglés al contratista.',
        ],
      },
      {
        heading: '7. Con quién compartimos su información',
        paragraphs: [
          'Usamos estos proveedores para operar el negocio, y ellos pueden procesar su información: Zoho CRM (registros), Make.com (automatización), Twilio (envío de mensajes de texto), un procesador de pagos de terceros (facturación de los clientes que ya firmaron) y herramientas de inteligencia artificial y de traducción (responder a quien llamó y entregar una copia en inglés). No vendemos su información personal a terceros y no la compartimos fuera de estos proveedores, salvo que la ley lo exija. La información del celular y el consentimiento para recibir mensajes de texto no se comparten con terceros ni con afiliados para marketing o promociones.',
        ],
      },
      {
        heading: '8. Cookies y analítica',
        paragraphs: [
          'Este sitio web está alojado en Netlify. No usamos una herramienta de analítica de visitantes ni cookies de publicidad.',
        ],
      },
      {
        heading: '9. Seguridad de los datos',
        paragraphs: [
          'Tomamos medidas razonables para proteger la información que nos da, incluyendo seguridad a nivel de campo en los datos sensibles dentro de nuestro CRM. Ningún método de almacenamiento o transmisión electrónica es completamente seguro, y no podemos garantizar una seguridad absoluta.',
        ],
      },
      {
        heading: '10. Conservación de los datos',
        paragraphs: [
          'Conservamos su información el tiempo necesario para prestar el servicio y mantener los registros de cumplimiento que nos piden, incluyendo la prueba de consentimiento de la TCPA, o el tiempo que exija la ley.',
        ],
      },
      {
        heading: '11. Sus derechos',
        paragraphs: [
          'Puede responder STOP a cualquier mensaje de texto para no recibir más, responder HELP para pedir ayuda, o escribirnos a {{email}} para preguntar qué información tenemos sobre usted o para pedir que la borremos, salvo los registros que la ley nos obliga a conservar.',
        ],
      },
      {
        heading: '12. Privacidad de los menores',
        paragraphs: [
          'El sitio y los servicios están dirigidos a dueños de negocio y no están pensados para menores de 18 años. No recopilamos información de niños a sabiendas.',
        ],
      },
      {
        heading: '13. Cambios a esta política',
        paragraphs: [
          'Podemos actualizar esta política de vez en cuando. La fecha de «Última actualización» de arriba muestra el cambio más reciente.',
        ],
      },
      {
        heading: '14. Contáctenos',
        paragraphs: ['Las preguntas sobre esta política pueden enviarse a {{email}}.'],
      },
    ],
  },
  terms: {
    title: 'Términos del servicio',
    updated: 'Última actualización: 29 de octubre de 2026',
    sections: [
      {
        heading: '1. Aceptación de los términos',
        paragraphs: [
          'Estos Términos del servicio rigen el uso del sitio y de los servicios de TenFour Systems. Al usar el sitio o al interactuar con nuestro servicio de mensajes de texto, usted acepta estos términos.',
        ],
      },
      {
        heading: '2. Nuestro servicio',
        paragraphs: [
          'TenFour Systems ofrece a negocios de servicio en el hogar un servicio automático de texto de regreso por llamada perdida y de calificación de prospectos. TenFour es un puente de comunicación entre un negocio y sus clientes, y no es quien hace el trabajo de servicio en el hogar.',
        ],
      },
      {
        heading: '3. Mensajes de texto',
        paragraphs: [
          'TenFour Systems envía mensajes de texto bajo el nombre de programa TenFour Systems / mensajes de texto de Roger. Si usted nos escribe para empezar, estos mensajes son la respuesta a esa solicitud, sobre su consulta de servicio, la programación de citas y actualizaciones de seguimiento. Para los negocios clientes, Roger le escribe a quien llamó y no logró comunicarse.',
          'La frecuencia de los mensajes varía. Pueden aplicar tarifas de mensajes y datos. El consentimiento no es condición de compra. Responda STOP para cancelar y HELP para pedir ayuda. Para soporte, escriba a {{email}} o llame al (469) 837 5820. Las compañías de teléfono no son responsables de mensajes retrasados o no entregados. Consulte nuestra {{privacy}}.',
          'Los negocios clientes que usan Roger son responsables de tener el consentimiento correcto para escribirle a quien los llamó y a sus contactos, incluyendo mensajes de seguimiento, y aceptan cumplir la TCPA y las reglas de las compañías de teléfono.',
        ],
      },
      {
        heading: '4. Cuentas de clientes',
        paragraphs: [
          'Los negocios clientes pueden cancelar su suscripción en cualquier momento escribiéndonos. La cuota de instalación no se reembolsa una vez que empezó el trabajo técnico de la cuenta. Al cancelar, dejamos de cobrar de ahí en adelante y tratamos los datos que queden según nuestra Política de privacidad.',
        ],
      },
      {
        heading: '5. Uso aceptable',
        paragraphs: [
          'Usted acepta no usar el servicio para nada ilegal, ni enviar mensajes a personas que no hayan aceptado que las contacten.',
        ],
      },
      {
        heading: '6. Límite de responsabilidad',
        paragraphs: [
          'TenFour Systems ofrece calificación de prospectos y servicios de comunicación, y no es responsable de la calidad, los tiempos ni el resultado del trabajo de servicio en el hogar que haga un negocio cliente. Hasta donde la ley lo permite, TenFour no responde por daños indirectos, incidentales o consecuentes que surjan del uso del servicio.',
        ],
      },
      {
        heading: '7. Cambios a estos términos',
        paragraphs: [
          'Podemos actualizar estos términos de vez en cuando. La fecha de «Última actualización» de arriba muestra el cambio más reciente.',
        ],
      },
      {
        heading: '8. Contáctenos',
        paragraphs: ['Las preguntas sobre estos términos pueden enviarse a {{email}}.'],
      },
    ],
  },
}
