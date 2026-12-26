// Calendario de Adviento - lógica
// ---------------------------------------------------------------------------
// DÍA QUE BRILLA (para cambiar fácilmente en el futuro):
//   "auto"  -> brilla el día actual según la fecha
//   1..24   -> brilla ese día fijo
//   null    -> sin brillo
const HIGHLIGHT_DAY = "auto";
// ---------------------------------------------------------------------------

// Edita aquí el contenido de cada día (placeholders por ahora).
const DAYS = Array.from({ length: 24 }, (_, i) => {
  const day = i + 1;
  if (day === 1) {
    return {
      day,
      title: "Día 1",
      blocks: [
        {
          image: "fotodia1.jpeg",
          caption: "Una fotito tomada hoy hace exactamente 2 años, las pequeñas cosas significan mucho para mi",
        },
        {
          image: "nealfun.png",
          caption: "neal.fun es un sitio web con juegos y experimentos interactivos muy divertidos (como 'Spend Bill Gates' Money', 'The Password Game', y más). El juego del día 1 pertenece a esta página.",
          link: { url: "https://neal.fun", label: "Ir a neal.fun" },
        },
        {
          book: true,
          label: "relato corto de Hans Christian Andersen",
          text: "En el bosque crecía un pequeño abeto que no parecía estar contento con su suerte. Había sol y aire puro de sobra, pero él solo pensaba en crecer deprisa para ser grande y admirado. En verano, los niños venían a jugar cerca y decían: «¡Qué bonito arbolito!», pero a él le molestaba que no lo vieran como a los árboles altos.\n\nLlegó el invierno y, poco antes de Navidad, cortaron algunos abetos jóvenes —de los más bonitos— y se los llevaron. El pequeño abeto se preguntó adónde irían y qué pasaría con ellos.\n\nA la Navidad siguiente, le tocó el turno a él. Lo cortaron, lo cargaron en un carro y lo llevaron a una sala cálida y luminosa. Allí lo adornaron con cintas, manzanas, dulces, figuritas y velas encendidas. Por una noche fue el centro de todas las miradas; los niños bailaron a su alrededor y todos celebraron su brillo.\n\nSin embargo, al día siguiente empezaron a quitarle los adornos y, tiempo después, lo guardaron en un cuarto oscuro en lo alto de la casa, donde solo entraba un poco de luz por una rendija. Allí, rodeado de trastos viejos, recordó el bosque, el sol, el viento y los días sencillos en los que simplemente era un árbol vivo entre otros árboles.",
        },
        {
          card: true,
          emoji: "🐥",
          title: "Token para pedirle lo que sea",
          brand: "Wabi",
        },
      ],
    };
  }
  if (day === 2) {
    return {
      day,
      title: "Día 2",
      blocks: [
        {
          image: "dia2.jpeg",
          caption: "Una foto puede traerte semanas de recuerdos",
        },
        {
          roblox: true,
          amount: "840 Robux",
          title: "Premios que vale la pena compartir",
          note: "Pregunta a Wabi el código",
          redeemUrl: "https://www.roblox.com/redeem",
        },
        {
          image: "google%20musiclab.png",
          caption: "Chrome Music Lab es un sitio de Google para experimentar con la música: puedes crear canciones, ritmos, melodías y sonidos de forma visual y muy fácil. Es ideal para jugar un rato y descubrir tu lado musical. 🎶",
          link: { url: "https://musiclab.chromeexperiments.com/", label: "Ir a jugar" },
        },
        {
          book: true,
          label: "Cuento: La niña de los fósforos",
          text: "Cuento La niña de los fósforos, por Hans Christian Andersen\n\n¡Qué frío hacía!; nevaba y comenzaba a oscurecer; era la última noche del año, la noche de San Silvestre. Bajo aquel frío y en aquella oscuridad, pasaba por la calle una pobre niña, descalza y con la cabeza descubierta. Verdad es que al salir de su casa llevaba zapatillas, pero, ¡de qué le sirvieron! Eran unas zapatillas que su madre había llevado últimamente, y a la pequeña le venían tan grandes, que las perdió al cruzar corriendo la calle para librarse de dos coches que venían a toda velocidad. Una de las zapatillas no hubo medio de encontrarla, y la otra se la había puesto un mozalbete, que dijo que la haría servir de cuna el día que tuviese hijos.\n\nY así la pobrecilla andaba descalza con los desnudos piececitos completamente amoratados por el frío. En un viejo delantal llevaba un puñado de fósforos, y un paquete en una mano. En todo el santo día nadie le había comprado nada, ni le había dado un mísero chelín; volvíase a su casa hambrienta y medio helada, ¡y parecía tan abatida, la pobrecilla! Los copos de nieve caían sobre su largo cabello rubio, cuyos hermosos rizos le cubrían el cuello; pero no estaba ella para presumir.\n\nEn un ángulo que formaban dos casas —una más saliente que la otra—, se sentó en el suelo y se acurrucó hecha un ovillo. Encogía los piececitos todo lo posible, pero el frío la iba invadiendo, y, por otra parte, no se atrevía a volver a casa, pues no había vendido ni un fósforo, ni recogido un triste céntimo. Su padre le pegaría, además de que en casa hacía frío también; solo los cobijaba el tejado, y el viento entraba por todas partes, pese a la paja y los trapos con que habían procurado tapar las rendijas. Tenía las manitas casi ateridas de frío. ¡Ay, un fósforo la aliviaría seguramente! ¡Si se atreviese a sacar uno solo del manojo, frotarlo contra la pared y calentarse los dedos! Y sacó uno: «¡ritch!».\n\n¡Cómo chispeó y cómo quemaba! Dio una llama clara, cálida, como una lucecita, cuando la resguardó con la mano; una luz maravillosa. Parecióle a la pequeñuela que estaba sentada junto a una gran estufa de hierro, con pies y campana de latón; el fuego ardía magníficamente en su interior, ¡y calentaba tan bien! La niña alargó los pies para calentárselos a su vez, pero se extinguió la llama, se esfumó la estufa, y ella se quedó sentada, con el resto de la consumida cerilla en la mano.\n\nEncendió otra, que, al arder y proyectar su luz sobre la pared, volvió a esta transparente como si fuese de gasa, y la niña pudo ver el interior de una habitación donde estaba la mesa puesta, cubierta con un blanquísimo mantel y fina porcelana. Un pato asado humeaba deliciosamente, relleno de ciruelas y manzanas. Y lo mejor del caso fue que el pato saltó fuera de la fuente y, anadeando por el suelo con un tenedor y un cuchillo a la espalda, se dirigió hacia la pobre muchachita. Pero en aquel momento se apagó el fósforo, dejando visible tan solo la gruesa y fría pared. Encendió la niña una tercera cerilla, y se encontró sentada debajo de un hermosísimo árbol de Navidad. Era aún más alto y más bonito que el que viera la última Nochebuena, a través de la puerta de cristales, en casa del rico comerciante. Millares de velitas, ardían en las ramas verdes, y de estas colgaban pintadas estampas, semejantes a las que adornaban los escaparates. La pequeña levantó los dos bracitos… y entonces se apagó el fósforo. Todas las lucecitas se remontaron a lo alto, y ella se dio cuenta de que eran las rutilantes estrellas del cielo; una de ellas se desprendió y trazó en el firmamento una larga estela de fuego.\n\n«Alguien se está muriendo» —pensó la niña—, pues su abuela, la única persona que la había querido, pero que estaba muerta ya, le había dicho: —Cuando una estrella cae, una alma se eleva hacia Dios.\n\nFrotó una nueva cerilla contra la pared; se iluminó el espacio inmediato, y apareció la anciana abuelita, radiante, dulce y cariñosa.\n\n—¡Abuelita! —exclamó la pequeña—. ¡Llévame, contigo! Sé que te irás también cuando se apague el fósforo, del mismo modo que se fueron la estufa, el asado y el árbol de Navidad.\n\nApresurandose a encender los fósforos que le quedaban, afanosa de no perder a su abuela; y los fósforos brillaron con luz más clara que la del pleno día. Nunca la abuelita había sido tan alta y tan hermosa; tomó a la niña en el brazo y, envueltas las dos en un gran resplandor, henchidas de gozo, emprendieron el vuelo hacia las alturas, sin que la pequeña sintiera ya frío, hambre ni miedo. Estaban en la mansión de Dios Nuestro Señor.\n\nPero en el ángulo de la casa, la fría madrugada descubrió a la chiquilla, rojas las mejillas, y la boca sonriente… Muerta, muerta de frío en la última noche del Año Viejo. La primera mañana del Nuevo Año iluminó el pequeño cadáver, sentado, con sus fósforos, un paquetito de los cuales aparecía consumido casi del todo. «¡Quiso calentarse!», dijo la gente. Pero nadie supo las maravillas que había visto, ni el esplendor con que, en compañía de su anciana abuelita, había subido a la gloria del Año Nuevo.",
        },
      ],
    };
  }
  if (day === 3) {
    return {
      day,
      title: "Día 3",
      blocks: [
        {
          question: true,
          text: "¿Me quieres?",
          yes: "Sí",
          no: "No",
          reveal: [
            {
              poem: true,
              image: "ftdia3.jpeg",
              title: "Tus ojos",
              label: "Abrir poema",
              text: "En tus ojos duerme el universo,\nel brillo de estrellas lejanas,\nla profundidad de los mares\ny el misterio de mil mañanas.\n\nTu mirada, poema sin palabras,\nque atraviesa el alma en silencio;\ndos luceros en la penumbra,\ndos mundos donde me pierdo.\n\nEn cada parpadeo descubro\nun horizonte desconocido;\ny entre tanta inmensidad,\nencuentro mi propio destino.\n\nQue nunca se apague su luz,\nni se extinga su resplandor;\npues en tus ojos encuentro\nmi refugio y mi razón.",
            },
            {
              image: "fotojuegodia3.png",
              caption: "Zoomquilt es una obra de arte infinita: una imagen que se acerca sin parar y va revelando mundos y personajes surrealistas. Es hipnótica y relajante; puedes dejar que avance sola y perderte en el zoom. 🌀",
              link: { url: "https://zoomquilt.org/", label: "Ir a jugar" },
            },
            {
              collectible: true,
              image: "Vaquita.png",
              label: "Regalo especial coleccionable",
            },
          ],
        },
      ],
    };
  }
  if (day === 4) {
    return {
      day,
      title: "Día 4",
      blocks: [
        {
          image: "ftdia4.jpeg",
          caption: "Revive cada momento",
        },
        {
          bookLink: true,
          url: "https://archiveofourown.org/works/89389511",
          label: "Abrir historia",
        },
        {
          image: "fotodia4pagina.png",
          caption: "CityRT es un juego de construcción de ciudades online: empiezas con un terreno y vas creando calles, edificios y zonas para hacer crecer tu ciudad a tu ritmo. Es relajante, libre y perfecto para construir sin prisa. 🏙️",
          link: { url: "https://cityrt.com/play/?map=riverside", label: "Ir a construir" },
        },
        {
          cipher: true,
          text: "Wabi quiere darte una sorpresa...",
        },
      ],
    };
  }
  if (day === 5) {
    return {
      day,
      title: "Día 5",
      blocks: [
        {
          image: "ftdia5.jpeg",
          caption: "buenos días :3",
        },
        {
          image: "ftpaginadia5.png",
          caption: "Glyphr Studio es un editor de tipografías gratuito y de código abierto que funciona directamente en el navegador, pensado principalmente para aficionados y personas que comienzan en el diseño tipográfico. No requiere instalación ni registro y permite crear una fuente desde cero o modificar archivos existentes.",
          link: { url: "https://glyphrstudio.com/", label: "Ir a Glyphr Studio" },
        },
        {
          mission: true,
          completed: true,
          text: "Crea tu propia fuente con Glyphr Studio y envía a Wabi el archivo <strong>.ttf</strong> o <strong>.otf</strong> para recibir más recompensas 🎁",
          button: "Aceptar misión",
          reward: {
            image: "misioncompleta.png",
            text: "revisa tu bandeja de steam!",
          },
        },
        {
          challenge: true,
          image: "paperized.png",
          label: "Reto",
        },
      ],
    };
  }
  if (day === 6) {
    return {
      day,
      title: "Día 6",
      blocks: [
        {
          image: "dia6primavera.jpeg",
          caption: "Primavera infinita",
        },
        {
          image: "dia6.webp",
          caption: "A Dark Room es un clásico de culto de Doublespeak Games: un juego de supervivencia e incremental con estética minimalista y una atmósfera muy especial. Empiezas en una habitación oscura y fría, alimentando una hoguera, y poco a poco vas recolectando recursos, construyendo tu refugio y explorando un mundo hostil. Es gratis, se juega directamente en el navegador y engancha muchísimo. 🔥",
          link: { url: "https://adarkroom.doublespeakgames.com/", label: "Jugar A Dark Room" },
        },
        {
          mission: true,
          text: "Completa el <strong>día 1</strong> de <strong>A Dark Room</strong> para obtener más recompensas 🎁",
          button: "Aceptar misión",
        },
        {
          stamp: true,
          image: "stamp.png",
          downloadName: "estampilla-4lau.png",
          label: "Abrir estampilla",
          note: "Toca para verla y descargarla",
        },
      ],
    };
  }
  if (day === 7) {
    return {
      day,
      title: "Día 7",
      blocks: [
        {
          image: "dia7ft1.jpeg",
          caption: "Paloma Lau",
        },
        {
          image: "dia7.png",
          caption: "Quick, Draw! es un experimento de Google con inteligencia artificial: te da una palabra y tienes 20 segundos para dibujarla mientras una red neuronal intenta adivinar qué es. A veces acierta y a veces no, pero cada dibujo la ayuda a aprender. Tus trazos también se suman al mayor conjunto de datos de garabatos del mundo, compartido para ayudar a la investigación. Es gratis y se juega directamente en el navegador. 🎨<br><br>En la foto te pidieron una estufa... y dibujaste un corazón 💛",
          link: { url: "https://quickdraw.withgoogle.com/", label: "Jugar Quick, Draw!" },
        },
        {
          book: true,
          label: "Cuento: La oveja negra",
          text: "En un lejano país existió hace muchos años una Oveja negra. Fue fusilada.\n\nUn siglo después, el rebaño arrepentido le levantó una estatua ecuestre que quedó muy bien en el parque.\n\nAsí, en lo sucesivo, cada vez que aparecían ovejas negras eran rápidamente pasadas por las armas para que las futuras generaciones de ovejas comunes y corrientes pudieran ejercitarse también en la escultura.",
        },
      ],
    };
  }
  if (day === 8) {
    return {
      day,
      title: "Día 8",
      blocks: [
        {
          image: "dia8ftprimera.jpeg",
          caption: "Que habrá ahí?",
        },
        {
          image: "dia8.png",
          caption: "skribbl.io es un juego gratis de dibujar y adivinar en línea, tipo Pictionary. Cada ronda, un jugador recibe una palabra y tiene que dibujarla mientras los demás intentan adivinarla por el chat. Quien acierta y quien dibuja bien suman puntos, y al final gana quien tenga más. Se puede jugar con desconocidos o crear una sala privada con amigos. Es gratis, funciona en el navegador y también tiene versión para móvil. 🎨",
          link: { url: "https://skribbl.io/", label: "Jugar skribbl.io" },
        },
        {
          book: true,
          label: "Cuento: El eclipse",
          text: "Augusto Monterroso\n\nCuando fray Bartolomé Arrazola se sintió perdido aceptó que ya nada podría salvarlo. La selva poderosa de Guatemala lo había apresado, implacable y definitiva. Ante su ignorancia topográfica se sentó con tranquilidad a esperar la muerte. Quiso morir allí, sin ninguna esperanza, aislado, con el pensamiento fijo en la España distante, particularmente en el convento de los Abrojos, donde Carlos Quinto condescendiera una vez a bajar de su eminencia para decirle que confiaba en el celo religioso de su labor redentora.\n\nAl despertar se encontró rodeado por un grupo de indígenas de rostro impasible que se disponían a sacrificarlo ante un altar, un altar que a Bartolomé le pareció como el lecho en que descansaría, al fin, de sus temores, de su destino, de sí mismo.\n\nTres años en el país le habían conferido un mediano dominio de las lenguas nativas. Intentó algo. Dijo algunas palabras que fueron comprendidas.\n\nEntonces floreció en él una idea que tuvo por digna de su talento y de su cultura universal y de su arduo conocimiento de Aristóteles. Recordó que para ese día se esperaba un eclipse total de sol. Y dispuso, en lo más íntimo, valerse de aquel conocimiento para engañar a sus opresores y salvar la vida.\n\n-Si me matáis -les dijo- puedo hacer que el sol se oscurezca en su altura.\n\nLos indígenas lo miraron fijamente y Bartolomé sorprendió la incredulidad en sus ojos. Vio que se produjo un pequeño consejo, y esperó confiado, no sin cierto desdén.\n\nDos horas después el corazón de fray Bartolomé Arrazola chorreaba su sangre vehemente sobre la piedra de los sacrificios (brillante bajo la opaca luz de un sol eclipsado), mientras uno de los indígenas recitaba sin ninguna inflexión de voz, sin prisa, una por una, las infinitas fechas en que se producirían eclipses solares y lunares, que los astrónomos de la comunidad maya habían previsto y anotado en sus códices sin la valiosa ayuda de Aristóteles.\n\nFIN",
        },
      ],
    };
  }
  if (day === 9) {
    return {
      day,
      title: "Día 9",
      blocks: [
        {
          image: "ftdia9.jpeg",
          caption: "Tortuguita :3",
        },
        {
          image: "ftwikipediadia9.png",
          link: { url: "https://es.wikipedia.org/wiki/Especial:Aleatoria", label: "Ir a una página aleatoria de la Wikipedia" },
        },
        {
          book: true,
          label: "Cuento: El hombre que aprendió a ladrar",
          text: "Mario Benedetti\n\nLo cierto es que fueron años de arduo y pragmático aprendizaje, con lapsos de desalineamiento en los que estuvo a punto de desistir. Pero al fin triunfó la perseverancia y Raimundo aprendió a ladrar. No a imitar ladridos, como suelen hacer algunos chistosos o que se creen tales, sino verdaderamente a ladrar. ¿Qué lo había impulsado a ese adiestramiento? Ante sus amigos se autoflagelaba con humor: “La verdad es que ladro por no llorar”. Sin embargo, la razón más valedera era su amor casi franciscano hacia sus hermanos perros. Amor es comunicación.\n\n¿Cómo amar entonces sin comunicarse?\n\nPara Raimundo representó un día de gloria cuando su ladrido fue por fin comprendido por Leo, su hermano perro, y (algo más extraordinario aún) él comprendió el ladrido de Leo. A partir de ese día Raimundo y Leo se tendían, por lo general en los atardeceres, bajo la glorieta y dialogaban sobre temas generales. A pesar de su amor por los hermanos perros, Raimundo nunca había imaginado que Leo tuviera una tan sagaz visión del mundo.\n\nPor fin, una tarde se animó a preguntarle, en varios sobrios ladridos: “Dime, Leo, con toda franqueza: ¿qué opinás de mi forma de ladrar?”. La respuesta de Leo fue bastante escueta y sincera: “Yo diría que lo haces bastante bien, pero tendrás que mejorar. Cuando ladras, todavía se te nota el acento humano.”\n\nFIN",
        },
        {
          card: true,
          emoji: "🐥",
          title: "Token para pedirle lo que sea",
          brand: "Wabi",
        },
      ],
    };
  }
  if (day === 10) {
    return {
      day,
      title: "Día 10",
      blocks: [
        {
          image: "dia10globo.jpeg",
          caption: "lol",
        },
        {
          image: "dia10regalo.png",
          glow: true,
          caption: "Revisa la bandeja de Steam para obtener Golf With Your Friends 🎮",
        },
        {
          book: true,
          label: "Cuento: El gesto de la muerte",
          text: "Jean Cocteau\n\nUn joven jardinero persa dice a su príncipe:\n\n-¡Sálvame! Encontré a la Muerte esta mañana. Me hizo un gesto de amenaza. Esta noche, por milagro, quisiera estar en Ispahán.\n\nEl bondadoso príncipe le presta sus caballos. Por la tarde, el príncipe encuentra a la Muerte y le pregunta:\n\n-Esta mañana ¿por qué hiciste a nuestro jardinero un gesto de amenaza?\n\n-No fue un gesto de amenaza -le responde- sino un gesto de sorpresa. Pues lo veía lejos de Ispahán esta mañana y debo tomarlo esta noche en Ispahán.\n\nFIN",
        },
      ],
    };
  }
  if (day === 11) {
    return {
      day,
      title: "Día 11",
      blocks: [
        {
          image: "dia11.png",
          caption: "Radio Garden es un proyecto gratis que convierte el mundo en una radio gigante: giras el globo, te acercas a cualquier ciudad y escuchas en vivo sus emisoras locales. No hay que registrarse y funciona directo en el navegador. 🌍🎧<br><br>En la captura suena ALR Jazz Radio, desde Cartagena de Indias, Colombia 🎷",
          link: { url: "https://radio.garden/", label: "Jugar radio.garden" },
        },
        {
          book: true,
          label: "Cuento: Orfeo y las sirenas",
          text: "Apolodoro de Atenas\n\nCuando los Argonautas pasaron en su nave por el sitio fatal, las sirenas cantaron para atraerles; pero Orfeo cantó con más dulzura y las eclipsó con los acentos de su lira. Y, como según tenía dispuesto el destino, la vida de las sirenas debía cesar en el momento que alguien escuchara sus cantos sin sentir el hechizo que estos producían, se precipitaron al mar y quedaron convertidas en rocas.\n\nFIN",
        },
      ],
    };
  }
  if (day === 12) {
    return {
      day,
      title: "Día 12",
      blocks: [
        {
          image: "dia12.png",
          caption: "BitEdit es una página para modificar los archivos de BitLife. Te permite desencriptar el archivo MONETIZATIONVARS, editar sus datos y volver a encriptarlo para usarlo en el juego. Es gratis y funciona directamente en el navegador. 🛠️🎮",
          link: { url: "https://bitedit.pages.dev/", label: "Abrir BitEdit" },
        },
        {
          book: true,
          label: "Cuento: Los ojos culpables",
          text: "Ah’med el Qalyubi\n\nCuentan que un hombre compró a una muchacha por cuatro mil denarios. Un día la miró y echó a llorar. La muchacha le preguntó por qué lloraba; él respondió:\n\n-Tienes tan bellos ojos que me olvido de adorar a Dios.\n\nCuando quedó sola, la muchacha se arrancó los ojos. Al verla en ese estado el hombre se afligió y le dijo:\n\n-¿Por qué te has maltratado así? Has disminuido tu valor.\n\nElla le respondió:\n\n-No quiero que haya nada en mí que te aparte de adorar a Dios.\n\nA la noche, el hombre oyó en sueños una voz que le decía:\n\n-La muchacha disminuyó su valor para ti, pero lo aumentó para nosotros y te la hemos tomado.\n\nAl despertar, encontró cuatro mil denarios bajo la almohada. La muchacha estaba muerta.\n\nFIN",
        },
      ],
    };
  }
  if (day === 13) {
    return {
      day,
      title: "Día 13",
      blocks: [
        {
          image: "dia13.png",
          caption: "NUKEMAP es una herramienta educativa que simula explosiones nucleares en cualquier lugar del mundo. Eliges el punto en el mapa, el tipo de bomba y la altura de la explosión, y muestra el alcance de la bola de fuego, la onda expansiva, la radiación y una estimación de las víctimas. ☢️🗺️",
          link: { url: "https://nuclearsecrecy.com/nukemap/", label: "Abrir NUKEMAP" },
        },
        {
          book: true,
          label: "Cuento: Tren de la mañana",
          text: "Thomas Bernhard\n\nSentados en el tren de la mañana, miramos por la ventanilla precisamente cuando pasamos por el barranco al que, hace quince años, cayó el grupo de colegiales con el que íbamos de excursión a la cascada, y pensamos en que nosotros nos salvamos pero los otros, sin embargo, están muertos para siempre. La profesora que llevaba a nuestro grupo a la cascada se ahorcó inmediatamente después de la sentencia de la Audiencia de Salzburgo, que fue de ocho años de prisión. Cuando el tren pasa por ese sitio, oímos, con los gritos del grupo, nuestros propios gritos.\n\nFIN",
        },
      ],
    };
  }
  if (day === 14) {
    return {
      day,
      title: "Día 14",
      blocks: [
        {
          image: "dia14.png",
          caption: "Music-Map es un mapa interactivo de artistas: escribes el nombre de un cantante o banda y te muestra un mapa con otros artistas parecidos, ordenados según su similitud. Al hacer clic en cualquiera de ellos, el mapa se centra en ese artista y puedes seguir descubriendo música nueva. Es gratis y funciona directamente en el navegador. 🎵🗺️",
          link: { url: "https://www.music-map.com/", label: "Abrir Music-Map" },
        },
        {
          card: true,
          emoji: "🎧",
          title: "Token para que Wabi te haga un beat",
          brand: "Wabi",
          note: "Vale por un beat. Dale a Wabi un género y un tema.",
        },
        {
          book: true,
          label: "Cuento: Revancha",
          text: "Giraldus Cambrensis\n\nEl señor de Château-roux en Francia mantenía en su castillo a un hombre al que había castrado y cegado. Este hombre, a fuerza de prolongados hábitos, conocía de memoria los largos pasillos del castillo y los escalones que conducían a las torres. Aprovechando el hecho de que todos lo consideraban un inválido, puso en efecto su plan para vengarse. Subió a las habitaciones y tomó a su único hijo y heredero del gobernador del castillo, y lo llevó a lo alto de la torre, no sin antes pasar los pestillos de las puertas desde adentro, impidiendo el acceso a la escalera. Desde la almena de la torre llamó la atención de los que estaban abajo, y amenazó con lanzar al niño si no venía el gobernador de inmediato.\n\nEl gobernador del castillo llegó corriendo y, aterrorizado, procuró por todos los medios el rescate de su hijo, pero recibió por respuesta que eso sólo podría llevarse a efecto por la misma mutilación de las partes bajas, tal como el señor del castillo había infligido en él. El gobernador, luego de suplicar en vano por clemencia, finalmente accedió, e hizo que le fuera propinado un fuerte golpe en el cuerpo; la gente que presenciaba la escena irrumpió en gritos y lamentos, como si se hubiera mutilado.\n\nEl ciego le preguntó dónde había sentido el mayor dolor. Cuando el gobernador le respondió que “en los riñones”, dijo que era falso y amenazó con lanzar al niño. Al hombre se le propinó un segundo golpe, y aseguró que lo que más le había dolido había sido el corazón. El ciego expresó incredulidad y volvió a acercar al niño al borde de la almena. La tercera vez, sin embargo, el gobernador, para salvar a su hijo, realmente se castró; y cuando exclamó que el mayor dolor lo había sentido en los dientes, el ciego dijo: “Es cierto, como ha de ser creído un hombre que haya pasado por tal experiencia. Tú has vengado, en parte, mis heridas. He de enfrentar la muerte con mayor satisfacción, y tú no podrás ni concebir otro hijo, ni ser reconfortado por este acto”.\n\nA continuación, se precipitó desde lo alto de la torre con el niño, y al caer al suelo se rompieron las extremidades y murieron en el acto. El señor del castillo ordenó la construcción en el lugar, por el alma del niño, de un monasterio, que todavía está en pie, y se llama De Doloribus.\n\nFIN",
        },
      ],
    };
  }
  if (day === 15) {
    return {
      day,
      title: "Día 15",
      blocks: [
        {
          image: "ftdia15primera.jpeg",
          caption: "🐧💛",
        },
        {
          image: "dia15.png",
          caption: "Long Doge Challenge es un juego gratis y sin sentido que convierte a un Doge pixelado en un perro interminable: haces scroll hacia abajo, el doge se estira cada vez más y tú vas juntando «wows». Tiene rarezas como los «LARGE wows», los wows arcoíris, los modos DogePrime y FibonacciDoge, y 100 «Secret Wows» escondidos por descubrir. No hay que registrarse y funciona directo en el navegador. 🐕✨",
          link: { url: "https://longdogechallenge.com/", label: "Jugar Long Doge Challenge" },
        },
        {
          book: true,
          label: "Poema: Romance del rey moro que perdió Alhama",
          text: "Anónimo español - c. 1500\n\nPaseábase el rey moro\npor la ciudad de Granada,\ndesde la puerta de Elvira\nhasta la de Vivarrambla.\n«¡Ay de mi Alhama!»\n\nCartas le fueron venidas\nque Alhama era ganada:\nlas cartas echó en el fuego,\ny al mensajero matara.\n«¡Ay de mi Alhama!»\n\nDescabalga de una mula,\ny en un caballo cabalga;\npor el Zacatín arriba\nsubido se había al Alhambra.\n«¡Ay de mi Alhama!»\n\nComo en el Alhambra estuvo,\nal mismo punto mandaba\nque se toquen sus trompetas,\nsus añafiles de plata.\n«¡Ay de mi Alhama!»\n\nY que las cajas de guerra\napriesa toquen al arma,\nporque lo oigan sus moros,\nlos de la Vega y Granada.\n«¡Ay de mi Alhama!»\n\nLos moros que el son oyeron\nque al sangriento Marte llama,\nuno a uno y dos a dos\njuntado se ha gran batalla.\n«¡Ay de mi Alhama!»\n\nAllí habló un moro viejo,\nde esta manera hablara:\n—¿Para qué nos llamas, rey,\npara qué es esta llamada?—\n«¡Ay de mi Alhama!»\n\n—Habéis de saber, amigos,\nuna nueva desdichada:\nque cristianos de braveza\nya nos han ganado Alhama.\n«¡Ay de mi Alhama!»\n\nAllí habló un alfaquí\nde barba crecida y cana:\n—¡Bien se te emplea, buen rey,\nbuen rey, bien se te empleara!\n«¡Ay de mi Alhama!»\n\nMataste los Bencerrajes,\nqu’eran la flor de Granada;\ncogiste los tornadizos\nde Córdoba la nombrada.\n«¡Ay de mi Alhama!»\n\nPor eso mereces, rey,\nuna pena muy doblada:\nque te pierdas tú y el reino,\ny aquí se pierda Granada.—\n«¡Ay de mi Alhama!»",
        },
      ],
    };
  }
  if (day === 16) {
    return {
      day,
      title: "Día 16",
      blocks: [
        {
          image: "dia16.png",
          caption: "Un tres en raya personalizado hecho para ti: elige tu ficha, corazón o gatito, y juega. 💗🐱<br><br>Descarga el juego para Windows (94 MB) y ábrelo para jugar.",
          link: { url: "TresEnRaya.exe", label: "Descargar TresEnRaya.exe", download: true },
        },
        {
          book: true,
          label: "Cuento: Caballo imaginando a Dios",
          text: "Augusto Monterroso\n\n“A pesar de lo que digan, la idea de un cielo habitado por Caballos y presidido por un Dios con figura equina repugna al buen gusto y a la lógica más elemental, razonaba los otros días el caballo.\n\nTodo el mundo sabe -continuaba en su razonamiento- que si los Caballos fuéramos capaces de imaginar a Dios lo imaginaríamos en forma de Jinete.”\n\nFIN",
        },
        {
          card: true,
          emoji: "🍕",
          title: "Token para pedirle a Wabi cualquier comida",
          brand: "Wabi",
          note: "Vale por cualquier comida que quieras pedir a Wabi.",
        },
      ],
    };
  }
  if (day === 17) {
    return {
      day,
      title: "Día 17",
      blocks: [
        {
          image: "dia17.jpeg",
          caption: "👀💛",
        },
        {
          image: "dia17juego.png",
          caption: "Optical Toys es una colección gratis de ilusiones ópticas y juguetes que engañan al cerebro, creada por Toms Toys. Cada tarjeta abre una ilusión interactiva distinta: líneas que parecen torcidas, círculos que parecen moverse, caras que se transforman en monstruos, un tono que sube sin parar y muchas más. No hay que registrarse y funciona directo en el navegador. 👀🧠",
          link: { url: "https://optical.toys/", label: "Abrir Optical Toys" },
        },
        {
          book: true,
          label: "Cuento: Catequesis",
          text: "Marco Denevi\n\n-El hombre -enseñó el Maestro- es un ser débil.\n\n-Ser débil -propagó el apóstol- es ser un cómplice.\n\n-Ser cómplice -sentenció el Gran Inquisidor- es un criminal.\n\nFIN",
        },
      ],
    };
  }
  if (day === 18) {
    return {
      day,
      title: "Día 18",
      blocks: [
        {
          image: "dia18.jpeg",
          caption: "🍦💛",
        },
        {
          image: "dia18juego.png",
          caption: "Zen Garden es un juguete de Paint Toys para relajarte dibujando en arena: arrastras el mouse o el dedo y vas trazando surcos como si peinaras un jardín zen. Puedes elegir el ancho de la rastrilla (S, M, W) y cuántos dientes tiene (1, 2, 3, 5 o 7), guardar tu dibujo como imagen o limpiar el lienzo. Es gratis y funciona directo en el navegador. 🪨🌿",
          link: { url: "https://paint.toys/zen-garden/", label: "Abrir Zen Garden" },
        },
        {
          book: true,
          label: "Cuento: Danza macabra III",
          text: "Enrique Anderson Imbert\n\nCuando Pablo tenía diez años bajó al sótano y vio a su padre ahorcado del techo. El choque fue espantoso: quedó melancólico, estremecido, tartamudo. Pasaron diez años y se casó con una niña a la que acababa de conocer en una playa veraniega. La noche de bodas descubrió que su mujer padecía de una subluxación de la columna cervical: las vértebras comprimían unas raíces nerviosas. Pablo, el melancólico, el estremecido, el tartamudo, tuvo que aprender a aliviarla del dolor. Le enlazaba el cuello y la barbilla y, tirando de una cuerda que corría por una polea del techo, la levantaba hasta que quedase en puntillas. Todas las noches creaba abismos bajo los pies de su mujer. Abismos chiquititos. Con ellos se fue llenando el abismo grandote que durante diez años había obsesionado a Pablo, desde que lo vio una vez bajo los pies de su padre. Se acostumbró a manejar la horca. Hasta la idea misma de la horca le divertía. Viendo a su mujer como una guinda se le alegraba el ánimo. Al final perdió la melancolía, el estremecimiento, la tartamudez y la mujer.\n\nFIN",
        },
      ],
    };
  }
  if (day === 19) {
    return {
      day,
      title: "Día 19",
      blocks: [
        {
          image: "dia19.png",
          caption: "Pug in a Rug es un sitio de The Useless Web que solo tiene un pug envuelto en una cobija y un contador de cuántos segundos llevas «honrando al pug». Mientras más tiempo te quedas mirándolo, más sube tu rango como su asistente.",
          link: { url: "https://puginarug.com/", label: "Abrir Pug in a Rug" },
        },
        {
          certificate: true,
        },
        {
          book: true,
          label: "Poema: Romance de rosa fresca",
          text: "Anónimo español - c. 1500\n\n—Rosa fresca, rosa fresca,\ntan garrida y con amor,\ncuando vos tuve en mis brazos,\nno vos supe servir, no;\ny agora que os serviría\nno vos puedo haber, no.\n\n—Vuestra fue la culpa, amigo,\nvuestra fue, que mía no;\nenviátesme una carta\ncon un vuestro servidor,\ny en lugar de recaudar\nél dijera otra razón:\nque érades casado, amigo,\nallá en tierras de León;\nque tenéis mujer hermosa\ny hijos como una flor.\n\n—Quien os lo dijo, señora,\nno vos dijo verdad, no;\nque yo nunca entré en Castilla\nni allá en tierras de León,\nsino cuando era pequeño,\nque no sabía de amor.",
        },
      ],
    };
  }
  if (day === 20) {
    return {
      day,
      title: "Día 20",
      blocks: [
        {
          image: "dia20.jpeg",
          caption: "💌💛",
        },
        {
          image: "dia20juego.png",
          caption: "Thirdle es un mini crucigrama diario: tienes seis intentos para resolverlo y empiezas con dos letras ya colocadas. Después de cada intento, las letras cambian de color para dar pistas: verde acierta letra y posición, naranja acierta la letra pero no la posición, morado pertenece a otra palabra y negro no se usa. También tiene modo bonus, ilimitado y otros juegos. 🧩",
          link: { url: "https://thirdle.org/", label: "Abrir Thirdle" },
        },
        {
          book: true,
          label: "Poema: Romance de doña Alda",
          text: "Anónimo español - c. 1500\n\nEn París está doña Alda\nla esposa de don Roldán,\ntrescientas damas con ella\npara bien la acompañar:\ntodas visten un vestido,\ntodas calzan un calzar,\ntodas comen a una mesa,\ntodas comían de un pan,\nsino era sola doña Alda,\nque era la mayoral.\nLas ciento hilaban oro,\nlas ciento tejen cendal,\nlas ciento instrumentos tañen,\npara doña Alda holgar.\nAl son de los instrumentos\ndoña Alda adormido se ha:\nensoñado había un sueño,\nun sueño de gran pesar.\nRecordó despavorida\ny con un pavor muy grand,\nlos gritos daba tan grandes\nque se oían en la ciudad.\nAllí hablaron sus doncellas,\nbien oiréis lo que dirán:\n—¿Qué es aquesto, mi señora?\n¿quién es el que os hizo mal?\n—Un sueño soñé, doncellas,\nque me ha dado gran pesar;\nque me veía en un monte\nen un desierto lugar:\nde so los montes muy altos\nun azor vide volar,\ntras dél viene una aguililla\nque lo ahinca muy mal.\nEl azor con grande cuita,\nmetióse so mi brial;\nel águila con grande ira\nde allí lo iba a sacar;\ncon las uñas lo despluma,\ncon el pico lo deshaz.—\nAllí habló su camarera,\nbien oiréis lo que dirá:\n—Aquese sueño, señora,\nbien os lo entiendo soltar;\nel azor es vuestro esposo,\nque viene de allen la mar;\nel águila sedes vos,\ncon la cual ha de casar,\ny aquel monte es la iglesia\ndonde os han de velar.\n—Si así es, mi camarera,\nbien te lo entiendo pagar.—\nOtro día de mañana\ncartas de fuera le traen;\ntintas venían de dentro,\nde fuera escritas con sangre,\nque su Roldán era muerto\nen la caza de Roncesvalles.",
        },
      ],
    };
  }
  if (day === 21) {
    return {
      day,
      title: "Día 21",
      blocks: [
        {
          image: "dia21juego.png",
          caption: "Noillirk es un juego de Daily en el que hay que pensar como la mayoría: lees una pregunta y respondes lo primero que se te ocurra. Mientras más gente haya dado esa misma respuesta, más alto subes: la respuesta más popular suma 100 puntos, y tienes siete preguntas de 25 segundos cada una para llegar lo más alto posible. 🎈",
          link: { url: "https://noillirk.org/", label: "Abrir Noillirk" },
        },
        {
          book: true,
          label: "Cuento: Centinela",
          text: "Fredric Brown\n\nEstaba húmedo, lleno de barro; tenía hambre y frío, y se hallaba a cincuenta mil años luz de su casa.\n\nUn sol daba una rara luz y la gravedad, que era el doble de aquella a la que él estaba acostumbrado, hacía difícil cada movimiento.\n\nPero en decenas de millares de años, esta parte de la guerra no había cambiado. Los pilotos del espacio tenían que ser ágiles con sus diminutas astronaves y sus armas refinadas. Cuando las naves aterrizaban, sin embargo, era los soldados de infantería quienes debían hacerse dueños del terreno, palmo a palmo y costase la sangre que costase. Esto era precisamente lo que sucedía en aquel maldito planeta de una estrella de la que no había oído hablar hasta que puso el pie sobre él. Y, ahora, era terreno sagrado porque los extranjeros también estaban allí. Los extranjeros, la otra única raza inteligente en la Galaxia… raza cruel de monstruos abominables y repulsivos.\n\nSe había tomado contacto con ellos cerca del centro de la Galaxia, después de la colonización lenta y dificultosa de unos doce mil planetas. Fue guerra a primera vista: habían disparado sin siquiera intentar negociaciones o firmar una paz.\n\nAhora se luchaba planeta por planeta en una guerra amarga. Se sentía húmedo, lleno de polvo, frío y hambriento; el día era crudo, con un viento que dolía en los ojos. Pero los extranjeros estaban tratando de infiltrarse y cada puesto avanzado era vital.\n\nEstaba alerta y con el fusil preparado. A cincuenta mil años luz de su casa, luchando en un mundo extraño y dudando si viviría para volver a ver el suyo.\n\nY entonces vio a uno de aquellos extranjeros que se arrastraba hacia él. Encaró el fusil y disparó. El extranjero dio ese grito extraño que ellos dan y después quedó tendido sobre el suelo.\n\nLe hizo temblar el espectáculo de aquel ser tumbado a sus pies. Uno puede acostumbrarse a ello después de un rato, pero él no lo había logrado nunca. ¡Eran unas criaturas tan repulsivas, con solo dos brazos y dos piernas, y una piel horriblemente clara y sin escamas…!\n\nFIN",
        },
      ],
    };
  }
  if (day === 22) {
    return {
      day,
      title: "Día 22",
      blocks: [
        {
          art: true,
          image: "dia22.png",
          title: "Para Lau by Wabi",
          price: "1 millón de dólares",
        },
        {
          book: true,
          label: "Cuento: Cabeza rapada",
          text: "Jesús Fernández Santos\n\nEra un viento templado. Las hojas volaban llenando la calzada, remontándose hasta caer de nuevo desde las copas de los árboles. Su cabeza rapada al cero, aparecía oscura del sudor y el sol, como las piernas con sus largos pantalones de pana. No había cumplido los diez años; era un chico pequeño. Íbamos andando a través de aquel amplio paseo, mecidos por el rumor de los frondosos eucaliptos, envueltos en remolinos de polvo y hojas secas que lo invadían todo: los rincones de los bancos, las vías… Menudas y rojizas, pardas, como de castaño enano o abedul, llenaban todos los huecos por pequeños que fuesen, pegándose a nosotros como el alma al cuerpo.\n\nCruzaban sombras negras, luminosas, de los coches; los faros rojos atrás, acentuando su tono hasta el morado. Aunque no hacía frío nos arrimamos a una hoguera en que el guarda de las obras quemaba ramas de eucaliptos esparciendo al aire un agradable olor a monte abierto. Allí estuvimos un buen rato, llenando de él nuestros pulmones, hasta que el chico se puso a toser de nuevo.\n\n-¿Te duele? -le pregunté.\n\nY contestó:\n\n-Un poco -hablando como con gran trabajo.\n\n-Podemos estar un poco más, si quieres.\n\nDijo que sí, y nos sentamos. Eran enormes aquellos árboles flotando sobre nosotros, cantando las ráfagas en la copa con un zumbido constante que a intervalos subía; y, más allá del pilón donde el hilo de la fuente saltaba, se veía a la gente cruzar, la ropa pegada al cuerpo, íntimamente unidas las parejas.\n\nEl chico volvió a quejarse.\n\n-¿Te duele ahora?\n\n-Aquí, un poco…\n\nSe llevó la mano bajo la camisa. Era la piel blanca, sin rastro de vello, cortada como las manos de los que en invierno trabajan en el agua. Otra vez tenía miedo. Yo también, pero me esforzaba en tranquilizarle.\n\n-No te apures; ya pasará como ayer.\n\n-¿Y si no pasa?\n\n-¿Te duele mucho?\n\nEl guarda nos miraba con recelo, pero no dijo nada cuando nos recostamos en el cajón de las herramientas. Freía sardinas en una sartén de juguete. A la luz anaranjada de la llama, el olor de la grasa se mezclaba al aroma de la madera que ardía.\n\n-Ese chico no está bueno…\n\n-¡Qué va! No es más que frío…\n\nEl chico no decía palabra. Miraba el fuego pesadamente, casi dormido.\n\n-No está bueno…\n\nAhora no tenía un gesto tan hosco. El chico escupió al fuego y guardó silencio.\n\n-Va a coger una pulmonía, ahí sentado.\n\nMe levanté y le cogí del brazo, medio dormido como estaba.\n\n-Vamos -dije-; vámonos.\n\nLe fui llevando, poco a poco, lejos del fuego y de la mirada del guarda.\n\nMientras andábamos, por animarle un poco, froté aquella cabeza monda y suave, con la mano, al tiempo que le decía:\n\n-¡Que no es nada, hombre!\n\nPero él no se atrevía a creerlo, y por si era poco, vino de atrás las voz del otro:\n\n-¡Le debía ver un médico!\n\n-¡Ya lo vio ayer!\n\nEsto pasó con el médico: como no conocíamos a nadie fuimos al hospital, y nos pusimos a la cola de la consulta, enana habitación alta y blanca, con un ventanillo de cristal mate en lo más alto y dos puertas en los extremos abriéndose constantemente. La gente aguardaba en bancos, a lo largo de las paredes, charlando; algunos en silencio, los ojos fijos, vagos, en la pared de enfrente. La enfermera abrió una de la puertas, diciendo: “Otro”, y el que en aquel momento salía, saludaba: “Buenos días, doctor”.\n\nUna mujer olvidó algo y entró de nuevo en la consulta. Salió aprisa, sin ver a nadie, sin saludar. Exclamaba algo que no entendimos bien. Todos miraron las baldosas, como si cada cual no pudiera soportar la mirada de los otros, y un hombre joven, de cara macilenta, maldijo muchas veces en voz baja.\n\nEl médico auscultaba al chico y, al mismo tiempo, me miraba a mí. Nos dio un papel con unas señas para que fuéramos al día siguiente.\n\n-¿Es hermano tuyo?\n\n-No.\n\nAl día siguiente no fuimos adonde el papel decía.\n\nSe inclinó un poco más. Debía sufrir mucho con aquella punzada en el costado. Sudaba por la fiebre y toda su frente brillaba, brotada de menudas gotas. Yo pensaba: “Está muy mal. No tiene dinero. No se pude poner bien porque no tiene dinero. Está del pecho. Está listo. Si pidiera a la gente que pasa no reuniría ni diez pesetas. Se tiene que morir. No conoce a nadie. Se va a morir porque de eso se muere todo el mundo. Aunque pasara el hombre más caritativo del mundo, se moriría.”\n\nReunimos tres pesetas. Decidimos tomar un café y entrar en calor.\n\n-Con el calor se te quita.\n\nEra un café vacío y mal alumbrado, con sillas en los rincones. La barra estaba al fondo, de muro a muro, cerrando una esquina, con el camarero más viejo sentado porque padecía del corazón, y solo para los buenos clientes se levantaba. Tres paisanos jugaban al dominó. Llegaban los sones de un tango entre el soplido del exprés y los golpes de fichas sobre el mármol.\n\nSolo estuvimos un momento; lo justo para tomar el café. Al salir todo continuaba igual: el viejo tras el mostrador, mirando sus pies hinchados; los otros jugando, y el que andaba en la radio con los botones en la mano. La música y la luz parecían ir a desparecer de pronto. Viéndolos por última vez, quedaban como un mal recuerdo, negro y triste.\n\nEn el paseo, bajo los árboles, de nuevo empezó a quejarse, y se quiso sentar. Pisábamos el césped a oscuras. Buscó un árbol ancho, frondoso, y apoyando en él su espalda, rompió a llorar. De nuevo acaricié la redonda cabeza, y al bajar la mano me cayó una lágrima. Lloraba sobre sus rodillas, sobre sus puños cerrados en la tierra.\n\n-No llores -le dije.\n\n-Me voy a morir.\n\n-No te vas a morir, no te mueres…\n\nFIN",
        },
      ],
    };
  }
  if (day === 23) {
    return {
      day,
      title: "Día 23",
      blocks: [
        {
          image: "dia23juego.png",
          caption: "100,000 Stars es una visualización interactiva en 3D del vecindario estelar que rodea al Sol: reúne más de 100,000 estrellas cercanas y te deja girar, hacer zoom y explorar cada rincón desde el navegador. Fue creada para Google Chrome y es gratis. 🌌✨",
          link: { url: "https://stars.chromeexperiments.com/", label: "Abrir 100,000 Stars" },
        },
      ],
    };
  }
  if (day === 24) {
    return {
      day,
      title: "Día 24",
      blocks: [
        {
          image: "dia24.jpeg",
          caption: "Feliz Navidad, Lauren 🎄✨",
        },
        {
          book: true,
          label: "Lectura: La noche de Navidad",
          text: "La noche ha cerrado del todo en las campiñas de Belén. Desechados por los hombres y viéndose sin abrigo, María y José han salido de la inhospitalaria población y se han refugiado en una gruta que se encontraba al pie de la colina.\n\nSeguía a la Reina de los ángeles el jumento que les había servido de humilde cabalgadura durante el viaje y en aquella cueva hallaron un manso buey, dejado allí probablemente por alguno de los caminantes que habían ido a buscar hospedaje en la ciudad.\n\nEl Divino Niño, desconocido por sus criaturas racionales, va a tener que acudir a las irracionales para que calienten con su tibio aliento la atmósfera helada de esa noche de invierno y le manifiesten con esto su humilde actitud, el respeto y la adoración que le había negado Belén. La rojiza linterna que José tenía en la mano iluminaba tenuemente ese pobrísimo recinto, ese pesebre lleno de paja, que es figura profética de las maravillas del altar y de la íntima y prodigiosa unión eucarística que Jesús ha de contraer con los hombres.\n\nMaría está en adoración en medio de la gruta, y así van pasando silenciosamente las horas de esa noche llena de misterio.\n\nPero ha llegado la medianoche y de repente vemos dentro de ese pesebre poco antes vacío, al Divino Niño esperado, vaticinado, deseado durante cuatro mil años con tan inefables anhelos. A sus pies se postra su Santísima Madre en los transportes de una adoración de la cual nada puede dar idea. José también se le acerca y le rinde el homenaje con que inaugura su misterioso e imponderable oficio de padre putativo del Redentor de los hombres.\n\nLa multitud de ángeles que descienden del cielo a contemplar esa maravilla sin par, deja estallar su alegría y hace vibrar en los aires las armonías de ese Gloria in excelsis, que es el eco de adoración que se produce en torno del trono del Altísimo, hecha perceptible por un instante a los oídos de la pobre tierra. Convocados por ellos, vienen en tropel los pastores de la comarca a adorar al «recién nacido» y a presentarle sus humildes ofrendas.\n\nYa brilla en Oriente la misteriosa estrella de Jacob; y ya se pone en marcha hacia Belén la caravana espléndida de los Reyes Magos, que dentro de pocos días vendrán a depositar a los pies del Divino Niño el oro, el incienso y la mirra, que son símbolos de la caridad, de la oración y de la mortificación.\n\n¡Oh, adorable Niño! Nosotros también, los que hemos hecho esta novena, para prepararnos al día de vuestra Navidad, queremos ofreceros nuestra pobre adoración; ¡no la rechacéis!, venid a nuestras almas, venid a nuestros corazones llenos de amor. Encended en ellos la devoción a vuestra santa infancia, no intermitente y sólo circunscrita al tiempo de vuestra Navidad, sino siempre y en todos los tiempos; devoción que fielmente practicada y celosamente propagada, nos conduzca a la vida eterna, librándonos del pecado y sembrando en nosotros todas las virtudes cristianas.",
        },
        {
          heart: true,
          image: "dia24final.jpeg",
          title: "💛 Gracias, Lauren",
          hint: "Toca el corazón",
          message: "¡Gracias por todo, Lauren! 💛 Gracias por acompañarme en este calendario y en la vida, por cada risa y cada momento juntos. Te quiero mucho. 🎄✨",
        },
      ],
    };
  }
  return {
    day,
    title: `Día ${day}`,
    blocks: [
      {
        image: "",
        caption: "Aquí irá algo especial para ti. Reemplaza este texto con tu mensaje, recuerdo o sorpresa. 🎁",
      },
    ],
  };
});

