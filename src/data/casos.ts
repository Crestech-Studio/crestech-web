// Casos de clientes: fuente de verdad de /casos y /casos/[slug].
// Cada afirmación se verificó contra el sitio en vivo o el código el 2026-12-17 (El Alba, el 2026-12-22). Sin métricas: todavía no hay
// ninguna medida, y no se publican números inventados (DEC-008). Capturas en public/casos/.

export interface PantallaCaso {
  clave: string; // public/casos/escritorio-<clave>.webp y celular-<clave>.webp
  etiqueta: string;
  titulo: string;
  texto: string;
  alt: string;
}

export interface Caso {
  slug: string;
  cliente: string;
  rubro: string;
  titulo: string;
  resumen: string; // tarjeta del índice y meta description
  intro: string;
  sitio: string;
  pantallas: PantallaCaso[];
  incluye: { que: string; detalle: string }[];
  waMensaje: string;
}

export const casos: Caso[] = [
  {
    slug: "casona-de-susana",
    cliente: "La Casona de Susana",
    rubro: "Hostería en Colón, Entre Ríos",
    titulo: "Reservas directas para una hostería",
    resumen:
      "El huésped elige las fechas en la web y la reserva entra sola. La dueña maneja precios y disponibilidad desde un panel.",
    intro:
      "La Casona de Susana es una hostería en Colón, a dos cuadras de la playa. Le hicimos el sitio y un sistema de reservas propio: el huésped ve qué días hay lugar y cuánto sale la noche, y reserva ahí mismo.",
    sitio: "https://lacasonadesusana.com.ar",
    pantallas: [
      {
        clave: "casona-calendario",
        etiqueta: "Reservas",
        titulo: "El calendario está en la portada",
        texto:
          "Se elige la categoría, cuántas personas son y el día de llegada. Cada fecha libre muestra su precio. Cuando entra una reserva, esos días quedan bloqueados.",
        alt: "Calendario de reservas de La Casona de Susana con las fechas libres, las ocupadas y el precio de cada noche",
      },
      {
        clave: "casona-habitaciones",
        etiqueta: "Habitaciones",
        titulo: "Cada categoría, con sus fotos y su precio",
        texto:
          "Cuatro categorías con galería, qué incluye cada una y un botón que lleva directo a sus fechas. Más abajo hay una tabla para compararlas.",
        alt: "Sección de habitaciones con la galería de fotos y el precio por noche de la Superior con hidrobañera",
      },
      {
        clave: "casona-inicio",
        etiqueta: "Portada",
        titulo: "Lo importante, apenas se entra",
        texto:
          "Las promociones vigentes, la foto de la casa y los datos para llamar o escribir. Quien prefiere hablar antes de reservar tiene el WhatsApp siempre a mano.",
        alt: "Portada del sitio de La Casona de Susana con la foto de la fachada, las promociones y los contactos",
      },
    ],
    incluye: [
      { que: "Panel propio", detalle: "cambiar precios, abrir o cerrar fechas, y ver o cancelar reservas." },
      { que: "Aviso por mail", detalle: "cada reserva nueva manda un mail." },
      { que: "Protección contra reservas falsas", detalle: "un control automático frena a los robots." },
      { que: "Monitoreo", detalle: "si el sitio se cae o algo falla, nos llega un aviso." },
    ],
    waMensaje: "Hola! Vi el caso de La Casona de Susana en la web de Crestech y quiero ver cómo sería algo así para mi negocio.",
  },
  {
    slug: "crestodina-propiedades",
    cliente: "Crestodina Propiedades",
    rubro: "Inmobiliaria en Caballito, Buenos Aires",
    titulo: "Una inmobiliaria con su propio buscador",
    resumen:
      "Sitio con buscador, ficha por propiedad y un panel con un asistente que hace los cambios cuando se los pedís por chat.",
    intro:
      "Crestodina Propiedades es una inmobiliaria con 40 años de trayectoria. Su sitio funciona sobre Crestech House, nuestro sistema para inmobiliarias, con la marca y los colores de ellos.",
    sitio: "https://www.crestodinapropiedades.com.ar",
    pantallas: [
      {
        clave: "crestodina-listado",
        etiqueta: "Buscador",
        titulo: "Encontrar una propiedad sin dar vueltas",
        texto:
          "Venta y alquiler por separado, con búsqueda por título o dirección, filtros y orden. Cada tarjeta muestra el precio, los ambientes y los metros.",
        alt: "Listado de propiedades en venta de Crestodina Propiedades con buscador, filtros y tarjetas con precio",
      },
      {
        clave: "crestodina-ficha",
        etiqueta: "Ficha",
        titulo: "Cada propiedad tiene su página",
        texto:
          "Fotos, descripción, mapa y un botón que abre WhatsApp. La ficha también enlaza a la misma publicación en otros sitios y se comparte con un link.",
        alt: "Ficha de un departamento de dos ambientes con galería de fotos, precio, botón de WhatsApp y mapa",
      },
      {
        clave: "crestodina-tasaciones",
        etiqueta: "Tasaciones",
        titulo: "Una página para quien quiere vender",
        texto:
          "Explica en tres pasos cómo es la tasación y deja el contacto a un toque, para que el propietario no se pierda entre las propiedades.",
        alt: "Página de tasaciones con los tres pasos para pedir el valor de una propiedad",
      },
    ],
    incluye: [
      { que: "Panel con asistente", detalle: "carga y edita propiedades por chat, y los cambios se pueden deshacer." },
      { que: "MercadoLibre", detalle: "los avisos se vinculan con la propiedad cargada en el panel." },
      { que: "Reseñas de Google", detalle: "las opiniones de sus clientes se ven en el sitio." },
      { que: "Favoritos", detalle: "el visitante guarda las propiedades que le gustaron." },
    ],
    waMensaje: "Hola! Vi el caso de Crestodina Propiedades en la web de Crestech y quiero ver cómo sería para mi inmobiliaria.",
  },
  {
    slug: "impulso-deportivo",
    cliente: "Impulso Deportivo",
    rubro: "Asociación civil, Buenos Aires",
    titulo: "Todo lo que hace una asociación, en una página",
    resumen:
      "Quiénes son, qué capacitaciones dan y cómo escribirles, en un sitio con la identidad de la asociación.",
    intro:
      "Impulso Deportivo capacita y asesora a clubes de barrio desde 2018. Le hicimos un sitio de una sola página que ordena sus capacitaciones, su trayectoria y sus proyectos, y termina en un contacto directo.",
    sitio: "https://www.impulsodeportivo.ar",
    pantallas: [
      {
        clave: "impulso-inicio",
        etiqueta: "Portada",
        titulo: "Qué hacen, en la primera pantalla",
        texto:
          "Una frase, a quién ayudan y dos caminos: escribir por WhatsApp o ver las capacitaciones. Los colores y las formas salen de su logo.",
        alt: "Portada del sitio de Impulso Deportivo con el título Clubes de barrio más fuertes y el logo de la asociación",
      },
      {
        clave: "impulso-capacitacion",
        etiqueta: "Capacitación",
        titulo: "La diplomatura y el curso, explicados",
        texto:
          "Duración, modalidad, objetivos y a quién está dirigida cada propuesta, para que un dirigente sepa si es para su club antes de preguntar.",
        alt: "Sección de capacitación con los datos de la Diplomatura en Gestión de Clubes de Barrio",
      },
      {
        clave: "impulso-trayectoria",
        etiqueta: "Quiénes son",
        titulo: "La trayectoria, a la vista",
        texto:
          "Misión, visión, valores y lo que hicieron año por año. Es lo que mira un municipio o una federación antes de sentarse a hablar.",
        alt: "Sección Quiénes somos de Impulso Deportivo con la misión, la visión y los valores",
      },
    ],
    incluye: [
      { que: "Dominio propio", detalle: "impulsodeportivo.ar, con el sitio ya registrado en Google." },
      { que: "Pensado para el celular", detalle: "botones grandes y textos con buen contraste." },
      { que: "Video con subtítulos", detalle: "la presentación de Impulso Gaming, dentro de la página." },
      { que: "Monitoreo", detalle: "si el sitio se cae, nos llega un aviso." },
    ],
    waMensaje: "Hola! Vi el caso de Impulso Deportivo en la web de Crestech y quiero ver cómo sería un sitio para nosotros.",
  },
  {
    slug: "club-el-alba",
    cliente: "Club El Alba",
    rubro: "Club de barrio en Villa del Parque, Buenos Aires",
    titulo: "La semana de un club, en una sola grilla",
    resumen:
      "Todas las actividades con sus días y horarios, y un botón para preguntar por WhatsApp por la que te interesa.",
    intro:
      "El Alba es un club de barrio que abrió en 1935. Le hicimos un sitio donde el vecino ve qué se puede hacer, qué días y a qué hora, y escribe directo por la actividad que eligió.",
    sitio: "https://clubelalba.com.ar",
    pantallas: [
      {
        clave: "alba-horarios",
        etiqueta: "Horarios",
        titulo: "Toda la semana de un vistazo",
        texto:
          "Las clases ordenadas por día y hora, con el día de hoy marcado. Se puede elegir una actividad y ver solo sus horarios. En el celular se pasa de un día al otro con un toque.",
        alt: "Grilla semanal de Club El Alba con las clases por día y hora y el día actual marcado en amarillo",
      },
      {
        clave: "alba-actividades",
        etiqueta: "Actividades",
        titulo: "Del interés a la consulta, en un toque",
        texto:
          "Doce actividades, con un filtro para chicos y otro para adultos. Al tocar una se abre WhatsApp con el mensaje ya escrito, así el club sabe por cuál preguntan.",
        alt: "Lista de actividades de Club El Alba con el filtro para chicos y adultos y el botón para consultar",
      },
      {
        clave: "alba-inicio",
        etiqueta: "Portada",
        titulo: "Se reconoce el club apenas se entra",
        texto:
          "La fachada, el verde del escudo y las letras de sus carteles. Desde ahí se va a las actividades, a la cancha o al salón.",
        alt: "Portada del sitio de Club El Alba con la fachada del club y el título Más que un club, somos familia",
      },
    ],
    incluye: [
      { que: "Salón de fiestas", detalle: "qué trae, y un botón para consultar fechas por WhatsApp." },
      { que: "Alquiler de cancha", detalle: "enlaza al sistema de reservas que el club ya usaba." },
      { que: "Dominio propio", detalle: "clubelalba.com.ar, con el sitio ya registrado en Google." },
      { que: "Monitoreo", detalle: "si el sitio se cae, nos llega un aviso." },
    ],
    waMensaje: "Hola! Vi el caso de Club El Alba en la web de Crestech y quiero ver cómo sería un sitio para nuestro club.",
  },
];

export const casoSlugs = casos.map((c) => c.slug);

export function getCaso(slug: string): Caso | undefined {
  return casos.find((c) => c.slug === slug);
}
