# Auditoría de páginas públicas — Estilo, textos y profesionalidad

**Objetivo:** Dar a cada página un tono profesional, confiable y elegante, evitando textos repetidos y el mismo estilo en todas.

---

## 1. Hallazgos principales

### 1.1 Mismo patrón visual en varias páginas
- **Hero oscuro idéntico:** Nosotros, Proyectos, Contacto usan el mismo bloque: `bg-primary-dark`, badge `rounded-full bg-accent/10`, `h1 text-4xl...text-6xl`, `p text-xl text-steel-300`. Sin diferenciación.
- **Barra de estadísticas repetida:** Nosotros y Proyectos tienen la misma cuadrícula de 4 tarjetas (valor + etiqueta) con los mismos estilos.
- **CTAs genéricos:** Frases repetidas en varias páginas: "Contactanos", "Solicitar cotización", "Listo para tu próximo proyecto?", "menos de 24 horas".

### 1.2 Textos repetidos o genéricos
- "15 años / 15+ años" y "más de 15 años" aparecen en Home, Nosotros, Proyectos, Calculadora.
- "Solicitar cotización sin compromiso" / "cotización gratuita" en Home, Contacto, Servicios.
- "Respondemos en menos de 24 horas" en Home (form) y Contacto.
- Visión, Misión, Valores (Visión, Compromiso, Excelencia, Equipo) están casi igual en Nosotros y Grupo Emprenor.

### 1.3 Ortografía y consistencia
- Falta de tildes en muchos textos: "anos" → "años", "Construccion" → "Construcción", "diseno" → "diseño", "Telefono" → "Teléfono", "Cotizacion" → "Cotización", "Contactanos" → "Contáctanos", "Mas" → "Más".
- "Nuestros Numeros" en HeroSection → "Nuestros números".

### 1.4 Páginas con poco peso visual o de confianza
- **Blog:** Solo un título y listado; sin hero, sin línea de confianza ni descripción atractiva.
- **Servicios:** No tiene hero; arranca con una sección blanca y el mismo tipo de título que otras.
- **Grupo Emprenor:** HeroSection no usaba el `title` pasado (siempre "Construimos el Futuro de Argentina"); contenido muy parecido a Nosotros.

### 1.5 Diferenciación por página
- Cada página debería tener: **un headline propio**, **una línea de apoyo única** y, donde aplique, **un CTA específico** (no el mismo "Contactanos" en todas).

---

## 2. Mejoras aplicadas (resumen)

| Página | Cambios |
|--------|--------|
| **HeroSection** | Usar `title` / `titleHighlight` cuando se pasan; tildes en badge y stats ("Años", "Cotización", "Números"). |
| **Home** | Tildes en todos los textos; subtítulos más profesionales; "Por qué elegirnos" y proceso con redacción cuidada. |
| **Nosotros** | Tildes; hero con frase más distintiva; secciones con redacción única. |
| **Servicios** | Hero propio (franja oscura con mensaje de confianza); tildes; CTAs específicos. |
| **Proyectos** | Tildes; headline y CTA diferenciados; estadísticas con redacción única. |
| **Blog** | Hero con título y descripción; metadata mejorada; línea de confianza. |
| **Contacto** | Tildes; "Contáctanos"; mensaje de bienvenida único; "Teléfono", "Horario". |
| **Grupo Emprenor** | Hero con título "Grupo Emprenor"; copy que enfatiza multi-división y red corporativa; diferenciado de Nosotros. |
| **Calculadora** | Tildes; headline y subtítulo más profesionales. |

---

## 3. Recomendaciones futuras

- **Fotos reales:** Sustituir imágenes de stock por fotos de obras y equipo cuando se disponga.
- **Testimonios:** Incluir nombre, cargo y empresa (con autorización) en la sección de testimonios del home.
- **Blog:** Añadir fecha de publicación y autor en cada entrada; considerar categorías o filtros.
- **Divisiones:** Revisar páginas por división (arquitectura, ingeniería, etc.) para que cada una tenga un hero y mensaje propios sin repetir el mismo bloque de texto.
