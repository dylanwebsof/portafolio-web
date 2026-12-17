/*
  DYLAN WEBS — configuración
  WhatsApp en formato internacional, solo dígitos.
*/
const DW_CONFIG = {
  whatsappNumber: "573227818331"
};

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

function whatsappReady() {
  return /^\d{10,15}$/.test(DW_CONFIG.whatsappNumber);
}

function openWhatsApp(message) {
  if (!whatsappReady()) {
    const feedback = document.querySelector("#form-feedback");
    if (feedback) feedback.textContent = "No fue posible abrir WhatsApp. Verifica la configuración del número.";
    return;
  }

  const url = `https://wa.me/${DW_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Todos los botones de contacto y cotización abren WhatsApp directamente.
document.querySelectorAll('a[href="#contacto"], #direct-whatsapp').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const project = link.dataset.project || "";
    const message = project
      ? `Hola, estoy interesado/a en el servicio: ${project}. Quisiera recibir más información y una cotización.`
      : "Hola, estoy interesado/a en conocer los servicios de DYLAN WEBS. Quisiera recibir más información.";

    openWhatsApp(message);
  });
});

// El formulario organiza los datos y los envía a WhatsApp; no almacena información.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = (data.get("name") || "").trim();
    const company = (data.get("company") || "").trim();
    const phone = (data.get("phone") || "").trim();
    const project = data.get("project") || "";
    const message = (data.get("message") || "").trim();

    const whatsappMessage = [
      "Hola, quiero solicitar una propuesta a DYLAN WEBS.",
      `Nombre: ${name}`,
      company ? `Empresa: ${company}` : "",
      `Mi WhatsApp: ${phone}`,
      `Proyecto: ${project}`,
      message ? `Detalles: ${message}` : ""
    ].filter(Boolean).join("\n");

    openWhatsApp(whatsappMessage);
  });
}


// Las demos se abren en una pestaña/página independiente desde las tarjetas de la galería.
// Cada demo incluye su propia barra superior de contacto y navegación de regreso.

const revealTargets = document.querySelectorAll(
  ".service-card, .demo-card, .price-card, .faq-list details, .solution-tile"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}


// La sección de proceso destaca cada etapa al entrar en pantalla.
const processGrid = document.querySelector(".process-grid");
const processSteps = [...document.querySelectorAll(".process-step")];
if (processGrid && processSteps.length) {
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const processObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-active");
          processGrid.classList.add("has-progress");
        }
      });
    }, { threshold: 0.38, rootMargin: "0px 0px -8% 0px" });
    processSteps.forEach(step => processObserver.observe(step));
  } else {
    processSteps.forEach(step => step.classList.add("is-active"));
    processGrid.classList.add("has-progress");
  }
}


// Cada showreel reinicia desde la diapositiva 01 al abrir su tarjeta.
document.querySelectorAll(".solution-tile").forEach(tile => {
  tile.addEventListener("toggle", () => {
    const showcase = tile.querySelector(".photo-showcase");
    if (!showcase || !tile.open) return;
    showcase.classList.remove("is-playing");
    void showcase.offsetWidth;
    showcase.classList.add("is-playing");
  });
});
