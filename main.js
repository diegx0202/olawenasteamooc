/* ============================================================
   EDITA SOLO ESTA PARTE: todos los textos y archivos de la página
   ============================================================ */
const CONFIG = {
  nombres: "Diego & Are",
  fecha: "18 de diciembre de 2026",
  frasePortada: "Un añote de muchos contigo",   // ← cámbiala

  saludo: "Mi arepita,",
  carta: [                                              // un texto por párrafo
    "Ola, me puse a pensar un poco y viendo como va todo esta jodidísimo que nos vayamos a ver el viernes y pues toca carta digital ñejejeje, sooo quería por sobre todo agradecerte por este año tan increíble que me has dado junto a ti, nunca me habría imaginado que llegaría a ser tan feliz y con alguien tan linda, tan pro como lo eres tú, te amo muchote mi niña. En retrospectiva wao ha sido un año con demasiadas cosas, realmente de todo tanto bueno como malo y aunque hayamos pasado por peleítas y bodrios al final me encanta que podamos charlarlo, aún asi para mi lo bueno ha ganado sjjssj me haces muy feliz te amo Are",
    "El año pasado yo estaba cagado del miedo de decirte, y pues lo logré yeiiii ha habido momentos que fuaaaa los aprecio con todo mi corazoncito, incluso antes de ser pareja enserio ese primer abrazo que logre pedirte fue demasiado, jsjs creo que jamás podre llegar a explicarlo bien, pero enserio solo ese abrazo me salvo en mas de un sentido asi haya sido apurado jsjsjsjsjs (me daba pena oc.) yyyy el carnaval también estuvo peak me pase de ladron y es algo super god porque era muy random tipo todos empapados y llenos de tinta azul nahhh epico amor, mención honorifica a tu cumple que casi nos cacha tu mama ajajajs se me hizo muy chistoso aun asi me cague del susto, uhhh todas las salidas a los cines seee todas y cada una de ellas sjjss",
    "Mira te voy a ser sincero y no te dire que no me ha afectado todo lo que me cuentas pero pues es porque te amo y claro saber que has pasado por todo eso y sigues luchando por alguna que otra cosilla duele, quizás si ha afectado en lo mucho que te amo pero a mejor definitivamente a mejor, eres increíble mi niña por cada una de esas cosas que has pasado y el hecho de que sigas intentando wao o sea que fuerte que es mi noviecita, me encanta acompañarte en todo eso, has sido capaz volver a intentar cada que caias y eso es demasiado siempre estaré para ti ya sea con eso o con estar de chill o para andar de jamaderos o incluso para lockear y estar serios. Después de año me es imposible decir que te amo como el primer dia porque no es asi te amo mas mucho mucho mas espero que esto sea el primer paso de todooooo todo lo nuestro que va para siempre no? Intentare lo que pueda y mas para que asi sea y waaaaa feliz primer año mi arepita."
  ],
  firma: "Te mando un abrazote, Samy",

  cancion: {
    titulo: "Counting it all",
    audio: "counting-it-all.mp3",
    portada: "portada-disco.jpg"            // foto cuadrada de ustedes
  },

  // 5 fotos (puedes agregar hasta 8). "fecha" es opcional: déjala vacía ("") si no quieres texto.
  fotos: [
    { src: "foto1.jpg", fecha: "" },
    { src: "foto2.jpg", fecha: "" },
    { src: "foto3.jpg", fecha: "" },
    { src: "foto4.jpg", fecha: "" },
    { src: "foto5.jpg", fecha: "" }
  ],

};
/* ============================================================
   A partir de aquí no hace falta tocar nada
   ============================================================ */
const $ = id => document.getElementById(id);
const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("nombres").textContent = CONFIG.nombres;
$("fecha").textContent = CONFIG.fecha;
$("frase").textContent = CONFIG.frasePortada;
$("saludo").textContent = CONFIG.saludo;
$("firma").textContent = CONFIG.firma;
$("titulo").textContent = "“" + CONFIG.cancion.titulo + "”";

CONFIG.carta.forEach(t => {
  const p = document.createElement("p");
  p.textContent = t;
  p.className = "reveal";
  $("textoCarta").appendChild(p);
});
$("firma").classList.add("reveal");

CONFIG.fotos.forEach((f, i) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid reveal";
  fig.style.setProperty("--giro", (i % 2 ? 2.2 : -2.2) + "deg");
  const img = new Image();
  img.src = f.src; img.alt = "Foto " + (i + 1); img.loading = "lazy";
  img.onerror = () => { img.remove(); fig.classList.add("vacia"); };
  fig.appendChild(img);
  if (f.fecha) { const c = document.createElement("figcaption"); c.textContent = f.fecha; fig.appendChild(c); }
  $("galeria").appendChild(fig);
});

/* Apertura del regalo */
$("abrir").addEventListener("click", () => {
  const portada = $("portada");
  portada.classList.add("sale");
  setTimeout(() => {
    portada.hidden = true;
    $("contenido").hidden = false;
    window.scrollTo(0, 0);
    observar();
  }, reducir ? 0 : 900);
});

/* Aparición suave al hacer scroll */
function observar() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
  }), { threshold: 0.2 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = reducir ? "0s" : (i % 4) * 0.12 + "s";
    io.observe(el);
  });
}

/* Reproductor */
const audio = $("audio"), vinilo = $("vinilo"), play = $("play");
audio.src = CONFIG.cancion.audio;
$("etiqueta").style.backgroundImage = `url("${CONFIG.cancion.portada}")`;
const girar = on => { vinilo.classList.toggle("girando", on); play.textContent = on ? "Pausar" : "Reproducir"; };
play.addEventListener("click", () => audio.paused ? audio.play() : audio.pause());
$("reiniciar").addEventListener("click", () => { audio.currentTime = 0; audio.play(); });
audio.addEventListener("play", () => girar(true));
audio.addEventListener("pause", () => girar(false));
audio.addEventListener("ended", () => girar(false));
