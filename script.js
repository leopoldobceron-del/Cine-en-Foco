const movies = [
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    year: 2023,
    era: "moderno",
    genre: "Drama histórico",
    director: "Christopher Nolan",
    duration: "3 h 00 min",
    rating: "9.2 / 10",
    boxOffice: "Aprox. 976 millones USD",
    image: "https://img.youtube.com/vi/uYPbbksJxIg/maxresdefault.jpg",
    trailer: "uYPbbksJxIg",
    summary: "Un retrato intenso del físico J. Robert Oppenheimer y de las decisiones científicas, políticas y personales que rodearon la creación de la bomba atómica.",
    review: "La película transforma una biografía compleja en un drama de tensión constante. Su montaje fragmentado, el diseño sonoro y las actuaciones convierten los debates científicos y políticos en un auténtico enfrentamiento cinematográfico.",
    highlights: "Destacan la actuación principal, el uso de formatos de gran escala y la forma en que la película presenta el poder, la responsabilidad y las consecuencias de una decisión histórica."
  },
  {
    id: "dune2",
    title: "Duna: Parte Dos",
    year: 2024,
    era: "moderno",
    genre: "Ciencia ficción",
    director: "Denis Villeneuve",
    duration: "2 h 46 min",
    rating: "9.0 / 10",
    boxOffice: "Aprox. 715 millones USD",
    image: "https://img.youtube.com/vi/Way9Dexny3w/maxresdefault.jpg",
    trailer: "Way9Dexny3w",
    summary: "Paul Atreides se une a los Fremen mientras enfrenta el destino político y religioso que otras personas han construido alrededor de él.",
    review: "Es una superproducción que equilibra espectáculo, construcción de mundo y tragedia política. La escala visual es enorme, pero la historia no pierde de vista el peligro del fanatismo y del poder convertido en mito.",
    highlights: "Fotografía monumental, música envolvente, diseño de producción detallado y secuencias de acción que hacen avanzar los conflictos de los personajes."
  },
  {
    id: "godfather",
    title: "El padrino",
    year: 1972,
    era: "clasico",
    genre: "Drama criminal",
    director: "Francis Ford Coppola",
    duration: "2 h 55 min",
    rating: "9.7 / 10",
    boxOffice: "Aprox. 250 millones USD",
    image: "https://img.youtube.com/vi/UaVTIH8mujA/maxresdefault.jpg",
    trailer: "UaVTIH8mujA",
    summary: "La historia de la familia Corleone y la transformación de Michael, quien pasa de mantenerse alejado del negocio familiar a ocupar el centro de su poder.",
    review: "Un ejemplo casi perfecto de narración, atmósfera y desarrollo de personajes. No presenta el poder como algo glamuroso, sino como una estructura que va aislando y transformando a quien lo posee.",
    highlights: "Dirección precisa, diálogos memorables, iluminación de claroscuros y una de las evoluciones de personaje más influyentes del cine."
  },
  {
    id: "backfuture",
    title: "Volver al futuro",
    year: 1985,
    era: "retro",
    genre: "Aventura y ciencia ficción",
    director: "Robert Zemeckis",
    duration: "1 h 56 min",
    rating: "9.1 / 10",
    boxOffice: "Aprox. 389 millones USD",
    image: "https://img.youtube.com/vi/qvsgGtivCgs/maxresdefault.jpg",
    trailer: "qvsgGtivCgs",
    summary: "Marty McFly viaja accidentalmente a 1955 y debe lograr que sus padres se enamoren para proteger su propia existencia.",
    review: "Su guion conecta cada detalle con una consecuencia posterior. Combina comedia, aventura y ciencia ficción con una claridad que permite seguir una historia compleja sin perder el ritmo.",
    highlights: "Guion muy bien construido, química entre personajes, música reconocible y una visión divertida de dos generaciones distintas."
  },
  {
    id: "alien",
    title: "Alien: El octavo pasajero",
    year: 1979,
    era: "clasico",
    genre: "Terror y ciencia ficción",
    director: "Ridley Scott",
    duration: "1 h 57 min",
    rating: "9.3 / 10",
    boxOffice: "Aprox. 184 millones USD",
    image: "https://img.youtube.com/vi/bPw4CEiCPGg/maxresdefault.jpg",
    trailer: "jQ5lPt9edzQ",
    summary: "La tripulación de la nave Nostromo responde a una señal desconocida y queda atrapada con una criatura que convierte la nave en un espacio de supervivencia.",
    review: "La película une la ciencia ficción industrial con el terror de espacios cerrados. Gran parte de su fuerza nace de lo que no muestra y de la sensación de que cualquier rincón puede ocultar una amenaza.",
    highlights: "Diseño de producción, criatura icónica, tensión gradual y una protagonista que rompió con muchos modelos tradicionales del género."
  },
  {
    id: "matrix",
    title: "Matrix",
    year: 1999,
    era: "retro",
    genre: "Acción y ciencia ficción",
    director: "Lana y Lilly Wachowski",
    duration: "2 h 16 min",
    rating: "9.4 / 10",
    boxOffice: "Aprox. 467 millones USD",
    image: "https://img.youtube.com/vi/VVXV9SSDXKk/maxresdefault.jpg",
    trailer: "vKQi3bBA1y8",
    summary: "Neo descubre que la realidad que conoce es una simulación y debe decidir si acepta una verdad capaz de cambiar por completo su identidad.",
    review: "Combina filosofía, cultura digital, artes marciales y efectos visuales revolucionarios. Su propuesta sigue siendo relevante porque pregunta cuánto de la realidad aceptamos sin cuestionarla.",
    highlights: "Efecto bullet time, estética ciberpunk, coreografías, ideas filosóficas y una enorme influencia en el cine de acción posterior."
  },
 {
    id: "terminator",
    title: "The Terminator",
    year: 1984,
    era: "retro",
    genre: "Ciencia ficción y acción",
    director: "James Cameron",
    duration: "1 h 47 min",

    rating: "9.1 / 10",
    boxOffice: "Aprox. 78 millones USD",

    image: "https://img.youtube.com/vi/nGrW-OR2uDk/maxresdefault.jpg",

    trailer: "k64P4l2Wmeg",

    summary: "En un futuro dominado por las máquinas, un cyborg asesino conocido como Terminator es enviado al pasado para eliminar a Sarah Connor antes de que pueda dar a luz al líder de la resistencia humana. Un soldado llamado Kyle Reese viaja también al pasado con la misión de protegerla.",

    review: "La primera entrega de Terminator revolucionó el cine de ciencia ficción con una historia intensa, un ritmo constante y efectos especiales muy adelantados para su época. James Cameron creó una de las franquicias más influyentes del género, mientras que Arnold Schwarzenegger convirtió al Terminator en uno de los personajes más icónicos del cine.",

    highlights: "Arnold Schwarzenegger, viajes en el tiempo, Skynet, efectos especiales innovadores y una de las mejores películas de ciencia ficción de los años 80."
},
{
    id: "jurassic-park",
    title: "Jurassic Park",
    year: 1993,
    era: "retro",
    genre: "Ciencia ficción y aventura",
    director: "Steven Spielberg",
    duration: "2 h 7 min",

    rating: "9.2 / 10",
    boxOffice: "Más de 1,000 millones USD",

    image: "https://img.youtube.com/vi/_jKEqDKpJLw/maxresdefault.jpg",

    trailer: "_jKEqDKpJLw",

    summary: "Un grupo de especialistas visita un parque temático habitado por dinosaurios creados mediante ingeniería genética. Cuando los sistemas de seguridad fallan, deberán encontrar una forma de sobrevivir y escapar de la isla.",

    review: "Jurassic Park revolucionó el cine con una combinación de efectos visuales, animatrónicos y una dirección magistral de Steven Spielberg. Sigue siendo una de las mejores películas de aventuras jamás realizadas.",

    highlights: "Animatrónicos, dinosaurios realistas, música de John Williams y efectos especiales revolucionarios."
},
{
    id: "minions-monsters",
    title: "Minions & Monsters",
    year: 2026,
    era: "moderno",
    genre: "Animación, comedia y aventura",
    director: "Pierre Coffin",
    duration: "1 h 30 min",

    rating: "6.5 / 10",
    boxOffice: "En cartelera",

    image: "https://img.youtube.com/vi/V-O-uBaHk3c/maxresdefault.jpg",

    trailer: "V-O-uBaHk3c",

    summary: "Ambientada en el Hollywood de los años veinte, la película sigue a James y Henry, dos nuevos Minions que sueñan con hacer una película de monstruos. Todo cambia cuando liberan criaturas reales y deben detener el caos que provocaron.",

    review: "Minions & Monsters apuesta por una historia diferente dentro de la franquicia. Su homenaje al cine clásico, el humor característico de los Minions y una ambientación inspirada en los inicios de Hollywood la convierten en una propuesta fresca y entretenida para toda la familia.",

    highlights: "Hollywood de los años 20, homenaje al cine clásico, nuevos personajes, monstruos y mucho humor."
},
];

