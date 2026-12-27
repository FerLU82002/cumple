// Todo lo que podés personalizar está acá.
const CONFIG = {
  nombre: "Looana",
  instagram: "looana_fv",
  // Fotos: guardalas en la carpeta fotos/ como 1.jpg, 2.jpg, 3.jpg... (hasta 30, sin saltear números).
  // Fotos que rotan en la portada, en orden. Conviene elegir las más nítidas.
  portadas: [7, 3, 10, 6, 16, 15],
  mensaje: [
    "Hoy se estrena una temporada nueva y la protagonista sos vos.",
    "Que venga con risas de las que duelen, viajes sin planear, gente que te quiera bien y muchos capítulos para volver a ver.",
    "Gracias por hacer que todo sea más lindo cuando aparecés en escena. ¡Feliz cumpleaños!"
  ],
  firma: "Con mucho cariño",
  // La tarjeta 1 usa fotos/1.jpg, la 2 usa fotos/2.jpg, y así.
  // Cada tarjeta: título, deseo y dibujo (se ve solo si todavía no hay fotos).
  filas: [
    { titulo: "Estrenos de cumpleaños", tarjetas: [
      ["Hoy brillás vos", "Que hoy todo gire a tu alrededor. Te lo ganaste.", "estrella"],
      ["Pedí tres deseos", "Y que el primero se cumpla antes de que termine el día.", "torta"],
      ["Modo aventura", "Que nunca te falten lugares lindos por descubrir.", "sol"],
      ["Modo fiesta", "Volumen alto y tu canción preferida en repetición.", "disco"],
      ["Con toda la onda", "Que nada ni nadie te saque ese estilo.", "regalo"],
      ["Estilo propio", "Seguí siendo así: única y sin copias.", "corazon"]
    ]},
    { titulo: "Top 6 deseos para tu nuevo año", top: true, tarjetas: [
      ["Tocar el cielo", "Con las dos manos y todas las veces que quieras.", "sol"],
      ["Viajar más", "Un lugar nuevo, aunque quede a una hora de casa.", "luna"],
      ["Amor del bueno", "Del que suma, acompaña y hace bien.", "corazon"],
      ["Sentirte libre", "Viento en el pelo y ningún apuro.", "globo"],
      ["Tiempo para vos", "Sin culpa, sin apuro y con el teléfono en silencio.", "estrella"],
      ["Días de sol", "Que te sobren, y que los compartas.", "sol"]
    ]},
    { titulo: "Porque es tu cumpleaños", tarjetas: [
      ["La cima es tuya", "Que llegues tan alto como te lo propongas.", "estrella"],
      ["Escenas de acción", "Porque con vos no hay capítulo aburrido.", "disco"],
      ["Un paso más", "Que cada camino que elijas te lleve a algo mejor.", "luna"],
      ["Abrazos gigantes", "Que hoy te lleguen todos los que diste.", "corazon"],
      ["Noche de gala", "Que la charla dure hasta que salga el sol.", "luna"],
      ["Continuará...", "Lo mejor de esta historia todavía no se filmó.", "estrella"]
    ]}
  ],
  // Los otros perfiles. Sus fotos van en fotos/amigos/, fotos/familia/ y fotos/colados/ como 1.jpg, 2.jpg...
  // Si faltan fotos del grupo, se completa con las de la carpeta fotos/.
  perfiles: [
    { nombre: "Amigos", carpeta: "amigos", dibujo: "globo", encuadre: "50% 0%",
      etiqueta: "Especial de amigos", bajada: "El elenco que se elige. Risas, planes improvisados y mucho cariño para la protagonista.",
      mensaje: ["Los amigos son la familia que se elige, y qué suerte haberte elegido.", "Gracias por las risas, por escuchar y por estar siempre. Que este año nos encuentre juntos muchas veces más.", "¡Feliz cumpleaños!"],
      firma: "Tus amigos",
      filas: [
        { titulo: "De tus amigos, para vos", tarjetas: [
          ["Elenco estable", "Pasan las temporadas y acá seguimos.", "estrella"],
          ["Risas aseguradas", "Que nunca nos falte un motivo para reírnos juntos.", "sol"],
          ["Plan improvisado", "Los mejores empiezan con un \"¿qué hacés hoy?\".", "luna"],
          ["Brindis grupal", "Por vos, por lo vivido y por lo que viene.", "disco"],
          ["Siempre cerca", "Para los días buenos y, sobre todo, para los otros.", "corazon"],
          ["Fiesta pendiente", "Este cumpleaños se festeja más de una vez.", "globo"]
        ]},
        { titulo: "Top 3 promesas de amigos", top: true, tarjetas: [
          ["Estar siempre", "A cualquier hora y en cualquier temporada.", "corazon"],
          ["Viajar juntos", "El próximo destino lo elegís vos.", "sol"],
          ["No crecer del todo", "Un año más, pero las mismas ganas de jugar.", "globo"]
        ]}
      ]},
    { nombre: "Familia", carpeta: "familia", dibujo: "corazon",
      portadas: [2, 1, 3], encuadre: "50% 85%",
      etiqueta: "Especial en familia", bajada: "Los que están desde el primer capítulo, orgullosos de verte brillar.",
      mensaje: ["Estamos desde el primer capítulo y cada año nos das más motivos para estar orgullosos.", "Que nunca te falten amor, salud y un lugar en casa al que volver.", "¡Feliz cumpleaños! Te queremos muchísimo."],
      firma: "Tu familia",
      filas: [
        { titulo: "De tu familia, para vos", tarjetas: [
          ["Desde el capítulo uno", "Te vimos crecer y seguimos siendo tus mayores fans.", "estrella"],
          ["Orgullo de la casa", "Por lo que lográs y, más todavía, por cómo sos.", "sol"],
          ["La mesa completa", "Que nos junte siempre un motivo para festejar.", "torta"],
          ["Abrazo familiar", "De esos largos, que arreglan cualquier día.", "corazon"],
          ["Siempre tu casa", "Vayas donde vayas, acá tenés tu lugar.", "luna"],
          ["El mejor regalo", "Tenerte en esta familia.", "regalo"]
        ]},
        { titulo: "Top 3 deseos de la familia", top: true, tarjetas: [
          ["Que seas feliz", "Lo demás viene solo.", "sol"],
          ["Que te cuides", "Y que comas bien. Alguien lo tenía que decir.", "corazon"],
          ["Que vuelvas seguido", "Siempre hay un plato para vos.", "torta"]
        ]}
      ]},
    { nombre: "Colados", carpeta: "colados", dibujo: "torta",
      etiqueta: "Entrada sin invitación", bajada: "Vinieron por la torta y se quedaron por la cumpleañera.",
      mensaje: ["No estábamos en la lista, pero no nos lo íbamos a perder.", "Que tengas un día increíble. ¿Quedó torta?"],
      firma: "Los colados",
      filas: [
        { titulo: "De los que entraron sin permiso", tarjetas: [
          ["Vinimos por la torta", "Pero también te queremos saludar.", "torta"],
          ["Trajimos a los chicos", "No había con quién dejarlos. Se portan bien, casi siempre.", "globo"],
          ["De incógnito", "Con esta cara nadie sospecha que no estoy en la lista.", "disco"],
          ["El invitado de piedra", "No habla ni baila, pero no se pierde una fiesta.", "regalo"]
        ]}
      ]}
  ]
};