// Desbloqueo por fecha (diciembre). Fuera de diciembre se desbloquea todo (vista previa).
function unlockedUpTo() {
  const params = new URLSearchParams(location.search);
  if (params.get("preview") === "1") return 24;
  const now = new Date();
  if (now.getMonth() !== 11) return 24; // no es diciembre -> vista previa
  return Math.min(now.getDate(), 24);
}

function getHighlightDay() {
  if (HIGHLIGHT_DAY === "auto") {
    const now = new Date();
    if (now.getMonth() !== 11) return null; // fuera de diciembre no brilla ninguno
    return Math.min(now.getDate(), 24);
  }
  return typeof HIGHLIGHT_DAY === "number" ? HIGHLIGHT_DAY : null;
}

function isPastDay(day) {
  const now = new Date();
  if (now.getMonth() !== 11) return false; // fuera de diciembre no se marcan días pasados
  return day < now.getDate(); // el día actual todavía no lleva check
}

const storageKey = "advent-opened";
function loadOpened() {
  try { return new Set(JSON.parse(localStorage.getItem(storageKey) || "[]")); }
  catch { return new Set(); }
}
function saveOpened(set) {
  localStorage.setItem(storageKey, JSON.stringify([...set]));
}

const missionsKey = "advent-missions";
function loadMissions() {
  try { return new Set(JSON.parse(localStorage.getItem(missionsKey) || "[]")); }
  catch { return new Set(); }
}
function saveMissions(set) {
  try { localStorage.setItem(missionsKey, JSON.stringify([...set])); }
  catch { /* sin almacenamiento disponible */ }
}

