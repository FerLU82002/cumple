{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calma = matchMedia("(prefers-reduced-motion:reduce)").matches;
const { nombre } = CONFIG;
const PERFILES = [{
  nombre, carpeta: "", dibujo: "estrella", filas: CONFIG.filas, portadas: CONFIG.portadas, mensaje: CONFIG.mensaje, firma: CONFIG.firma,
  etiqueta: "Estreno de hoy", bajada: "Una producción hecha con amor. Una protagonista única. Temporada nueva, disponible desde hoy."
}, ...CONFIG.perfiles];
let perfil = PERFILES[0], tarjetas = [], rotacion;

// Dibujos que ocupan el lugar de las fotos mientras no haya ninguna
const DIBUJOS = {
  estrella: ["#c2185b", '<path fill="#ffd166" d="M50 6l13 29 31 4-23 21 6 32-27-16-27 16 6-32L6 39l31-4z"/>'],
  torta: ["#00798c", '<path fill="#ff9fb2" d="M18 52h64v36H18z"/><path fill="#fff" d="M18 46h64v14q-8 10-16 0-8 10-16 0-8 10-16 0-8 10-16 0z"/><path fill="#ffd166" d="M46 24h8v22h-8z"/><path fill="#ff8a00" d="M50 6q10 12 0 16-10-4 0-16"/>'],
  disco: ["#4a148c", '<circle cx="50" cy="54" r="34" fill="#d9d9e8"/><path stroke="#4a148c" stroke-width="2" fill="none" d="M50 20v68M16 54h68M21 37h58M21 71h58M50 20q-34 34 0 68M50 20q34 34 0 68"/><path stroke="#fff" stroke-width="2" d="M50 0v20"/>'],
  globo: ["#1565c0", '<path stroke="#fff" fill="none" d="M34 58q14 20 14 40M66 48q-14 26-18 50"/><ellipse cx="34" cy="36" rx="19" ry="23" fill="#e50914"/><ellipse cx="66" cy="27" rx="18" ry="22" fill="#ffd166"/>'],
  regalo: ["#ef6c00", '<path fill="#fff" d="M18 44h64v44H18zM12 30h76v14H12z"/><path fill="#e50914" d="M44 30h12v58H44zM50 30Q22 28 30 14q12-6 20 16 8-22 20-16 8 14-20 16"/>'],
  corazon: ["#880e4f", '<path fill="#ff5c7a" d="M50 88Q8 58 8 34 10 12 30 12q14 0 20 14 6-14 20-14 20 0 22 22 0 24-42 54"/>'],
  sol: ["#00897b", '<circle cx="50" cy="50" r="22" fill="#ffd166"/><path stroke="#ffd166" stroke-width="6" stroke-linecap="round" d="M50 8v10M50 82v10M8 50h10M82 50h10M20 20l8 8M72 72l8 8M80 20l-8 8M20 80l8-8"/>'],
  luna: ["#283593", '<path fill="#fff3c4" d="M62 10a40 40 0 1 0 26 56A34 34 0 0 1 62 10"/><circle cx="80" cy="24" r="3" fill="#fff"/><circle cx="90" cy="44" r="2" fill="#fff"/>']
};
let fotos = [];
const arte = (dibujo, i) => fotos.length
  ? `<div class="arte"><img src="${fotos[i % fotos.length]}" alt="Foto de cumpleaños"></div>`
  : dibujar(dibujo);

const probar = src => new Promise(r => { const m = new Image(); m.onload = () => r(src); m.onerror = () => r(null); m.src = src; });
async function buscarFotos(carpeta) {
  const hay = [];
  for (let n = 1; n <= 30; n++) {
    const f = await probar(`fotos/${carpeta ? carpeta + "/" : ""}${n}.jpg`);
    if (!f) break;
    hay.push(f);
  }
  return hay;
}

// Primero las fotos del grupo; las de la protagonista completan lo que falte
const fotosDe = (p, i) => i ? [...p.fotos, ...PERFILES[0].fotos.slice(i * 5), ...PERFILES[0].fotos.slice(0, i * 5)] : p.fotos;
const dibujar = d => `<div class="arte" style="--c:${DIBUJOS[d][0]}"><svg viewBox="0 0 100 100" aria-hidden="true">${DIBUJOS[d][1]}</svg></div>`;
const cara = p => p.fotos.length ? `<div class="arte"><img src="${p.fotos[0]}" alt=""></div>` : dibujar(p.dibujo);

/* ---------- Sonido: "Cumpleaños feliz" sintetizado ---------- */
let audio, reloj;
function nota(hz, t, dur, vol = .12) {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = "triangle"; o.frequency.value = hz;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
}
const activar = () => { audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); };
const DO = 261.63, tono = s => DO * 2 ** (s / 12);
const MELODIA = [[0,.75],[0,.25],[2,1],[0,1],[5,1],[4,2],[0,.75],[0,.25],[2,1],[0,1],[7,1],[5,2],[0,.75],[0,.25],[12,1],[9,1],[5,1],[4,1],[2,2],[10,.75],[10,.25],[9,1],[5,1],[7,1],[5,3]];
function musica(on) {
  clearTimeout(reloj);
  $("musica").setAttribute("aria-pressed", on);
  if (!on) return audio?.suspend();
  audio?.close(); audio = null; activar();
  let t = audio.currentTime + .1;
  for (const [s, d] of MELODIA) { nota(tono(s), t, d * .55); t += d * .5; }
  reloj = setTimeout(() => musica(true), (t - audio.currentTime + 1) * 1000);
}

