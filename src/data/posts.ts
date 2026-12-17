// Blog mínimo para SEO orgánico: recicla los ángulos del banco de contenido del auto-poster
// en artículos que rankean en Google (al revés de Instagram, que es efímero). Data-driven,
// sin MDX: cada post es una lista de bloques. Para sumar uno, agregá una entrada acá.
// Los párrafos admiten links con sintaxis markdown: [texto](/ruta) o [texto](https://…).
// Cada post tiene que linkear a la landing o al producto que le corresponde: es la
// forma en que el blog le pasa relevancia a las páginas que venden.

export interface PostBlock {
  type: "p" | "h2";
  text: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO YYYY-MM-DD
  body: PostBlock[];
}

const CUPIO = "https://cupio.com.ar?utm_source=crestech&utm_medium=blog";
const cupio = (path: string) => `https://cupio.com.ar${path}?utm_source=crestech&utm_medium=blog`;

export const posts: Post[] = [
  {
    slug: "reservas-directas-para-tu-hotel",
    title: "Reservas directas: cómo depender menos de los portales",
    description:
      "Qué necesita la web de un hotel o una hostería para que el huésped reserve ahí mismo, y por qué no hace falta irse de los portales.",
    date: "2026-12-17",
    body: [
      { type: "p", text: "Un huésped encuentra tu alojamiento en un portal, busca el nombre en Google y entra a tu web. Si ahí solo hay fotos y un teléfono, vuelve al portal y reserva por ese lado. La reserva entra igual, pero con una comisión de por medio, aunque la persona ya te había encontrado a vos." },
      { type: "h2", text: "No se trata de irse de los portales" },
      { type: "p", text: "Los portales traen gente que no te conoce, y eso vale. Lo que conviene revisar es qué pasa con los que ya te conocen: el que vino el año pasado, el que llega por recomendación, el que te vio en Instagram. Esas personas pueden reservar directo si se lo hacés fácil." },
      { type: "h2", text: "Qué tiene que poder hacer el huésped" },
      { type: "p", text: "Tres cosas, sin escribirle a nadie: ver qué días hay lugar, saber cuánto sale la noche en esas fechas y dejar la reserva hecha. Si falta una, aparece el mensaje de \"hola, ¿tenés lugar para el finde?\", y si llega a las once de la noche, quizás lo contestás cuando ya reservó en otro lado." },
      { type: "h2", text: "Qué tenés que poder manejar vos" },
      { type: "p", text: "Los precios por temporada, las fechas cerradas y las reservas que entran, desde un panel y sin pedirle el cambio a nadie. Ojo con un punto: si también vendés por portales, definí desde el principio cómo se van a bloquear las fechas de un lado cuando se ocupan del otro. Es lo que evita vender dos veces la misma habitación." },
      { type: "h2", text: "Un ejemplo" },
      { type: "p", text: "Para una hostería de Colón, Entre Ríos, hicimos el sitio con un calendario de reservas en la portada: cada fecha libre muestra su precio y, cuando entra una reserva, esos días quedan bloqueados. Está contado con capturas en [el caso de La Casona de Susana](/casos/casona-de-susana)." },
      { type: "p", text: "Si tenés un alojamiento, mirá cómo lo armamos en [motor de reservas directas para hoteles](/hoteles) o escribinos y lo vemos con tus habitaciones." },
    ],
  },
  {
    slug: "cargar-una-propiedad-una-sola-vez",
    title: "Inmobiliarias: cómo dejar de cargar la misma propiedad cinco veces",
    description:
      "La web, los portales e Instagram piden los mismos datos por separado. Cómo ordenar la carga para que los precios y los estados coincidan en todos lados.",
    date: "2026-12-17",
    body: [
      { type: "p", text: "Entra una propiedad nueva y empieza la ronda: tu web, Zonaprop, Argenprop, MercadoLibre, Instagram. Las mismas fotos y los mismos metros, en cinco formularios distintos. Pero la carga no es lo peor. Lo peor viene después, cuando cambia el precio y hay que acordarse de los cinco." },
      { type: "h2", text: "El problema se nota en las consultas" },
      { type: "p", text: "Una propiedad reservada que sigue publicada trae llamados que no sirven. Un precio viejo en un portal trae una discusión. Y el interesado que pregunta por \"el de tres ambientes\" sin decir cuál te hace perder tiempo hasta entender de qué aviso habla." },
      { type: "h2", text: "Elegí un solo lugar como original" },
      { type: "p", text: "Aunque hoy no cambies de sistema, decidí dónde vive el dato verdadero: una planilla, tu web, lo que uses. Todo cambio se hace primero ahí y después se copia al resto. Con eso solo ya sabés cuál es el precio correcto cuando dos avisos no coinciden." },
      { type: "h2", text: "Que se copie solo" },
      { type: "p", text: "El paso siguiente es que la copia no la haga una persona. Es lo que hace Crestech House, nuestro sistema para inmobiliarias: cargás la propiedad una vez y desde el mismo panel se publica en tu web, Zonaprop, Argenprop, MercadoLibre e Instagram. Los avisos pagos de cada portal los seguís contratando con el portal, como siempre." },
      { type: "h2", text: "Y que la consulta diga por cuál es" },
      { type: "p", text: "Si cada ficha tiene su propio botón de WhatsApp, el mensaje llega con la propiedad ya identificada. Se puede ver funcionando en [el caso de Crestodina Propiedades](/casos/crestodina-propiedades), una inmobiliaria de Caballito que usa el sistema con su marca." },
      { type: "p", text: "En [sistema para inmobiliarias](/inmobiliarias) están los planes y una demo con propiedades de ejemplo para recorrer sin pedir nada." },
    ],
  },
  {
    slug: "cuando-dejar-la-planilla",
    title: "¿Planilla o sistema propio? Cómo saber cuándo cambiar",
    description:
      "La planilla alcanza para muchos negocios. Cuatro señales de que la tuya ya no, y qué ordenar antes de pagar un sistema.",
    date: "2026-12-17",
    body: [
      { type: "p", text: "Una planilla bien armada es una buena herramienta: no cuesta nada, la entiende cualquiera y se cambia en un minuto. Si la usa una sola persona y los números cierran, no hay apuro por reemplazarla." },
      { type: "h2", text: "Cuatro señales de que ya no alcanza" },
      { type: "p", text: "La primera: hay más de una versión y nadie sabe cuál es la buena. La segunda: el mismo dato se escribe en dos o tres lugares, por ejemplo el turno en la agenda, el pago en la planilla y el cliente en el celular." },
      { type: "p", text: "La tercera: para contestar algo simple, como quién debe este mes, hay que sentarse a cruzar hojas. Y la cuarta: solo una persona la entiende, y cuando se va de vacaciones el negocio trabaja a ciegas." },
      { type: "h2", text: "Antes de pagar un sistema" },
      { type: "p", text: "Anotá durante una semana qué se carga, quién lo carga y qué preguntas tenés que responder. Esa lista vale más que cualquier catálogo de funciones, porque muestra qué parte del trabajo se repite. Muchas veces alcanza con un producto que ya existe. Si es así, usalo: sale menos que algo a medida." },
      { type: "h2", text: "Cuándo conviene a medida" },
      { type: "p", text: "Cuando tu forma de trabajar tiene reglas que los sistemas armados no contemplan. Un estudio de pilates con dos sedes, por ejemplo, necesitaba juntar el calendario de las dos, los abonos, los cobros separados por medio de pago y la factura de ARCA. Lo mostramos por dentro en [sistemas internos](/sistemas-internos), con datos de ejemplo." },
      { type: "p", text: "Si no sabés en cuál de los dos casos estás, escribinos. El primer vistazo es gratis y, si con lo que tenés alcanza, te lo decimos." },
    ],
  },
  {
    slug: "abonos-de-clases-sin-planilla",
    title: "Cómo llevar los abonos de clases sin planilla",
    description:
      "Qué definir de un abono, por qué la planilla aparte se rompe y cómo hacer que cada reserva descuente la clase sola.",
    date: "2026-10-05",
    body: [
      { type: "p", text: "Si das clases con abono (8 clases al mes, 12 en 30 días, el pack que uses), seguro conocés la escena: una alumna dice que le quedan dos clases, tu planilla dice una, y nadie sabe quién tiene razón. El problema casi nunca es la planilla en sí. Es que las reservas van por un lado y la cuenta del abono por otro." },
      { type: "h2", text: "Definí qué es un abono en tu estudio" },
      { type: "p", text: "Antes de elegir una herramienta, poné en claro cuatro cosas: cuántas clases tiene, en cuántos días se usan, para qué clases vale (todas o solo algunas, por ejemplo reformer sí y mat no) y qué pasa cuando alguien cancela. Lo más común, y lo que menos reclamos genera, es que la clase vuelva al abono si se cancela con la anticipación que vos pediste." },
      { type: "h2", text: "Por qué la planilla aparte se rompe" },
      { type: "p", text: "Cada reserva por WhatsApp es un dato que después hay que pasar a mano a otro lado. Un olvido alcanza para que la cuenta quede mal, y los errores aparecen justo cuando la alumna quiere reservar y vos tenés que revisar el historial para darle una respuesta. Con dos o tres alumnas se sostiene; con cuarenta, no." },
      { type: "h2", text: "Que la reserva descuente la clase" },
      { type: "p", text: `La solución es que la cuenta la lleve el mismo lugar donde se reserva. Es lo que hace [Cupio](${CUPIO}), el sistema de turnos que desarrollamos: cargás el abono de cada alumna, cada reserva descuenta una clase, si cancela a tiempo la clase vuelve y ella ve en su celular cuántas le quedan. Si querés, podés pedir que solo reserve quien tiene un abono con clases disponibles.` },
      { type: "p", text: `Funciona igual para [estudios de pilates](${cupio("/turnos/pilates")}), [clases de yoga](${cupio("/turnos/yoga")}), [funcional y crossfit](${cupio("/turnos/funcional")}) y [escuelas de danza](${cupio("/turnos/danza")}).` },
      { type: "h2", text: "Y el cobro" },
      { type: "p", text: "Mientras cobres por fuera (transferencia, efectivo o Mercado Pago), alcanza con marcar el abono como pagado cuando te llega la plata. Lo importante es que la cuenta de clases ya no dependa de tu memoria." },
      { type: "p", text: "Si tenés un estudio de pilates y querés verlo con tus horarios, mirá [turnos para estudios de pilates](/turnos-pilates) o escribinos: te lo mostramos funcionando en 15 minutos." },
    ],
  },
  {
    slug: "como-bajar-los-faltazos",
    title: "Cómo bajar los faltazos en tu negocio de turnos",
    description:
      "Tres formas concretas de que menos clientes falten al turno: seña, confirmación y recordatorios automáticos.",
    date: "2026-07-02",
    body: [
      { type: "p", text: "Un turno que se cae a último momento es plata que no vuelve: esa franja ya no la ocupa nadie. La buena noticia es que la mayoría de los faltazos no son mala intención, son olvidos. Y los olvidos se resuelven con sistema, no con retos." },
      { type: "h2", text: "1. Pedí una seña" },
      { type: "p", text: "Cobrar una seña al reservar filtra a los que no van en serio y compromete al resto. No hace falta que sea el total: alcanza con que duela un poco perderla. Si el cliente la paga desde el celular con Mercado Pago al momento de reservar, el turno queda confirmado de verdad." },
      { type: "h2", text: "2. Confirmá el día anterior" },
      { type: "p", text: "Un mensaje el día previo baja los faltazos de forma notable. El problema es que hacerlo a mano, uno por uno, es imposible de sostener. Ahí entra la automatización." },
      { type: "h2", text: "3. Automatizá el recordatorio" },
      { type: "p", text: `Es la que más cambia el mes. Un recordatorio automático antes de cada turno le avisa al cliente sin que vos muevas un dedo, y si tiene que cancelar, lo hace a tiempo y liberás el lugar para otro. Es lo que hace [Cupio, nuestro sistema de turnos online](${CUPIO}): cada cliente recibe una notificación en el celular antes de su turno.` },
      { type: "p", text: "Si tenés un estudio, mirá cómo funciona en [turnos para estudios de pilates](/turnos-pilates); si tenés un complejo, en [reservas online para canchas](/reservas-canchas). Y si querés verlo en tu negocio, escribinos: te lo mostramos funcionando en 15 minutos." },
    ],
  },
  {
    slug: "cuanto-cuesta-un-turno-vacio",
    title: "¿Cuánto te cuesta un turno vacío? (y cómo recuperarlo)",
    description:
      "Hacé la cuenta real de lo que perdés por cada turno que se cae, y qué podés hacer para que no vuelva a pasar.",
    date: "2026-07-02",
    body: [
      { type: "p", text: "Sumá lo que cobrás por un turno y multiplicalo por cuántos se te caen al mes. Ese número suele sorprender: muchos negocios de turnos pierden el equivalente a varios días de trabajo sin darse cuenta, en huecos que nadie ocupó." },
      { type: "h2", text: "El costo real no es solo el turno" },
      { type: "p", text: "Cuando alguien falta sin avisar, no perdés solo esa franja: perdés la chance de que otra persona la hubiera reservado. Si el aviso llega a tiempo, ese lugar se libera y lo toma alguien más." },
      { type: "h2", text: "Cómo recuperar la mayor parte" },
      { type: "p", text: "No hace falta eliminar el 100% de los faltazos para que valga la pena: bajar aunque sea la mitad ya se paga solo. Una agenda online con reservas las 24 horas y recordatorios automáticos ataca las causas más comunes a la vez; la seña, si tu rubro la admite, cierra el resto." },
      { type: "p", text: `[Cupio](${CUPIO}) hace la parte de la agenda, la lista de espera y los recordatorios, y lo podés probar gratis 7 días. Para cobrar señas online, desarrollamos sistemas a medida: mirá cómo funciona en [reservas online para canchas](/reservas-canchas).` },
    ],
  },
];

export const postSlugs = posts.map((p) => p.slug);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
