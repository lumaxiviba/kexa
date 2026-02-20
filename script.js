const projectsDatabase = {
  "p-salud": {
    badge: "Salud",
    color: "bg-kexa-red",
    title: "Posta Médica Alto Chichireni",
    client: "MUNICIPALIDAD DISTRITAL DE PANGOA",
    duration: "120 Días Calendario",
    location: "C.N. Alto Chichireni, Satipo - Junín",
    desc: "Ejecución integral para el mejoramiento de los servicios de salud de primer nivel de atención. Incluyó infraestructura moderna, instalaciones especializadas y equipamiento básico bajo normativas del MINSA.",
    challenges: [
      "Superación de retos logísticos por ubicación en zona de selva remota.",
      "Implementación de estrictas medidas de seguridad y salud (ISO 45001).",
      "Aseguramiento de la calidad técnica conforme al expediente de ingeniería.",
    ],
    img1: "img/altochichireni.jpg",
  },
  "p-saneamiento": {
    badge: "Saneamiento",
    color: "bg-blue-600",
    title: "Agua y Saneamiento Pueblo Libre",
    client: "MUNICIPALIDAD DISTRITAL DE PANGOA",
    duration: "120 Días Calendario",
    location: "CC.PP. San Juan de Pueblo Libre, Pangoa - Satipo",
    desc: "Proyecto de ampliación y mejoramiento del sistema de agua potable y creación del saneamiento básico, vital para la salud pública de la zona.",
    challenges: [
      "Excavaciones y tendido de redes en topografía compleja.",
      "Garantía de potabilización mediante infraestructura hidráulica certificada.",
      "Gestión social para la correcta implementación de conexiones domiciliarias.",
    ],
    img1: "img/pueblolibre.jpg",
  },
  "p-infraestructura": {
    badge: "Deportivo",
    color: "bg-green-600",
    title: "Complejo Deportivo Chavini",
    client: "MUNICIPALIDAD DISTRITAL DE PANGOA",
    duration: "90 Días Calendario",
    location: "Centro Poblado Chavini, Distrito de Pangoa - Junín",
    desc: "Creación de servicios deportivos que incluyen grass sintético de alta durabilidad, cerco perimétrico e iluminación para beneficio de la juventud local.",
    challenges: [
      "Nivelación y compactación de suelo con precisión técnica.",
      "Instalación de grass sintético con estándares de alto tránsito.",
      "Entrega anticipada cumpliendo cronograma de aceleración de obra.",
    ],
    img1: "img/chavini.jpg",
  },
  "p-vial": {
    badge: "Vial",
    color: "bg-orange-600",
    title: "Vías y Transitabilidad en Vista Alegre",
    client: "MUNICIPALIDAD PROVINCIAL DE ACOBAMBA",
    duration: "270 Días Calendario",
    location: "C.P. Vista Alegre, Acobamba - Huancavelica",
    desc: "Proyecto mayor de infraestructura vial para la creación de transitabilidad vehicular y peatonal, pavimentación y conectividad regional.",
    challenges: [
      "Trabajos de ingeniería civil en zona de sierra con clima extremo.",
      "Control riguroso de mezclas asfálticas y concreto (ISO 9001).",
      "Despliegue de maquinaria pesada propia para optimización de tiempos.",
    ],
    img1: "img/vistalegre.jpg",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("hidden-preloader");
      document.body.classList.remove("no-scroll");
      setTimeout(() => {
        if (preloader) preloader.remove();
      }, 800);
    }, 1600);
  }

  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (btn && menu) {
    btn.addEventListener("click", () => menu.classList.toggle("hidden"));
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => menu.classList.add("hidden"));
    });
  }

  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      if (navbar) navbar.classList.add("nav-scrolled");
      if (backToTop) {
        backToTop.classList.remove("opacity-0", "invisible");
        backToTop.classList.add("opacity-100", "visible");
      }
    } else {
      if (navbar) navbar.classList.remove("nav-scrolled");
      if (backToTop) {
        backToTop.classList.add("opacity-0", "invisible");
        backToTop.classList.remove("opacity-100", "visible");
      }
    }
  });
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const faders = document.querySelectorAll(".fade-in");
  const appearOnScroll = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  faders.forEach((fader) => appearOnScroll.observe(fader));

  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = parseFloat(entry.target.getAttribute("data-target"));
          const isFloat = entry.target.getAttribute("data-float") === "true";
          const step = target / (2000 / 16);
          let current = 0;
          const updateCounter = () => {
            current += step;
            if (current < target) {
              entry.target.innerText = isFloat
                ? current.toFixed(1)
                : Math.ceil(current);
              requestAnimationFrame(updateCounter);
            } else {
              entry.target.innerText = isFloat ? target.toFixed(1) : target;
            }
          };
          updateCounter();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((counter) => counterObserver.observe(counter));

  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) =>
        b.classList.replace("bg-kexa-red", "bg-transparent"),
      );
      btn.classList.replace("bg-transparent", "bg-kexa-red");
      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.style.display = "block";
          setTimeout(() => (card.style.opacity = "1"), 50);
        } else {
          card.style.opacity = "0";
          setTimeout(() => (card.style.display = "none"), 400);
        }
      });
    });
  });

  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.querySelector(".modal-backdrop");
  const modalClose = document.querySelector(".modal-close");

  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      const data = projectsDatabase[card.getAttribute("data-project-id")];
      if (data && modal) {
        const titleEl = document.getElementById("m-title");
        const clientEl = document.getElementById("m-client");
        const durationEl = document.getElementById("m-duration");
        const locationEl = document.getElementById("m-location");
        const descEl = document.getElementById("m-desc");
        const challengesEl = document.getElementById("m-challenges");
        const badgeEl = document.getElementById("m-badge");
        const imgEl = document.getElementById("m-img-main");

        if (titleEl) titleEl.innerText = data.title;
        if (clientEl) clientEl.innerText = data.client;
        if (durationEl) durationEl.innerText = data.duration;
        if (locationEl) locationEl.innerText = data.location;
        if (descEl) descEl.innerText = data.desc;

        if (challengesEl) {
          challengesEl.innerHTML = data.challenges
            .map(
              (item) => `
                                <li class="flex items-start bg-white/5 p-4 rounded-lg border border-white/5">
                                    <i class="fas fa-check-circle text-kexa-red mt-1 mr-4 flex-shrink-0"></i>
                                    <span>${item}</span>
                                </li>
                            `,
            )
            .join("");
        }

        if (badgeEl) {
          badgeEl.className = `absolute bottom-6 left-8 md:left-12 text-white text-xs md:text-sm font-bold px-4 py-2 rounded uppercase shadow-lg ${data.color}`;
          badgeEl.innerText = data.badge;
        }
        if (imgEl) imgEl.src = data.img1;

        modal.classList.add("modal-active");
        document.body.classList.add("no-scroll");
      }
    });
  });

  const closeModal = () => {
    if (modal) {
      modal.classList.remove("modal-active");
      document.body.classList.remove("no-scroll");
    }
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");
  if (cursorDot && cursorOutline && window.innerWidth > 1024) {
    let mouseX = 0,
      mouseY = 0,
      outlineX = 0,
      outlineY = 0;
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });
    const animateCursor = () => {
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
    document.querySelectorAll("a, button, .project-card").forEach((el) => {
      el.addEventListener("mouseenter", () =>
        cursorOutline.classList.add("hover-active"),
      );
      el.addEventListener("mouseleave", () =>
        cursorOutline.classList.remove("hover-active"),
      );
    });
  }

  const pxText1 = document.getElementById("px-text-1"),
    pxText2 = document.getElementById("px-text-2"),
    pxText3 = document.getElementById("px-text-3");
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    if (pxText1) pxText1.style.transform = `translateX(${scrolled * 0.15}px)`;
    if (pxText2) pxText2.style.transform = `translateX(${-scrolled * 0.1}px)`;
    if (pxText3) pxText3.style.transform = `translateX(${scrolled * 0.08}px)`;
  });
});