const opened = loadOpened();
const limit = unlockedUpTo();
const STORY_STORE = [];

function isLocked(day) {
  return day > limit;
}

const calendar = document.getElementById("calendar");
DAYS.forEach(d => {
  const sq = document.createElement("div");
  sq.className = "square";
  sq.dataset.day = d.day;
  const locked = isLocked(d.day);
  if (locked) sq.classList.add("locked");
  if (d.day === getHighlightDay()) sq.classList.add("current");
  if (opened.has(d.day) || isPastDay(d.day)) sq.classList.add("opened");
  const badge = isPastDay(d.day) ? `<span class="opened-badge" aria-label="Ya abierto">✓</span>` : "";
  sq.innerHTML = `<span>${d.day}</span>${badge}`;
  sq.addEventListener("click", () => animateOpen(d.day, sq));
  sq.addEventListener("mouseenter", playTick);
  sq.addEventListener("touchstart", playTick, { passive: true });
  calendar.appendChild(sq);
});

// Animación al abrir un día: la caja hace un pequeño "pop" y salen destellos
function animateOpen(day, sq) {
  if (sq.classList.contains("opening")) return;
  sq.classList.add("opening");
  setTimeout(() => sq.classList.remove("opening"), 420);
  if (!sq.classList.contains("locked")) spawnSparkles(sq);
  setTimeout(() => openDay(day), 240);
}

