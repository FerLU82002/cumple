// Todo lo que podés personalizar está acá.
const CONFIG = {
  nombre: "Looana",
  instagram: "looana_fv",
  // Fotos: guardalas en la carpeta fotos/ como 1.jpg, 2.jpg, 3.jpg... (hasta 30, sin saltear números).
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
  ]
};
