// Calendario de Adviento - lógica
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

const storageKey = "advent-opened";
function loadOpened() {
  try { return new Set(JSON.parse(localStorage.getItem(storageKey) || "[]")); }
  catch { return new Set(); }
}
function saveOpened(set) {
  localStorage.setItem(storageKey, JSON.stringify([...set]));
}

const opened = loadOpened();
const limit = unlockedUpTo();
const STORY_STORE = [];

const calendar = document.getElementById("calendar");
DAYS.forEach(d => {
  const sq = document.createElement("div");
  sq.className = "square";
  sq.dataset.day = d.day;
  const locked = d.day > limit;
  if (locked) sq.classList.add("locked");
  if (opened.has(d.day)) sq.classList.add("opened");
  const badge = d.day === 1 ? `<span class="opened-badge" aria-label="Ya abierto">✓</span>` : "";
  sq.innerHTML = `<span>${d.day}</span>${badge}`;
  sq.addEventListener("click", () => openDay(d.day));
  sq.addEventListener("mouseenter", playTick);
  sq.addEventListener("touchstart", playTick, { passive: true });
  calendar.appendChild(sq);
});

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

function renderBlock(b, day) {
  if (b.book) {
    const idx = STORY_STORE.push(b.text) - 1;
    return `<div class="modal-block"><button class="book-btn" type="button" onclick="openStory(${idx})"><span class="book-icon">📖</span><span class="book-label">${b.label}</span></button></div>`;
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
    return `<div class="modal-block"><div class="gift-card"><div class="gift-emoji">${b.emoji}</div><div class="gift-title">${b.title}</div><div class="gift-brand">${b.brand}</div><div class="gift-note">Vale por un pedido a Wabi 💛</div></div></div>`;
  }
  const imgHtml = b.image
    ? `<img src="${b.image}" alt="Día ${day}" onerror="this.style.display='none'" />`
    : `<div style="aspect-ratio:4/3;background:#ddd;border:2px dashed var(--gold,#bea35c);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#666;margin-bottom:.6rem;">🖼️ (placeholder de imagen)</div>`;
  const linkHtml = b.link
    ? `<a class="link" href="${b.link.url}" target="_blank" rel="noopener">${b.link.label}</a>`
    : "";
  return `<div class="modal-block">${imgHtml}<p class="caption">${b.caption}</p>${linkHtml}</div>`;
}

function openDay(day) {
  STORY_STORE.length = 0;
  const data = DAYS[day - 1];
  const locked = day > limit;
  modalDay.textContent = day;
  modalTitle.textContent = data.title;

  if (locked) {
    modalContent.innerHTML = `<p class="modal-locked">🔒 Aún no es el día ${day}. Vuelve el ${day} de diciembre. ✨</p>`;
  } else {
    modalContent.innerHTML = data.blocks.map(b => renderBlock(b, day)).join("");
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

const storyModal = document.getElementById("storyModal");
const storyText = document.getElementById("story-text");

function openStory(idx) {
  const text = STORY_STORE[idx] || "";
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

modal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close]") || e.target.classList.contains("modal-backdrop")) {
    closeModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (storyModal.classList.contains("open")) closeStory();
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