function spawnSparkles(sq) {
  const rect = sq.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  lanzarDestellos(cx, cy, 12);
}

function lanzarDestellos(cx, cy, count) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    s.textContent = Math.random() > 0.5 ? "✦" : "♥";
    s.style.left = cx + "px";
    s.style.top = cy + "px";
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 80;
    s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    s.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    s.style.color = Math.random() > 0.5 ? "#ffd24a" : "#bea35c";
    s.style.fontSize = (0.8 + Math.random() * 0.8) + "rem";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 750);
  }
}

// Sonidito corto al pasar el mouse por un cuadrito (Web Audio, sin archivo)
let audioCtx = null;
function playTick() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, t);
    osc.frequency.exponentialRampToValueAtTime(210, t + 0.08);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  } catch (_) {}
}

function markOpened(day, save = true) {
  opened.add(day);
  if (save) saveOpened(opened);
  const sq = calendar.querySelector(`.square[data-day="${day}"]`);
  if (sq) sq.classList.add("opened");
}

const modal = document.getElementById("modal");
const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalContent = document.getElementById("modal-content");

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderBlock(b, day) {
  if (b.mission) {
    const completed = b.completed === true;
    const reward = b.reward || null;
    const rewardAttrs = reward
      ? ` data-reward-image="${escapeAttr(reward.image)}" data-reward-text="${escapeAttr(reward.text)}"`
      : "";
    const badgeText = completed ? "MISIÓN COMPLETADA" : "MISIÓN ESPECIAL";
    const buttonClass = completed
      ? (reward ? "mission-btn accepted reward-ready" : "mission-btn accepted")
      : "mission-btn";
    const buttonText = completed
      ? (reward ? "Recoger recompensa" : "¡Misión aceptada! 🎉")
      : (b.button || "Aceptar misión");
    return `<div class="modal-block">
      <div class="mission-card${completed ? " mission-complete" : ""}" data-mission data-mission-day="${day}" data-mission-completed="${completed ? "true" : "false"}"${rewardAttrs}>
        <span class="mission-badge${completed ? " completed" : ""}">${badgeText}</span>
        <div class="mission-icon">${completed ? "✅" : "🏆"}</div>
        <p class="mission-text">${b.text}</p>
        <button class="${buttonClass}" type="button">${buttonText}</button>
      </div>
    </div>`;
  }
  if (b.challenge) {
    return `<div class="modal-block">
      <button class="challenge-btn" type="button" onclick="openChallenge('${b.image}')">
        <span class="challenge-icon">🧩</span>
        <span class="challenge-label">${b.label}</span>
      </button>
    </div>`;
  }
  if (b.stamp) {
    const note = b.note ? `<span class="stamp-note">${b.note}</span>` : "";
    return `<div class="modal-block">
      <button class="stamp-btn" type="button" data-stamp-image="${escapeAttr(b.image)}" data-stamp-download="${escapeAttr(b.downloadName)}" onclick="openStamp(this)">
        <span class="stamp-icon">💌</span>
        <span class="stamp-copy">
          <span class="stamp-label">${b.label}</span>
          ${note}
        </span>
      </button>
    </div>`;
  }
  if (b.cipher) {
    return `<div class="modal-block">
      <button class="cipher-btn eye-btn" type="button" aria-label="Reto secreto">
        <span class="eye">
          <span class="eye-iris"><span class="eye-pupil"></span></span>
        </span>
      </button>
    </div>`;
  }
  if (b.riddle) {
    return `<div class="modal-block">
      <div class="riddle-block" data-riddle data-answer="${b.answer}">
        <h3 class="riddle-title">🧩 ${b.title}</h3>
        <p class="riddle-question">${b.question}</p>
        <div class="riddle-form">
          <input type="text" class="riddle-input" placeholder="${b.placeholder}" autocomplete="off" />
          <button type="button" class="riddle-btn">Comprobar</button>
        </div>
        <p class="riddle-feedback" hidden></p>
        <div class="riddle-prize" hidden>
          <div class="riddle-prize-card">
            <div class="riddle-prize-icon">💄</div>
            <div class="riddle-prize-title">${b.prizeTitle}</div>
            <div class="riddle-prize-text">${b.prizeText}</div>
          </div>
        </div>
      </div>
    </div>`;
  }
  if (b.collectible) {
    return `<div class="modal-block">
      <div class="collectible" data-collectible role="button" tabindex="0" aria-label="${b.label}">
        <div class="collectible-tilt">
          <div class="collectible-inner">
            <div class="collectible-face collectible-front">
              <div class="collectible-icon">🐄</div>
              <p class="collectible-label">${b.label}</p>
              <span class="collectible-hint">Toca para abrir ✨</span>
            </div>
            <div class="collectible-face collectible-back">
              <img src="${b.image}" alt="Vaquita" />
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }
  if (b.poem) {
    const idx = STORY_STORE.push(b.text) - 1;
    return `<div class="modal-block poem-block">
      <img src="${b.image}" alt="${b.title}" onerror="this.style.display='none'" />
      <h3 class="poem-title">${b.title}</h3>
      <button class="book-btn" type="button" data-story-title="${b.title}" onclick="openStory(${idx}, this.dataset.storyTitle)">
        <span class="book-icon">📖</span><span class="book-label">${b.label}</span>
      </button>
    </div>`;
  }
  if (b.question) {
    const reveals = Array.isArray(b.reveal) ? b.reveal : (b.reveal ? [b.reveal] : []);
    const revealHtml = reveals.length
      ? `<div class="question-reveal" hidden>${reveals.map(r => renderBlock(r, day)).join("")}</div>`
      : "";
    return `<div class="modal-block"><div class="question-block" data-question>
      <p class="question-text">${b.text}</p>
      <div class="question-buttons">
        <button type="button" class="btn-yes">${b.yes}</button>
        <button type="button" class="btn-no">${b.no}</button>
      </div>
      <p class="question-answer" hidden></p>
      ${revealHtml}
    </div></div>`;
  }
  if (b.heart) {
    const img = escapeAttr(b.image || "");
    const msg = escapeAttr(b.message || "");
    const title = escapeAttr(b.title || "💛 Gracias");
    return `<div class="modal-block heart-block">
      <button class="heart-final-btn" type="button" aria-label="${escapeAttr(b.hint || "Abrir sorpresa final")}" data-heart-image="${img}" data-heart-message="${msg}" data-heart-title="${title}" onclick="openHeartGift(this)">
        <span class="heart-final-shine">✨</span>
      </button>
      ${b.hint ? `<span class="heart-final-hint">${b.hint}</span>` : ""}
    </div>`;
  }
  if (b.certificate) {
    return `<div class="modal-block">
      <button class="certificate-badge" type="button" aria-label="Ver certificado de Lau por ser la más cute" onclick="openCertificate(this)">
        <span class="certificate-badge-seal" aria-hidden="true">★</span>
        <span class="certificate-badge-copy">
          <span class="certificate-badge-kicker">Certificado oficial · Wabi</span>
          <span class="certificate-badge-title">Lau es la Más Cute</span>
          <span class="certificate-badge-hint">Toca para ver el diploma ★</span>
        </span>
      </button>
    </div>`;
  }
  if (b.art) {
    const title = escapeAttr(b.title || "Para Lau by Wabi");
    const price = escapeAttr(b.price || "1 millón de dólares");
    const img = escapeAttr(b.image || "");
    return `<div class="modal-block">
      <div class="art-piece" data-art role="button" tabindex="0" aria-expanded="false" aria-label="Obra de arte: ${title}. Activa para ver el precio.">
        <figure class="art-frame">
          <div class="art-image-wrap">
            <img src="${img}" alt="${title}" onerror="this.style.display='none'" />
            <div class="art-price">
              <span class="art-price-label">Precio</span>
              <span class="art-price-value">${price}</span>
            </div>
          </div>
        </figure>
        <div class="art-plaque">
          <span class="art-plaque-title">${title}</span>
        </div>
      </div>
    </div>`;
  }
  if (b.bookLink) {
    return `<div class="modal-block"><a class="book-btn book-link" href="${b.url}" target="_blank" rel="noopener" aria-label="${b.label}" title="${b.label}"><span class="book-icon">📖</span></a></div>`;
  }
  if (b.book) {
    const idx = STORY_STORE.push(b.text) - 1;
    return `<div class="modal-block"><button class="book-btn" type="button" data-story-title="${b.label}" onclick="openStory(${idx}, this.dataset.storyTitle)"><span class="book-icon">📖</span><span class="book-label">${b.label}</span></button></div>`;
  }
  if (b.roblox) {
    return `<div class="modal-block"><div class="roblox-card">
      <div class="roblox-gift">🎁 TARJETA DE REGALO</div>
      <div class="roblox-logo"><span class="roblox-mark">R</span></div>
      <div class="roblox-brand">ROBLOX</div>
      <div class="roblox-title">${b.title}</div>
      <div class="roblox-amount">${b.amount}</div>
      <div class="roblox-note">${b.note}</div>
      ${b.redeemUrl ? `<a class="roblox-redeem" href="${b.redeemUrl}" target="_blank" rel="noopener">Canjear</a>` : ""}
    </div></div>`;
  }
  if (b.card) {
    const note = b.note || "Vale por un pedido a Wabi 💛";
    return `<div class="modal-block"><div class="gift-card"><div class="gift-emoji">${b.emoji}</div><div class="gift-title">${b.title}</div><div class="gift-brand">${b.brand}</div><div class="gift-note">${note}</div></div></div>`;
  }
  const imgHtml = b.image
    ? (b.glow
        ? `<div class="glow-frame"><div class="glow-img"><img src="${b.image}" alt="Día ${day}" onerror="this.style.display='none'" /></div><span class="sparkle sparkle-a">✨</span><span class="sparkle sparkle-b">✨</span><span class="sparkle sparkle-c">✨</span></div>`
        : `<img src="${b.image}" alt="Día ${day}" onerror="this.style.display='none'" />`)
    : `<div style="aspect-ratio:4/3;background:#ddd;border:2px dashed var(--gold,#bea35c);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#666;margin-bottom:.6rem;">🖼️ (placeholder de imagen)</div>`;
  const linkHtml = b.link
    ? (b.link.download
        ? `<a class="link" href="${b.link.url}" download>${b.link.label}</a>`
        : `<a class="link" href="${b.link.url}" target="_blank" rel="noopener">${b.link.label}</a>`)
    : "";
  const captionHtml = b.caption ? `<p class="caption">${b.caption}</p>` : "";
  return `<div class="modal-block">${imgHtml}${captionHtml}${linkHtml}</div>`;
}

function openDay(day) {
  STORY_STORE.length = 0;
  const data = DAYS[day - 1];
  const locked = isLocked(day);
  modalDay.textContent = day;
  modalTitle.textContent = data.title;

  if (locked) {
    modalContent.innerHTML = `<p class="modal-locked">🔒 Aún no es el día ${day}. Vuelve el ${day} de diciembre. ✨</p>`;
  } else {
    modalContent.innerHTML = data.blocks.map(b => renderBlock(b, day)).join("");
    initQuestionBlocks();
    initCollectibles();
    initRiddles();
    initCiphers();
    initMissions();
    initArtPieces();
    markOpened(day);
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initCollectibles() {
  document.querySelectorAll("[data-collectible]").forEach(card => {
    const flip = () => {
      if (card.classList.contains("flipped")) return;
      card.classList.add("flipped");
      const r = card.getBoundingClientRect();
      lanzarCorazones(r.left + r.width / 2, r.top + r.height / 2, 8);
    };

    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ry", (px * 22) + "deg");
      card.style.setProperty("--rx", (-py * 22) + "deg");
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });

    card.addEventListener("click", flip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flip();
      }
    });
  });
}

function lanzarCorazones(cx, cy, count) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "spark heart-spark";
    s.textContent = Math.random() > 0.5 ? "♥" : "♡";
    s.style.left = cx + "px";
    s.style.top = cy + "px";
    const angle = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 70;
    s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    s.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    s.style.color = Math.random() > 0.5 ? "#c94f4f" : "#bea35c";
    s.style.fontSize = (0.9 + Math.random() * 0.7) + "rem";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 950);
  }
}

function initCiphers() {
  document.querySelectorAll(".cipher-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      openCipher();
      const r = btn.getBoundingClientRect();
      lanzarDestellos(r.left + r.width / 2, r.top + r.height / 2, 14);
    });
  });
}

function initArtPieces() {
  document.querySelectorAll("[data-art]").forEach(piece => {
    const togglePrice = () => {
      const open = piece.classList.toggle("show-price");
      piece.setAttribute("aria-expanded", open ? "true" : "false");
    };
    piece.addEventListener("click", togglePrice);
    piece.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePrice();
      }
    });
  });
}

function initMissions() {
  const acceptedMissions = loadMissions();
  document.querySelectorAll("[data-mission]").forEach(card => {
    const day = Number(card.dataset.missionDay);
    const btn = card.querySelector(".mission-btn");
    const badge = card.querySelector(".mission-badge");
    if (!btn) return;

    const rewardImage = card.dataset.rewardImage || "";
    const rewardText = card.dataset.rewardText || "";
    const hasReward = Boolean(rewardImage);
    const completedByData = card.dataset.missionCompleted === "true";

    const markCompleted = (celebrate) => {
      btn.classList.add("accepted");
      card.classList.add("mission-complete");
      if (badge) {
        badge.textContent = "MISIÓN COMPLETADA";
        badge.classList.add("completed");
      }
      if (hasReward) {
        btn.classList.add("reward-ready");
        btn.textContent = "Recoger recompensa";
      } else {
        btn.textContent = "¡Misión aceptada! 🎉";
      }
      if (!celebrate) return;
      const r = btn.getBoundingClientRect();
      lanzarDestellos(r.left + r.width / 2, r.top + r.height / 2, 22);
      lanzarCorazones(r.left + r.width / 2, r.top + r.height / 2, 10);
    };

    const openReward = () => {
      openRewardModal(rewardImage, rewardText);
      const r = btn.getBoundingClientRect();
      lanzarDestellos(r.left + r.width / 2, r.top + r.height / 2, 18);
    };

    if (completedByData || acceptedMissions.has(day)) {
      markCompleted(false);
    }

    btn.addEventListener("click", () => {
      if (btn.classList.contains("accepted")) {
        if (hasReward) openReward();
        return;
      }
      acceptedMissions.add(day);
      saveMissions(acceptedMissions);
      markCompleted(true);
    });
  });
}

// El ojo sigue al cursor
document.addEventListener("mousemove", (e) => {
  document.querySelectorAll(".eye-btn").forEach(btn => {
    const eye = btn.querySelector(".eye");
    const iris = btn.querySelector(".eye-iris");
    if (!eye || !iris) return;
    const r = eye.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const maxX = Math.max(0, (eye.clientWidth - iris.offsetWidth) / 2 - 3);
    const maxY = Math.max(0, (eye.clientHeight - iris.offsetHeight) / 2 - 3);
    const ratio = Math.min(maxX / Math.abs(dx || 1), maxY / Math.abs(dy || 1), 1);
    iris.style.transform = `translate(${dx * ratio}px, ${dy * ratio}px)`;
  });
});

function initRiddles() {
  document.querySelectorAll("[data-riddle]").forEach(block => {
    const input = block.querySelector(".riddle-input");
    const btn = block.querySelector(".riddle-btn");
    const feedback = block.querySelector(".riddle-feedback");
    const prize = block.querySelector(".riddle-prize");
    const form = block.querySelector(".riddle-form");
    const answer = block.dataset.answer || "";
    if (!input || !btn || !feedback || !prize) return;

    const normalize = s => s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "")
      .trim();

    function check() {
      if (normalize(input.value) === normalize(answer)) {
        feedback.hidden = true;
        if (form) form.style.display = "none";
        prize.hidden = false;
        const r = prize.getBoundingClientRect();
        lanzarDestellos(r.left + r.width / 2, r.top + 40, 18);
      } else {
        feedback.hidden = false;
        feedback.textContent = "Mmm, no es esa. ¡Inténtalo otra vez!";
        input.focus();
      }
    }

    btn.addEventListener("click", check);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") check();
    });
  });
}

function initQuestionBlocks() {
  document.querySelectorAll("[data-question]").forEach(block => {
    const noBtn = block.querySelector(".btn-no");
    const yesBtn = block.querySelector(".btn-yes");
    const answer = block.querySelector(".question-answer");
    if (!noBtn || !yesBtn) return;

    let moved = false;
    let lastMove = 0;

    function evade(e) {
      const now = Date.now();
      if (now - lastMove < 100) return;
      lastMove = now;

      const box = block.getBoundingClientRect();
      const bw = noBtn.offsetWidth || 70;
      const bh = noBtn.offsetHeight || 40;

      if (!moved) {
        noBtn.style.position = "absolute";
        noBtn.style.width = bw + "px";
        noBtn.style.height = bh + "px";
        moved = true;
      }

      const px = e && e.clientX ? e.clientX : box.left + box.width / 2;
      const py = e && e.clientY ? e.clientY : box.top + box.height / 2;
      const maxX = Math.max(0, box.width - bw);
      const maxY = Math.max(0, box.height - bh);

      let best = { x: 0, y: 0 };
      let bestDist = -1;
      for (let i = 0; i < 18; i++) {
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;
        const cx = box.left + x + bw / 2;
        const cy = box.top + y + bh / 2;
        const dist = Math.hypot(px - cx, py - cy);
        if (dist > bestDist) { bestDist = dist; best = { x, y }; }
      }
      noBtn.style.left = best.x + "px";
      noBtn.style.top = best.y + "px";
    }

    noBtn.addEventListener("mouseenter", evade);
    noBtn.addEventListener("click", (e) => { e.preventDefault(); evade(e); });
    noBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); evade(e); });
    noBtn.addEventListener("touchstart", (e) => { e.preventDefault(); evade(e); }, { passive: false });
    noBtn.addEventListener("focus", evade);

    block.addEventListener("mousemove", (e) => {
      const r = noBtn.getBoundingClientRect();
      const dist = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      if (dist < 85) evade(e);
    });

    yesBtn.addEventListener("click", () => {
      answer.hidden = false;
      answer.textContent = ":3";
      yesBtn.disabled = true;
      noBtn.disabled = true;
      const rect = yesBtn.getBoundingClientRect();
      lanzarDestellos(rect.left + rect.width / 2, rect.top, 18);
      setTimeout(() => {
        const qText = block.querySelector(".question-text");
        const qButtons = block.querySelector(".question-buttons");
        const reveal = block.querySelector(".question-reveal");
        if (qText) qText.style.display = "none";
        if (qButtons) qButtons.style.display = "none";
        if (reveal) reveal.hidden = false;
      }, 800);
    });
  });
}

const storyModal = document.getElementById("storyModal");
const storyText = document.getElementById("story-text");
const storyTitle = document.getElementById("story-title");

function openStory(idx, title) {
  const text = STORY_STORE[idx] || "";
  storyTitle.textContent = "📖 " + (title || "Relato corto de Hans Christian Andersen");
  storyText.innerHTML = text.split("\n\n").map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  storyModal.classList.add("open");
  storyModal.setAttribute("aria-hidden", "false");
}

function closeStory() {
  storyModal.classList.remove("open");
  storyModal.setAttribute("aria-hidden", "true");
}

storyModal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close-story]") || e.target.classList.contains("modal-backdrop")) {
    closeStory();
  }
});

// Reto de cifrado
const cipherModal = document.getElementById("cipherModal");
const cipherForm = document.getElementById("cipherForm");
const cipherInput = document.getElementById("cipherInput");
const cipherFeedback = document.getElementById("cipherFeedback");
const cipherSuccess = document.getElementById("cipherSuccess");
const cipherCheck = document.getElementById("cipherCheck");

function openCipher() {
  cipherInput.value = "";
  cipherFeedback.hidden = true;
  cipherFeedback.textContent = "";
  cipherSuccess.hidden = true;
  cipherForm.style.display = "flex";
  cipherModal.classList.add("open");
  cipherModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => cipherInput.focus(), 120);
}

function closeCipher() {
  cipherModal.classList.remove("open");
  cipherModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = modal.classList.contains("open") ? "hidden" : "";
}

function normalizeCipher(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function checkCipher() {
  const value = normalizeCipher(cipherInput.value);
  const correct = value === "iloveyoulau";
  if (correct) {
    cipherForm.style.display = "none";
    cipherFeedback.hidden = true;
    cipherSuccess.hidden = false;
    const r = cipherSuccess.getBoundingClientRect();
    lanzarDestellos(r.left + r.width / 2, r.top + 30, 20);
  } else {
    cipherFeedback.hidden = false;
    cipherFeedback.textContent = "Mmm, no es correcto. ¡Inténtalo otra vez!";
    cipherInput.focus();
  }
}

cipherCheck.addEventListener("click", checkCipher);
cipherInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkCipher();
});
cipherModal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close-cipher]") || e.target.classList.contains("modal-backdrop")) {
    closeCipher();
  }
});

// Reto con imagen descargable
const challengeModal = document.getElementById("challengeModal");
const challengeImage = document.getElementById("challengeImage");
const challengeDownload = document.getElementById("challengeDownload");

function openChallenge(src) {
  challengeImage.src = src;
  challengeDownload.href = src;
  challengeModal.classList.add("open");
  challengeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeChallenge() {
  challengeModal.classList.remove("open");
  challengeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = modal.classList.contains("open") ? "hidden" : "";
}

challengeModal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close-challenge]") || e.target.classList.contains("modal-backdrop")) {
    closeChallenge();
  }
});

// Recompensa de misión
const rewardModal = document.getElementById("rewardModal");
const rewardTitle = document.getElementById("reward-title");
const rewardImage = document.getElementById("rewardImage");
const rewardText = document.getElementById("rewardText");

function openRewardModal(src, text, title) {
  rewardImage.src = src;
  rewardText.textContent = text;
  rewardTitle.textContent = title || "🎁 Recompensa desbloqueada";
  rewardModal.classList.add("open");
  rewardModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openHeartGift(btn) {
  const r = btn.getBoundingClientRect();
  lanzarCorazones(r.left + r.width / 2, r.top + r.height / 2, 12);
  openRewardModal(btn.dataset.heartImage, btn.dataset.heartMessage, btn.dataset.heartTitle);
}

function closeReward() {
  rewardModal.classList.remove("open");
  rewardModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = modal.classList.contains("open") ? "hidden" : "";
}

rewardModal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close-reward]") || e.target.classList.contains("modal-backdrop")) {
    closeReward();
  }
});

// Certificado de la Más Cute (Día 19)
const certificateModal = document.getElementById("certificateModal");
const certificateSeal = certificateModal.querySelector(".certificate-seal");

function openCertificate(btn) {
  if (btn) {
    const r = btn.getBoundingClientRect();
    lanzarCorazones(r.left + r.width / 2, r.top + r.height / 2, 12);
  }
  certificateModal.classList.add("open");
  certificateModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const sr = certificateSeal.getBoundingClientRect();
  lanzarDestellos(sr.left + sr.width / 2, sr.top + sr.height / 2, 16);
}

function closeCertificate() {
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = modal.classList.contains("open") ? "hidden" : "";
}

certificateModal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close-certificate]") || e.target.classList.contains("modal-backdrop")) {
    closeCertificate();
  }
});

// Estampilla descargable
const stampModal = document.getElementById("stampModal");
const stampImage = document.getElementById("stampImage");
const stampDownload = document.getElementById("stampDownload");

function openStamp(btn) {
  const src = (btn && btn.dataset.stampImage) || stampImage.getAttribute("src");
  const name = (btn && btn.dataset.stampDownload) || stampDownload.getAttribute("download");
  stampImage.src = src;
  stampDownload.href = src;
  stampDownload.setAttribute("download", name);
  stampModal.classList.add("open");
  stampModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeStamp() {
  stampModal.classList.remove("open");
  stampModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = modal.classList.contains("open") ? "hidden" : "";
}

stampModal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close-stamp]") || e.target.classList.contains("modal-backdrop")) {
    closeStamp();
  }
});

modal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close]") || e.target.classList.contains("modal-backdrop")) {
    closeModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (certificateModal.classList.contains("open")) closeCertificate();
    else if (rewardModal.classList.contains("open")) closeReward();
    else if (stampModal.classList.contains("open")) closeStamp();
    else if (challengeModal.classList.contains("open")) closeChallenge();
    else if (cipherModal.classList.contains("open")) closeCipher();
    else if (storyModal.classList.contains("open")) closeStory();
    else closeModal();
  }
});

// Fallback de extensión para la foto de la esquina
(function () {
  const img = document.querySelector(".corner-photo");
  if (!img) return;
  const exts = ["jpg", "jpeg", "png", "webp"];
  let i = 0;
  function tryNext() {
    if (i >= exts.length) return;
    const base = "foto";
    img.src = `${base}.${exts[i++]}`;
  }
  img.addEventListener("error", tryNext);
  // start with first already set; if fails, tryNext fires
})();

// Corazones al clickear la foto circular
(function () {
  const photo = document.querySelector(".corner-photo");
  if (!photo) return;
  photo.addEventListener("click", () => {
    const rect = photo.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 14; i++) {
      const h = document.createElement("span");
      h.className = "heart";
      h.textContent = Math.random() > 0.5 ? "♥" : "❤";
      h.style.left = (cx + (Math.random() * 80 - 40)) + "px";
      h.style.top = (cy + (Math.random() * 40 - 20)) + "px";
      h.style.color = Math.random() > 0.5 ? "#b41d1d" : "#bea35c";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1700);
    }
  });
})();

// Música de fondo
(function () {
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");
  if (!audio || !btn) return;
  let playing = false;

  function update() {
    btn.textContent = playing ? "🎵" : "🔇";
    btn.classList.toggle("playing", playing);
  }

  // Intento de autoplay (navegadores suelen bloquearlo sin interacción)
  audio.volume = 0.45;
  audio.play().then(() => { playing = true; update(); }).catch(() => { playing = false; update(); });

  btn.addEventListener("click", () => {
    if (playing) {
      audio.pause();
      playing = false;
    } else {
      audio.play().then(() => { playing = true; }).catch((e) => { console.warn("No se pudo reproducir", e); playing = false; });
    }
    update();
  });

  audio.addEventListener("play", () => { playing = true; update(); });
  audio.addEventListener("pause", () => { playing = false; update(); });
  audio.addEventListener("error", (e) => { console.warn("Error de audio", e); });
})();

// Emojis flotantes de fondo (navidad + corazones)
(function () {
  const emojis = ["🎄", "❄️", "⭐", "♥", "❤️", "🎁", "✨", "🎅"];
  const count = window.innerWidth < 600 ? 12 : 22;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "float-emoji";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = Math.random() * 100 + "vw";
    const dur = 8 + Math.random() * 10;
    el.style.animationDuration = dur + "s";
    el.style.animationDelay = -Math.random() * dur + "s";
    el.style.fontSize = (1 + Math.random() * 1.6) + "rem";
    document.body.appendChild(el);
  }
})();