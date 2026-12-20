/*
  Datos de esta invitación.

  TODO lo que cambia de una boda a otra está en este archivo: nombres, fecha,
  lugares, familias, cronograma, fotos, Zoom, y la conexión con JotaPG.
  Para crear otra invitación basta con copiar el proyecto y cambiar este archivo
  (y poner las fotos de la pareja en la carpeta "fotos/").

  Después de cambiarlo, corre:  node tools/sincronizar.mjs
  Eso actualiza la vista previa que sale al compartir el enlace (WhatsApp, etc.)
  y avisa si quedó algún dato de ejemplo sin cambiar.
*/
window.INVITE = {
  /* ---------- 1. Pareja y fecha ---------- */
  bride: 'Novia',
  groom: 'Novio',
  initials: 'N + N',

  // Fecha y hora de la ceremonia (con zona horaria) y duración total de la fiesta.
  // Pasadas esas horas la invitación cierra la confirmación y cambia la cuenta regresiva por un mensaje de gracias.
  eventStart: '2027-12-31T17:00:00-04:00',
  durationHours: 7,
  timeZone: 'America/La_Paz',

  // Fecha límite para confirmar (año-mes-día). Sale en la bienvenida y en la confirmación hasta ese día.
  // Vacío ('') = no se muestra. Después de esa fecha se puede seguir confirmando; solo deja de mostrarse.
  rsvpDeadline: '2027-12-15',

  city: 'La Paz · Bolivia',
  calendarLocation: 'La Paz, Bolivia',

  ceremonyTime: '17:00',
  receptionTime: '19:00',
  zoomTime: '17:00 · hora de Bolivia',

  /* ---------- 2. Textos de bienvenida ---------- */
  heroNote: 'Nos casamos. Nos encantará que seas parte de este día inolvidable.',
  introCopy: 'Hay días que merecen guardarse para siempre. Con la alegría de nuestras familias, queremos compartir contigo el comienzo de nuestra nueva historia.',
  dayMeta: 'Dos momentos muy especiales',

  /* ---------- 3. Familias ---------- */
  families: {
    bride: { title: 'Padres de la novia', lines: ['Padre de la novia', 'Madre de la novia'] },
    groom: { title: 'Padres del novio', lines: ['Padre del novio', 'Madre del novio'] }
  },

  /* ---------- 4. Lugares ----------
     show: false  -> oculta ese lugar (por ejemplo, si todo es en un solo sitio).
     mapUrl       -> enlace de Google Maps.
     mapImage     -> (opcional) imagen del mapa, por ejemplo 'fotos/mapa-ceremonia.jpg'. */
  ceremony: {
    show: true,
    title: 'Ceremonia religiosa',
    place: 'Iglesia de Ejemplo',
    address: 'Av. Ejemplo 123, La Paz',
    mapUrl: 'https://maps.google.com',
    mapText: 'Ver en el mapa',
    mapImage: ''
  },
  reception: {
    show: true,
    title: 'Recepción',
    place: 'Salón de Ejemplo',
    address: 'Calle Ejemplo 456, La Paz',
    mapUrl: 'https://maps.google.com',
    mapText: 'Ver en el mapa',
    mapImage: ''
  },

  /* ---------- 5. Vestimenta y notas ---------- */
  dress: {
    title: 'Formal',
    text: 'Elige un atuendo con el que te sientas cómodo y elegante.',
    women: 'Vestido largo o de cóctel elegante.',
    men: 'Traje formal con camisa y corbata.'
  },

  // Ten en cuenta: notas cortas para los invitados (solo adultos, parqueo, hospedaje…), una por línea.
  // Lista vacía o show: false -> la sección no aparece.
  notes: {
    show: true,
    title: 'Ten en cuenta',
    items: [
      'Celebración solo para adultos.',
      'Hay parqueo en el lugar de la recepción.',
      'Si vienes de otra ciudad, escríbenos y te recomendamos dónde hospedarte.'
    ]
  },

  /* ---------- 6. Cronograma ----------
     Una línea por momento, en orden. Los íconos se ponen solos
     (si quieres uno propio, agrega icon: '♥'). */
  schedule: [
    { time: '19:30', text: 'Entrada de los novios' },
    { time: '20:00', text: 'Vals' },
    { time: '20:30', text: 'Cena' },
    { time: '21:30', text: 'Corte de torta' },
    { time: '23:30', text: 'Despedida' }
  ],

  /* ---------- 7. Fotos ----------
     Rutas dentro del proyecto (por ejemplo 'fotos/portada.jpg') o enlaces.
     La galería usa exactamente 6 fotos. */
  photos: {
    hero: {
      src: 'https://images.unsplash.com/photo-1765292783377-e2b769632228?auto=format&fit=crop&w=1500&q=85',
      alt: 'Pareja abrazada con un ramo de rosas rojas'
    },
    intro: {
      src: 'https://images.unsplash.com/photo-1623362288381-f607558c5ee8?auto=format&fit=crop&w=1000&q=85',
      alt: 'Rosas rojas sobre una superficie blanca'
    },
    ceremony: {
      src: 'https://images.unsplash.com/photo-1759954644836-a57275881ded?auto=format&fit=crop&w=1000&q=85',
      alt: 'Ceremonia en un jardín con sillas blancas'
    },
    reception: {
      src: 'https://images.unsplash.com/photo-1761499102616-853eeb3d74c9?auto=format&fit=crop&w=1000&q=85',
      alt: 'Recepción con flores rojas y blancas'
    },
    gallery: [
      { src: 'https://images.unsplash.com/photo-1769038934398-2b246cf28321?auto=format&fit=crop&w=900&q=85', alt: 'Novia con un ramo de rosas rojas y su anillo' },
      { src: 'https://images.unsplash.com/photo-1572085313466-6710de8d7ba3?auto=format&fit=crop&w=900&q=85', alt: 'Arco cubierto de rosas rojas' },
      { src: 'https://images.unsplash.com/photo-1786125493139-be140fac0fe9?auto=format&fit=crop&w=900&q=85', alt: 'Pastel de bodas con rosas rojas' },
      { src: 'https://images.unsplash.com/photo-1564029182809-a495e9f0179d?auto=format&fit=crop&w=900&q=85', alt: 'Ramo de rosas rojas y blancas' },
      { src: 'https://images.unsplash.com/photo-1530906622963-8a60586a49c7?auto=format&fit=crop&w=900&q=85', alt: 'Jardín de rosas rojas' },
      { src: 'https://images.unsplash.com/photo-1785033155362-33cafd731ee5?auto=format&fit=crop&w=900&q=85', alt: 'Pareja con flores rojas en el bosque' }
    ]
  },

  /* ---------- 8. Regalo y Zoom ----------
     show: false  -> oculta esa tarjeta.
     qrImage      -> (opcional) foto del código QR, por ejemplo 'fotos/qr.png'. */
  gift: {
    show: true,
    text: 'Si deseas hacernos llegar un detalle, aquí podrás encontrar un código QR para hacerlo.',
    qrImage: ''
  },
  zoom: {
    show: true,
    id: '123 456 7890',
    password: 'ejemplo'
  },

  /* ---------- 9. Vista previa al compartir el enlace ----------
     Lo lee tools/sincronizar.mjs para escribir las etiquetas del <head>
     (WhatsApp y otras apps leen esas etiquetas sin ejecutar la página).
     siteUrl: la dirección final de esta invitación, con https y una barra al final.
     image:   foto grande para la vista previa (ruta o enlace). */
  share: {
    siteUrl: 'https://muestra-2-invitacion.pages.dev/',
    image: 'https://images.unsplash.com/photo-1765292783377-e2b769632228?auto=format&fit=crop&w=1200&q=85&h=630',
    imageAlt: 'Pareja abrazada con un ramo de rosas rojas',
    description: 'Tu presencia hará este día inolvidable.'
  },

  /* ---------- 10. Crédito de JotaPG ----------
     Logo corto .jpg al final de la invitación, con enlace a JotaPG. show: false lo oculta.
     text no se ve: es lo que lee el lector de pantalla y aparece al pasar el mouse. */
  credit: {
    show: true,
    text: 'Invitación creada con .jotapg',
    url: 'https://jotapg.pages.dev'
  },

  /* ---------- 11. Conexión con JotaPG ----------
     De dónde sale la lista de invitados, a dónde se envían las confirmaciones
     y a qué invitación pertenecen. La lista vive en JotaPG (no en este archivo),
     así nadie puede verla desde la página.
     Estas 3 líneas las entrega /admin al crear la boda. */
  lookupUrl: 'https://jotapg.pages.dev/api/guest-lookup',
  rsvpUrl: 'https://jotapg.pages.dev/api/rsvp',
  inviteId: 'muestra-2',

  // Protección contra spam (Cloudflare Turnstile). Es la clave PÚBLICA del widget; es la misma
  // para todas las invitaciones. No la borres: JotaPG siempre exige la verificación al confirmar,
  // así que sin ella nadie podría confirmar. Cada invitación nueva también hay que agregarla
  // (su dirección, sin https) a la lista de Turnstile en Cloudflare; /admin te la muestra.
  turnstileSiteKey: '0x4AAAAAAGK7zI2py3imlYle',

  /* ==========================================================================
     DEMO — SOLO PARA LA INVITACIÓN DE EJEMPLO.
     BORRAR ESTE BLOQUE COMPLETO (hasta la línea de cierre) AL HACER UNA
     INVITACIÓN REAL. Si queda, la invitación se abre como si fuera el link
     personal de «Invitado 1». tools/sincronizar.mjs avisa si sigue aquí.
     ========================================================================== */
  // Solo la muestra puede aparecer en Google. Al borrar este bloque (boda real), la invitación queda
  // oculta para los buscadores sin que tengas que hacer nada más (tools/sincronizar.mjs pone la etiqueta).
  demoIndexable: true,
  // Código del link personal de «Invitado 1» (los 16 caracteres que van después de ?g= en su link).
  // Con él, la muestra abre directo como la ve ese invitado (su nombre y sus pases). Se copia desde el
  // panel de JotaPG (botón «Copiar link» de Invitado 1). Si queda vacío, se abre sin invitado.
  demoPersonalCode: '15de477b55a5211b'
  /* ===================== FIN DEL BLOQUE DEMO ===================== */
};
