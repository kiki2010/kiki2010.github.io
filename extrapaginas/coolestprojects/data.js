/* ============================================================
   CONTENIDO DEL SCRAPBOOK — edita solo este archivo
   ============================================================ */

// Carpeta donde están tus fotos y videos (relativa a extrapaginas/coolestprojects/)
const BASE = "../../img/events/coolestprojects/";

// Portada
const SITE = {
  heroImage: BASE + "1.jpeg",   // foto principal (cámbiala por la que quieras)
  subtitle: "",                 // una frase personal
  date: "28 / 11 / 2026",
  location: "FCEFyN, Argentina"
};

// Las 7 secciones (no cambies los id)
const SECTIONS = [
  { id: "before",       title: "BEFORE THE EVENT",      hint: "preparación, proyectos y expectativas", color: "yellow" },
  { id: "experience",   title: "THE EXPERIENCE",        hint: "momentos, actividades y encuentros",    color: "green"  },
  { id: "people",       title: "THE PEOPLE",            hint: "personas, equipos y comunidad",         color: "blue"   },
  { id: "projects",     title: "OUR PROJECTS",          hint: "proyectos presentados y demos",         color: "pink"   },
  { id: "behind",       title: "BEHIND THE SCENES",     hint: "momentos espontáneos y divertidos",     color: "orange" },
  { id: "unforgettable",title: "UNFORGETTABLE MOMENTS", hint: "los recuerdos destacados",              color: "yellow" },
  { id: "after",        title: "AFTER THE EVENT",       hint: "aprendizajes, reflexiones y conclusiones", color: "green" }
];

/* Los 35 recuerdos. Solo escribe el NOMBRE del archivo (BASE se agrega solo).
   1–5 before · 6–10 experience · 11–15 people · 16–20 projects
   21–25 behind · 26–30 unforgettable · 31–35 after
   Campos extra: title, description, date, context, extra,
                 category (mover de sección), orientation ("auto" | "landscape" | "portrait" | "square") */
const FILL = {
  1: { file: "1.jpeg", type: "photo" },
  2: { file: "1.mp4", type: "video" },
  3: { file: "2.jpeg", type: "photo" },
  4: { file: "2.mp4", type: "video" },
  5: { file: "3.jpeg", type: "photo" },
  6: { file: "3.mp4", type: "video" },
  7: { file: "4.jpeg", type: "photo" },
  8: { file: "4.mp4", type: "video" },
  9: { file: "5.jpeg", type: "photo" },
  10: { file: "5.mp4", type: "video" },
  11: { file: "6.jpeg", type: "photo" },
  12: { file: "6.mp4", type: "video" },
  13: { file: "7.jpeg", type: "photo" },
  14: { file: "7.mp4", type: "video" },
  15: { file: "8.jpeg", type: "photo" },
  16: { file: "8.mp4", type: "video" },
  17: { file: "9.jpeg", type: "photo" },
  18: { file: "9.mp4", type: "video" },
  19: { file: "10.jpeg", type: "photo" },
  20: { file: "10.mp4", type: "video" },
  21: { file: "11.jpeg", type: "photo" },
  22: { file: "11.mp4", type: "video" },
  23: { file: "12.jpeg", type: "photo" },
  24: { file: "12.mp4", type: "video" },
  25: { file: "13.jpeg", type: "photo" },
  26: { file: "13.mp4", type: "video" },
  27: { file: "14.jpeg", type: "photo" },
  28: { file: "14.mp4", type: "video" },
  29: { file: "15.mp4", type: "video" },
  30: { file: "16.mp4", type: "video" },
  31: { file: "17.mp4", type: "video" },
  32: { file: "18.mp4", type: "video" },
  33: { file: "19.mp4", type: "video" },
  34: { file: "20.mp4", type: "video" },
  35: { file: "21.mp4", type: "video" },
};

/* ---- no hace falta tocar lo de abajo ---- */
const MEMORIES = SECTIONS.flatMap((s, i) => [0, 1, 2, 3, 4].map(j => {
  const id = i * 5 + j + 1;
  const m = Object.assign({ id, file: "", type: "photo", title: "", description: "", date: "",
    context: "", category: s.id, orientation: "auto", extra: "" }, FILL[id] || {});
  if (m.file) m.file = BASE + m.file;
  return m;
}));