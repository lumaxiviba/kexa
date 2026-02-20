# KEXA S.A.C. | Web Corporativa de Ingeniería & Construcción Premium

Este repositorio contiene el código fuente de la plataforma web oficial de **KEXA S.A.C.**, una empresa peruana con 10 años de trayectoria líder en el sector de construcción, consultoría y supervisión de obras públicas y privadas.

---

## 🚀 Características "Ultra-Premium" Implementadas

La web ha sido diseñada siguiendo estándares de agencias de alto nivel, enfocándose en la autoridad corporativa y la experiencia de usuario inmersiva:

- **Pantalla de Carga (Preloader):** Animación inicial cinematográfica con el logotipo de la empresa y barra de progreso sincronizada.
- **Cursor Magnético Personalizado:** Sistema de puntero inteligente que "abraza" y reacciona a elementos interactivos como botones y tarjetas.
- **Mapa Interactivo del Perú (SVG):** Visualización vectorial que resalta las regiones de operación técnica (Junín, Huancavelica, Ayacucho, Lima, Pasco, Cusco y Apurímac).
- **Gestión de Proyectos con Modales:** Portafolio filtrable por categorías (Salud, Saneamiento, Vial, etc.) con ventanas emergentes de "cristal" (Glassmorphism) que muestran detalles técnicos validados del brochure.

### ✨ Efectos Visuales Avanzados

- **Staggered Animations:** Aparición en cascada de elementos para guiar la vista del usuario.
- **Parallax Tipográfico:** Textos "Outline" gigantes en movimiento al hacer scroll.
- **Reveal Text:** Animación de títulos que emergen desde máscaras ocultas.
- **Glassmorphism:** Interfaz basada en transparencias y desenfoques profundos.

### 🎯 Conversión Directa

- Botón flotante de WhatsApp **"Cotizar Proyecto"**
- Call-to-Action de interrupción en rojo corporativo

---

## 🛠️ Tecnologías Utilizadas

- **HTML5 / Semántica:** Estructura optimizada para accesibilidad.
- **Tailwind CSS:** Framework de utilidades para un diseño responsivo y moderno sin archivos CSS externos pesados.
- **JavaScript (ES6+):** Lógica personalizada para el cursor, animaciones de scroll (Intersection Observer API) y gestión de modales.
- **FontAwesome:** Iconografía técnica y social.
- **Google Fonts:** Tipografía **Montserrat** (Títulos) y **Open Sans** (Cuerpo).

---

## 📂 Estructura del Proyecto

```bash
├── index.html          # Archivo principal (Todo el código consolidado)
├── img/                # Carpeta de recursos visuales
│   ├── kexa-dark.png   # Logotipo oficial
│   └── ...             # Imágenes de proyectos (Salud, Viales, etc.)
└── README.md           # Documentación del proyecto
```

---

## ⚙️ Personalización

Para actualizar el contenido crítico del sitio:

- **Logotipo:** Reemplazar las etiquetas `<img>` que contienen el placeholder `https://via.placeholder.com/...` por la ruta real de tu imagen (Ej: `img/logo-kexa.png`).
- **Video del Hero:** En la línea 486 de `index.html`, cambiar el `src` de la etiqueta `<source>` por el video de drone de la empresa.
- **Proyectos:** La información técnica se gestiona en la constante `projectsDatabase` dentro de la etiqueta `<script>` al final del archivo.

---

## 👷 Información de la Empresa

- **RUC:** 20568756038
- **Sedes:** Huancayo (Junín) y Ate (Lima)
- **Certificaciones:** ISO 9001, ISO 45001, ISO 37001