/* ---------- Confeti ---------- */
function confeti() {
  if (calma) return;
  const c = $("confeti"), x = c.getContext("2d"), W = c.width = innerWidth, H = c.height = innerHeight;
  const p = Array.from({ length: 180 }, () => ({ x: Math.random() * W, y: -Math.random() * H, v: 2 + Math.random() * 4, g: Math.random() * 6, c: ["#fff", "#ffd166", "#ff9fb2", "#141414"][Math.random() * 4 | 0] }));
  let n = 0;
  (function paso() {
    x.clearRect(0, 0, W, H);
    if (n++ > 480) return;
    for (const q of p) { q.y += q.v; q.g += .06; x.save(); x.translate(q.x + Math.sin(q.g) * 20, q.y); x.rotate(q.g); x.fillStyle = q.c; x.fillRect(-5, -8, 10, 16); x.restore(); }
    requestAnimationFrame(paso);
  })();
}

/* ---------- Visor tipo historias ---------- */
let actual = 0;
const visor = $("visor");
function ver(i) {
  if (i >= tarjetas.length) { visor.close(); $("final").scrollIntoView(); return; }
  actual = Math.max(0, i);
  const [t, d, dib] = tarjetas[actual];
  $("escena").innerHTML = arte(dib, actual);
  $("v-titulo").textContent = t; $("v-deseo").textContent = d;
  $("barras").innerHTML = tarjetas.map((_, k) => `<span class="${k < actual ? "ya" : k === actual ? "va" : ""}"></span>`).join("");
  if (!visor.open) visor.showModal();
}
$("barras").addEventListener("animationend", () => ver(actual + 1));
$("cerrar").onclick = () => visor.close();
visor.addEventListener("close", () => { $("barras").innerHTML = ""; });
$("antes").onclick = () => ver(actual - 1);
$("despues").onclick = () => ver(actual + 1);
visor.addEventListener("keydown", e => { if (e.key === "ArrowRight") ver(actual + 1); if (e.key === "ArrowLeft") ver(actual - 1); });

/* ---------- Armado ---------- */
function armar() {
  document.title = `Feliz cumple, ${nombre}`;
  document.querySelectorAll(".marca").forEach(e => e.textContent = nombre.toUpperCase() + "FLIX");
  document.querySelectorAll(".nombre").forEach(e => e.textContent = nombre);
  $("ig").textContent = "@" + CONFIG.instagram;
  $("ig").href = "https://www.instagram.com/" + encodeURIComponent(CONFIG.instagram);

  $("lista").innerHTML = PERFILES.map((p, i) => `<button data-i="${i}"><div class="cara">${cara(p)}</div>${esc(p.nombre)}</button>`).join("");
}

