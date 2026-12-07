/* ============================================================
   ✏️ EDITA SOLO ESTE BLOQUE: aquí están todos tus datos
   ============================================================ */
const CONFIG = {
  nombre: "AB Alef Global S.R.L.",
  nombreCorto: "AB ALEF",
  rubro: "Agencia Despachante de Aduanas",
  ciudad: "Tu Ciudad",

  // Pega aquí los enlaces directos (terminan en .png) de tus logos subidos
  logoHorizontal: "",   // Recurso_12_4LG2.png (el logo horizontal)
  logoCircular: "",     // Logotipo_Global_AB_Alef_con_Globo.png (el circular)

  // Teléfonos: texto visible y número solo con dígitos (código de país + número)
  telGeneralTexto: "+591 00000000",
  telGeneral: "59100000000",
  telOperacionesTexto: "+591 00000001",
  telOperaciones: "59100000001",

  email: "correo@ejemplo.com",
  facebook: "https://www.facebook.com/tu-pagina",

  direccion1: "Av. Ejemplo Nº 123, esquina Calle Principal",
  direccion2: "Tu Ciudad, Tu País",

  // Texto que se usa para buscar en Google Maps
  mapaBusqueda: "Av. Ejemplo 123, Tu Ciudad",

  horarioSemana: "Lunes a Viernes 08:00 – 18:00",
  horarioSabado: "Sábados 08:00 – 12:00",

  mensajeWhatsApp: "Hola, deseo realizar una consulta sobre sus servicios de despacho aduanero."
};
/* ============================================================ */

CONFIG.direccionCompleta = CONFIG.direccion1 + ", " + CONFIG.direccion2;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* 1) Textos */
$$("[data-text]").forEach(el => {
  const key = el.dataset.text;
  if (CONFIG[key] !== undefined) el.textContent = CONFIG[key];
});

/* 2) Logos: si hay URL, se muestra la imagen y se oculta el logo de texto */
$$("[data-logo]").forEach(img => {
  const url = img.dataset.logo === "h" ? CONFIG.logoHorizontal : CONFIG.logoCircular;
  const fallback = img.parentElement.querySelector(".logo-fallback");
  if (!url) return;
  img.addEventListener("load", () => {
    img.hidden = false;
    if (fallback) fallback.hidden = true;
  });
  img.addEventListener("error", () => {
    img.hidden = true;
    if (fallback) fallback.hidden = false;
  });
  img.src = url;
});

/* 3) Enlaces */
const waLink = (num) =>
  `https://wa.me/${num}?text=${encodeURIComponent(CONFIG.mensajeWhatsApp)}`;

$$("[data-wa]").forEach(a => {
  const num = a.dataset.wa === "2" ? CONFIG.telOperaciones : CONFIG.telGeneral;
  a.href = waLink(num);
});
$$("[data-tel]").forEach(a => {
  const num = a.dataset.tel === "2" ? CONFIG.telOperaciones : CONFIG.telGeneral;
  a.href = `tel:+${num}`;
});
$$("[data-mail]").forEach(a => (a.href = `mailto:${CONFIG.email}`));
$$("[data-fb]").forEach(a => (a.href = CONFIG.facebook));

const q = encodeURIComponent(CONFIG.mapaBusqueda);
$$("[data-maps]").forEach(a => (a.href = `https://www.google.com/maps/search/?api=1&query=${q}`));
$("#mapFrame").src = `https://www.google.com/maps?q=${q}&output=embed`;

/* 4) Año del pie de página */
$("#year").textContent = new Date().getFullYear();

/* 5) Menú móvil */
const menuBtn = $("#menuBtn");
const nav = $("#nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

/* 6) Copiar teléfono / dirección */
const toast = $("#toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

$$("[data-copy]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const value = CONFIG[btn.dataset.copy];
    try {
      await navigator.clipboard.writeText(value);
      showToast("Copiado ✓");
    } catch {
      showToast("No se pudo copiar");
    }
  });
});