const upcoming = [
  {
    id: "spiderman-brand-new-day",
    title: "Spider-Man: Brand New Day",
    date: "29 jul 2026",
    era: "moderno",
    genre: "Acción, aventura y superhéroes",
    director: "Destin Daniel Cretton",
    duration: "Próximamente",

    rating: "Aún sin calificación",
    boxOffice: "Pendiente de estreno",

    image: "https://img.youtube.com/vi/8TZMtslA3UY/maxresdefault.jpg",

    trailer: "8TZMtslA3UY",

    summary: "Peter Parker inicia una nueva etapa completamente solo después de los acontecimientos de No Way Home. Mientras intenta equilibrar su vida universitaria y su responsabilidad como Spider-Man, una nueva amenaza pondrá a prueba todo lo que ha aprendido.",

    review: "La cuarta película de Tom Holland promete regresar a una historia más personal y callejera, dejando atrás los eventos multiversales para centrarse nuevamente en Peter Parker y su crecimiento como héroe.",

    highlights: "Nueva etapa de Spider-Man, Tom Holland, MCU, acción, villanos inéditos y un enfoque más urbano."
},
{
    id: "shrek-5",
    title: "Shrek 5",
    date: "2027",
    era: "moderno",
    genre: "Animación, comedia y aventura",
    director: "Walt Dohrn y Conrad Vernon",
    duration: "Próximamente",

    rating: "Pendiente",
    boxOffice: "Pendiente de estreno",

    image: "https://img.youtube.com/vi/I9-wXs4KtrU/maxresdefault.jpg",

    trailer: "Swiz1XyfhcI",

    summary: "Shrek, Fiona y Burro regresan en una nueva aventura ambientada varios años después de la última película. Ahora sus hijos ya son adolescentes y una nueva misión los llevará nuevamente por Muy Muy Lejano.",

    review: "La quinta entrega marca el regreso de la franquicia después de muchos años. El primer adelanto muestra un estilo de animación renovado y mantiene el humor característico que hizo famosa a la saga.",

    highlights: "Regreso de Mike Myers, Cameron Diaz y Eddie Murphy; nuevos personajes; animación renovada y el regreso al universo de Muy Muy Lejano."
},
{
    id: "avengers-doomsday",
    title: "Avengers: Doomsday",
    date: " 17 DIC 2026",
    era: "moderno",
    genre: "Acción, ciencia ficción y superhéroes",
    director: "Anthony y Joe Russo",
    duration: "Próximamente",

    rating: "Pendiente",
    boxOffice: "Pendiente de estreno",

    image: "https://img.youtube.com/vi/NLWIn5lfXCE/maxresdefault.jpg",


    trailer: "NLWIn5lfXCE",

    summary: "Los héroes más poderosos de la Tierra deberán unirse para enfrentarse al Doctor Doom, una amenaza capaz de poner en riesgo el destino del multiverso.",

    review: "Marvel Studios reúne nuevamente a los hermanos Russo para dirigir uno de los proyectos más ambiciosos del Universo Cinematográfico de Marvel, con el regreso de numerosos personajes y la introducción del Doctor Doom.",

    highlights: "Doctor Doom, regreso de los hermanos Russo, Robert Downey Jr., los Vengadores, los Cuatro Fantásticos y los X-Men."
},
  {
    id: "angry-birds-3",
    title: "The Angry Birds Movie 3",
    date: "23 DIC 2026",
    genre: "Animación y comedia",
    image: "https://img.youtube.com/vi/yWNjAt_AnuU/maxresdefault.jpg",
    trailer: "yWNjAt_AnuU"
  },
{  
    id: "cat-in-the-hat",
    title: "The Cat in the Hat",
    date: "8 NOV 2026",
    era: "moderno",
    genre: "Animación, comedia y aventura",
    director: "Alessandro Carloni y Erica Rivinoja",
    duration: "Próximamente",

    rating: "Pendiente",
    boxOffice: "Pendiente de estreno",

    image: "https://img.youtube.com/vi/jz8pLlPhSeY/maxresdefault.jpg",

    trailer: "nBcrx0gmxcY",

    summary: "El extravagante Gato con Sombrero recibe la misión de alegrar a dos hermanos que tienen dificultades para adaptarse a una nueva ciudad. Sin embargo, su imaginación y sus travesuras convertirán la aventura en un caos inolvidable.",

    review: "La nueva adaptación animada de Warner Bros. reinventa al clásico personaje del Dr. Seuss con una animación moderna, mucho humor y una historia completamente nueva.",

    highlights: "Bill Hader como la voz del Gato, animación renovada, humor familiar y una nueva aventura basada en la obra de Dr. Seuss."
},
{
    id: "hasta-el-fin-del-mundo",
    title: "Hasta el fin del mundo",
    date: "23 JUL 2026",
    era: "moderno",
    genre: "Drama romántico",
    director: "Emiliano Castro Vizcarra",
    duration: "Próximamente",

    rating: "Pendiente",
    boxOffice: "Pendiente de estreno",

    image: "https://img.youtube.com/vi/k3Es1S8HSx8/maxresdefault.jpg",

    trailer: "jP2g8G16mJA",

    summary: "Quince años después de separarse, Manuel recibe una llamada inesperada de Esmeralda, el gran amor de su vida. Ambos descubrirán que algunos sentimientos permanecen intactos a pesar del paso del tiempo.",

    review: "Un drama romántico mexicano que reúne nuevamente a Aislinn Derbez y Mauricio Ochmann en una historia sobre el amor, las segundas oportunidades y las decisiones que cambian la vida.",

    highlights: "Aislinn Derbez, Mauricio Ochmann, romance, segundas oportunidades y escenarios de México."
},
];
function activarTrailersEnTarjetas() {
  function restaurarPoster(tarjeta) {
  const contenedorMedia = tarjeta.querySelector(".upcoming-media");

  if (!contenedorMedia) {
    return;
  }

  const imagen = tarjeta.dataset.image;
  const titulo = tarjeta.dataset.title || "Próximo estreno";

  contenedorMedia.innerHTML = `
    <img
      src="${imagen}"
      alt="Imagen promocional de ${titulo}"
      loading="lazy"
    >

    <button
      class="upcoming-play"
      type="button"
      aria-label="Reproducir tráiler de ${titulo}"
    >
      <span>▶</span>
      Ver tráiler
    </button>
  `;

  tarjeta.classList.remove("playing");

  const nuevoBoton = contenedorMedia.querySelector(".upcoming-play");

  nuevoBoton.addEventListener("click", (event) => {
    event.stopPropagation();

    const trailerId = tarjeta.dataset.trailer;

    if (!trailerId) {
      return;
    }

    contenedorMedia.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${trailerId}?autoplay=1&rel=0"
        title="Tráiler de ${titulo}"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowfullscreen>
      </iframe>

      <button
        class="upcoming-close"
        type="button"
        aria-label="Cerrar tráiler"
      >
        ✕
      </button>
    `;

    tarjeta.classList.add("playing");

    contenedorMedia
      .querySelector(".upcoming-close")
      .addEventListener("click", (cerrarEvent) => {
        cerrarEvent.stopPropagation();
        restaurarPoster(tarjeta);
      });
  });
}
  const tarjetas = document.querySelectorAll(".upcoming-card");

  tarjetas.forEach((tarjeta) => {
    const boton = tarjeta.querySelector(".upcoming-play");
    const contenedorMedia = tarjeta.querySelector(".upcoming-media");

    if (!boton || !contenedorMedia) {
      return;
    }

    boton.addEventListener("click", (event) => {
      event.stopPropagation();

      const trailerId = tarjeta.dataset.trailer;

      if (!trailerId) {
        console.error("Esta película no tiene un ID de tráiler.");
        return;
      }

      // Detiene cualquier otro tráiler abierto.
      document.querySelectorAll(".upcoming-card.playing").forEach((otraTarjeta) => {
        if (otraTarjeta !== tarjeta) {
          restaurarPoster(otraTarjeta);
        }
      });

      // Si el video ya está abierto, vuelve al póster.
      if (tarjeta.classList.contains("playing")) {
        restaurarPoster(tarjeta);
        return;
      }

      const titulo = tarjeta.dataset.title || "Próximo estreno";

      contenedorMedia.innerHTML = `
        <iframe
          src="https://www.youtube.com/embed/${trailerId}?autoplay=1&rel=0"
          title="Tráiler de ${titulo}"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowfullscreen>
        </iframe>

        <button
          class="upcoming-close"
          type="button"
          aria-label="Cerrar tráiler"
        >
          ✕
        </button>
      `;

      tarjeta.classList.add("playing");

      const botonCerrar = contenedorMedia.querySelector(".upcoming-close");

      botonCerrar.addEventListener("click", (cerrarEvent) => {
        cerrarEvent.stopPropagation();
        restaurarPoster(tarjeta);
      });
    });
  });
}
const historyStages = [
  {
    year: "1895",
    short: "Nacimiento",
    title: "Las primeras proyecciones públicas",
    text: "Las imágenes en movimiento pasan de ser un experimento técnico a convertirse en un espectáculo colectivo. Las primeras películas eran breves y mostraban acciones cotidianas, viajes o escenas preparadas.",
    facts: [["Tecnología", "Cámaras y proyectores mecánicos"], ["Experiencia", "Funciones cortas con público"], ["Lenguaje", "Planos fijos y acción directa"], ["Cambio clave", "Nace la exhibición cinematográfica"]]
  },
  {
    year: "1920",
    short: "Cine mudo",
    title: "El cine aprende a narrar sin diálogos grabados",
    text: "El montaje, la actuación corporal, los rótulos y la música en vivo permitieron contar historias cada vez más complejas. La comedia, el expresionismo y las grandes producciones desarrollaron estilos propios.",
    facts: [["Figura", "Charles Chaplin"], ["Estética", "Expresionismo y sombras"], ["Innovación", "Montaje narrativo"], ["Exhibición", "Palacios cinematográficos"]]
  },
  {
    year: "1927",
    short: "Sonido",
    title: "La llegada del cine sonoro",
    text: "La voz, los efectos y la música sincronizada cambiaron la actuación y la producción. Los estudios adaptaron cámaras, sets y salas, mientras surgían nuevos géneros como el musical cinematográfico.",
    facts: [["Cambio", "Diálogo sincronizado"], ["Reto", "Cámaras menos móviles"], ["Industria", "Nuevos equipos y salas"], ["Género", "Explosión del musical"]]
  },
  {
    year: "1950",
    short: "Color y formato",
    title: "Pantallas más grandes y color más expresivo",
    text: "Para competir con la televisión, el cine impulsó formatos panorámicos, sonido más envolvente y grandes espectáculos. El color dejó de ser una novedad para convertirse en una herramienta narrativa.",
    facts: [["Pantalla", "Formatos panorámicos"], ["Imagen", "Color de mayor calidad"], ["Espectáculo", "Épicas y musicales"], ["Competencia", "Expansión de la televisión"]]
  },
  {
    year: "1970",
    short: "Nuevo Hollywood",
    title: "Directores, autoría y cambios sociales",
    text: "Una nueva generación de cineastas mezcló el cine de autor con los recursos de los grandes estudios. Las películas incorporaron antihéroes, finales ambiguos y temas sociales más directos.",
    facts: [["Personaje", "Antihéroes complejos"], ["Estilo", "Mayor libertad formal"], ["Temas", "Conflictos sociales"], ["Industria", "Nacimiento del blockbuster"]]
  },
  {
    year: "1990",
    short: "Era digital",
    title: "Los efectos digitales amplían lo posible",
    text: "Las computadoras transformaron los efectos visuales, la edición y el sonido. Lo digital comenzó como apoyo y terminó modificando casi todas las etapas de producción y distribución.",
    facts: [["Efectos", "CGI y composición digital"], ["Edición", "Sistemas no lineales"], ["Sonido", "Mezcla multicanal"], ["Resultado", "Nuevos mundos visuales"]]
  },
  {
    year: "2010",
    short: "Streaming",
    title: "El cine sale de la sala y llega a cualquier pantalla",
    text: "Las plataformas de video bajo demanda cambiaron la distribución y los hábitos del público. Al mismo tiempo, las salas reforzaron experiencias premium con IMAX, sonido inmersivo y butacas especiales.",
    facts: [["Acceso", "Contenido bajo demanda"], ["Pantallas", "Celular, tableta y TV"], ["Producción", "Más obras internacionales"], ["Salas", "Experiencias premium"]]
  },
  {
    year: "HOY",
    short: "Cine actual",
    title: "Una industria híbrida, global e interactiva",
    text: "El cine actual combina rodaje físico, efectos virtuales, distribución global, comunidades digitales y nuevas formas de exhibición. La tecnología cambia, pero la base continúa siendo contar una historia que conecte con el público.",
    facts: [["Producción", "Sets virtuales y LED"], ["Distribución", "Salas y plataformas"], ["Público", "Comunidades globales"], ["Futuro", "Nuevas herramientas creativas"]]
  }
];

const views = [...document.querySelectorAll(".view")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
let previousView = "inicio";

function setView(id, updateHash = true) {
  const target = document.getElementById(id);
  if (!target) return;
  if (id !== "detalle") previousView = id;
  views.forEach(view => view.classList.toggle("active", view.id === id));
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.view === id));
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (updateHash) history.replaceState(null, "", `#${id}`);
}

navLinks.forEach(link => link.addEventListener("click", () => setView(link.dataset.view)));
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => setView(btn.dataset.go)));
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.getElementById("backBtn").addEventListener("click", () => setView(previousView));

function movieCard(movie, upcomingMode = false) {
  return `
    <article class="movie-card ${upcomingMode ? "upcoming-card" : ""}">
      <img class="movie-image" src="${movie.image}" alt="Imagen de ${movie.title}" loading="lazy">
      <div class="movie-gradient"></div>
      <div class="movie-copy">
        <span class="badge">${upcomingMode ? movie.date : `★ ${movie.rating}`}</span>
        <h3>${movie.title}</h3>
        <p>${upcomingMode ? movie.genre : `${movie.year} • ${movie.genre}`}</p>
      </div>
      ${upcomingMode ? `<div class="trailer-hover"><span class="play-circle">▶</span></div>` : ""}
      <button aria-label="Abrir ${movie.title}" data-id="${movie.id}" data-type="${upcomingMode ? "upcoming" : "movie"}"></button>
    </article>`;
}

function renderMovies() {
  document.getElementById("reviewsCarousel").innerHTML = movies.slice(0, 5).map(m => movieCard(m)).join("");
  document.getElementById("reviewGrid").innerHTML = movies.map(m => movieCard(m)).join("");
  document.getElementById("catalogGrid").innerHTML = movies.map(m => movieCard(m)).join("");
  document.getElementById("upcomingCarousel").innerHTML = upcoming.map(m => movieCard(m, true)).join("");
  attachCardEvents();
}

function attachCardEvents() {
  document.querySelectorAll('[data-type="movie"]').forEach(btn => {
    btn.addEventListener("click", () => openMovie(btn.dataset.id));
  });

  document.querySelectorAll('[data-type="upcoming"]').forEach(btn => {
    btn.addEventListener("click", () => showUpcoming(btn.dataset.id));
  });
}

function openMovie(id) {
  const movie = movies.find(item => item.id === id);
  if (!movie) return;
  document.getElementById("movieDetail").innerHTML = `
    <div class="detail-hero" style="background-image:url('${movie.image}')">
      <div class="detail-copy">
        <p class="eyebrow">Crítica cinematográfica</p>
        <h1>${movie.title}</h1>
        <div class="detail-meta">
          <span>${movie.year}</span><span>${movie.genre}</span><span>${movie.duration}</span><span>${movie.director}</span>
        </div>
      </div>
    </div>
    <div class="detail-body">
      <div class="score-grid">
        <div class="score-box"><span>Calificación de Cine en Foco</span><strong>${movie.rating}</strong></div>
        <div class="score-box"><span>Ganancia mundial aproximada</span><strong>${movie.boxOffice}</strong></div>
        <div class="score-box"><span>Época cinematográfica</span><strong>${movie.era.toUpperCase()}</strong></div>
      </div>
      <div class="detail-columns">
        <div><h2>La crítica</h2><p>${movie.review}</p><p>${movie.highlights}</p></div>
        <div><h2>Descripción</h2><p>${movie.summary}</p><p><strong>Dirección:</strong> ${movie.director}</p></div>
      </div>
      <div class="trailer-frame">
        <p class="eyebrow">Tráiler</p>
        <iframe src="https://www.youtube-nocookie.com/embed/${movie.trailer}" title="Tráiler de ${movie.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    </div>`;
  setView("detalle");
}

function showUpcoming(id) {
  const movie = upcoming.find(item => item.id === id);
  if (!movie) return;
  document.getElementById("upcomingPreview").innerHTML = `
    <iframe src="https://www.youtube-nocookie.com/embed/${movie.trailer}?autoplay=1&mute=1" title="Adelanto de ${movie.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
}

function renderReleaseList() {
  document.getElementById("releaseList").innerHTML = upcoming.map(movie => `
    <article class="release-item">
      <div class="release-date">${movie.date}</div>
      <div class="release-info"><h3>${movie.title}</h3><p>${movie.genre}</p></div>
      <button class="trailer-btn" data-preview="${movie.id}">Ver tráiler</button>
    </article>`).join("");
  document.querySelectorAll("[data-preview]").forEach(btn => btn.addEventListener("click", () => {
    showUpcoming(btn.dataset.preview);
    document.getElementById("upcomingPreview").scrollIntoView({ behavior: "smooth", block: "center" });
  }));
}

function renderTimeline() {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = historyStages.map((stage, index) => `
    <button class="timeline-btn ${index === 0 ? "active" : ""}" data-stage="${index}">
      <span class="timeline-dot">${index + 1}</span>
      <span><strong>${stage.year}</strong><br>${stage.short}</span>
    </button>`).join("");
  document.querySelectorAll("[data-stage]").forEach(btn => btn.addEventListener("click", () => selectHistory(Number(btn.dataset.stage))));
  selectHistory(0);
}

function selectHistory(index) {
  const stage = historyStages[index];
  document.querySelectorAll("[data-stage]").forEach((btn, i) => btn.classList.toggle("active", i === index));
  document.getElementById("historyYear").textContent = stage.year;
  document.getElementById("historyTitle").textContent = stage.title;
  document.getElementById("historyText").textContent = stage.text;
  document.getElementById("historyFacts").innerHTML = stage.facts.map(f => `<div class="fact"><strong>${f[0]}</strong>${f[1]}</div>`).join("");
  document.getElementById("historyProgress").style.width = `${((index + 1) / historyStages.length) * 100}%`;
}

function setupFilters() {
  document.querySelectorAll("[data-filter]").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    const selected = filter === "todos" ? movies : movies.filter(m => m.era === filter);
    document.getElementById("catalogGrid").innerHTML = selected.map(m => movieCard(m)).join("");
    attachCardEvents();
  }));

  document.getElementById("movieSearch").addEventListener("input", event => {
    const term = event.target.value.trim().toLowerCase();
    const selected = movies.filter(m => `${m.title} ${m.genre} ${m.director}`.toLowerCase().includes(term));
    document.getElementById("reviewGrid").innerHTML = selected.length
      ? selected.map(m => movieCard(m)).join("")
      : `<p>No se encontraron películas con “${event.target.value}”.</p>`;
    attachCardEvents();
  });
}

function setupCarousels() {
  document.querySelectorAll("[data-carousel]").forEach(btn => btn.addEventListener("click", () => {
    const track = document.getElementById(btn.dataset.carousel === "reviews" ? "reviewsCarousel" : "upcomingCarousel");
    const direction = btn.classList.contains("next") ? 1 : -1;
    track.scrollBy({ left: track.clientWidth * .78 * direction, behavior: "smooth" });
  }));
}

function setupHash() {
  const id = location.hash.replace("#", "");
  if (id && document.getElementById(id) && id !== "detalle") setView(id, false);
}

renderMovies();
renderReleaseList();
renderTimeline();
setupFilters();
setupCarousels();
setupHash();