function abrir(i) {
  perfil = PERFILES[i];
  fotos = fotosDe(perfil, i);
  tarjetas = perfil.filas.flatMap(f => f.tarjetas);
  $("etiqueta").textContent = perfil.etiqueta;
  $("bajada").textContent = perfil.bajada;
  $("cambiar").innerHTML = cara(perfil);
  $("titulo-final").textContent = "Capítulo final: soplá las velas";
  $("ayuda").hidden = false; $("carta").hidden = true;

  let k = 0;
  $("catalogo").innerHTML = perfil.filas.map(f => `<section class="fila ${f.top ? "top" : ""}"><h3>${esc(f.titulo)}</h3>
    <button class="flecha i" aria-label="Ver anteriores">‹</button><div class="tira">${f.tarjetas.map(([t, , d], n) => {
      const i = k++, dentro = `${arte(d, i)}<b>${esc(t)}</b>`;
      return `<button class="tarjeta" data-i="${i}">${f.top ? `<span class="num" aria-hidden="true">${n + 1}</span><div class="caja">${dentro}</div>` : dentro}</button>`;
    }).join("")}</div><button class="flecha d" aria-label="Ver más">›</button></section>`).join("");

  const elegidas = (perfil.portadas ?? []).map(n => n - 1).filter(n => n < fotos.length);
  const portadas = elegidas.length ? elegidas : [...Array(fotos.length ? Math.min(fotos.length, 6) : 3).keys()];
  const cant = portadas.length;
  $("fondos").innerHTML = portadas.map(i => arte(tarjetas[i % tarjetas.length][2], i)).join("");
  $("fondos").style.setProperty("--encuadre", perfil.encuadre ?? "50% 28%");
  const capas = $("fondos").children;
  clearInterval(rotacion);
  let c = 0; capas[0].classList.add("on");
  if (cant > 1 && !calma) rotacion = setInterval(() => { capas[c].classList.remove("on"); c = (c + 1) % cant; capas[c].classList.add("on"); }, 6000);

  $("velas").innerHTML = "<button aria-label='Apagar vela'></button>".repeat(5);
}

$("lista").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  abrir(+b.dataset.i);
  try { activar(); const t = audio.currentTime; nota(65, t + .3, 1.2, .4); nota(98, t + .6, 1.6, .4); } catch {}
  $("perfiles").hidden = true; $("intro").hidden = false;
  setTimeout(() => { $("intro").hidden = true; $("sitio").hidden = false; scrollTo(0, 0); confeti(); }, calma ? 0 : 2200);
};
$("catalogo").onclick = e => {
  const f = e.target.closest(".flecha"), t = e.target.closest(".tarjeta");
  if (f) { const s = f.parentElement.querySelector(".tira"); s.scrollBy({ left: s.clientWidth * .8 * (f.classList.contains("d") ? 1 : -1), behavior: calma ? "auto" : "smooth" }); }
  if (t) ver(+t.dataset.i);
};
$("cambiar").onclick = () => { musica(false); $("sitio").hidden = true; $("perfiles").hidden = false; scrollTo(0, 0); };
$("play").onclick = () => ver(0);
$("musica").onclick = e => musica(e.currentTarget.getAttribute("aria-pressed") !== "true");
$("velas").onclick = e => {
  const v = e.target.closest("button"); if (!v || v.disabled) return;
  v.classList.add("off"); v.disabled = true;
  if ($("velas").querySelector("button:not(.off)")) return;
  $("titulo-final").textContent = `¡Feliz cumpleaños, ${nombre}!`;
  $("ayuda").hidden = true;
  $("carta").innerHTML = [...perfil.mensaje, perfil.firma].map(p => `<p>${esc(p)}</p>`).join("");
  $("carta").hidden = false;
  confeti(); musica(true);
};
Promise.all(PERFILES.map(async p => { p.fotos = await buscarFotos(p.carpeta); })).then(armar);
}
