# UD5 · Auditoría de accesibilidad y SEO

- **Alumno/a:** Alexis Domínguez Castro
- **Código de control:** UD5-BCDF
- **URL publicada:** https://alexisIESHNOSM.github.io/ud5-bcdf/
- **Negocio:** Aula Bécquer | Escuela de música en la Macarena, Sevilla
- **Uso de IA:** He usado IA como tutor para entender criterios WCAG y errores de código. No ha realizado las pruebas, las mediciones ni las capturas.

---

## Fase 1 · Auditoría inicial

### 1.1 Análisis automático

Las tres herramientas se han pasado sobre la versión publicada (https://alexisIESHNOSM.github.io/ud5-bcdf/), antes de tocar el código.

| Herramienta | Errores / alertas | Qué detecta | Captura |
|---|---|---|---|
| WAVE | 2 errores, 3 errores de contraste, 5 alertas | Idioma de la página ausente; botón vacío; 3 textos con contraste muy bajo; 4 alertas de texto alternativo redundante; 1 posible encabezado | capturas/wave-original.png |
| axe DevTools | 6 incidencias (1 crítica, 5 graves) | Botón sin nombre accesible (`.btn-icono`); contenido enfocable dentro de `aria-hidden="true"` (`.cta`); 3 contrastes insuficientes (3,46:1 y 3,26:1 dos veces); `<html>` sin `lang` | capturas/axe-original.png |
| Lighthouse (Accesibilidad) | Puntuación: __ / 100 (4 fallos) | Botones sin nombre accesible; `aria-hidden` con descendientes enfocables; contraste insuficiente; `<html>` sin `lang` | capturas/lighthouse-original.png |
| Lighthouse (SEO) | Puntuación: __ / 100 (1 fallo) | Página bloqueada para la indexación | capturas/lighthouse-seo-original.png |

#### Detalle por herramienta

**WAVE**

| Tipo | Elemento | Nº |
|---|---|---|
| Error | Language missing or invalid | 1 |
| Error | Empty button | 1 |
| Error de contraste | Very low contrast | 3 |
| Alerta | Redundant alternative text | 4 |
| Alerta | Possible heading | 1 |

**axe DevTools**

| Gravedad | Regla | Elemento | Dato |
|---|---|---|---|
| Crítica | button-name (4.1.2) | `button.btn-icono` | Botón sin texto, `aria-label` ni `title` |
| Grave | aria-hidden-focus | `div.cta` con `aria-hidden="true"` | Contiene el enlace «Reserva tu clase de prueba», que sigue recibiendo foco con Tab |
| Grave | color-contrast (1.4.3) | `.hero > p` «Aprende a tocar a cualquier edad.» | 3,46:1 (#9585ac sobre #45296e, 18,4 px) |
| Grave | color-contrast (1.4.3) | `p.eslogan` «Music for everyone» | 3,26:1 (#9180a9 sobre #45296e, 18,4 px) |
| Grave | color-contrast (1.4.3) | `span[lang="en"]` dentro del eslogan | 3,26:1 (mismo texto que el anterior) |
| Grave | html-has-lang (3.1.1) | `<html>` | Sin atributo `lang` |

**Lighthouse**

- Accesibilidad, fallos: botones sin nombre accesible; elementos `[aria-hidden="true"]` con descendientes enfocables; colores de primer plano y fondo sin contraste suficiente; `<html>` sin atributo `[lang]`.
- Accesibilidad, elementos "a comprobar manualmente" (10): controles interactivos enfocables con teclado, orden de tabulación lógico, orden visual igual al del DOM, foco no atrapado, foco dirigido al contenido nuevo, landmarks HTML5, contenido fuera de pantalla oculto a tecnologías de apoyo, controles personalizados con etiquetas y con roles ARIA, controles que indican su propósito y estado.
- SEO, fallo: la página está bloqueada para la indexación. Pendiente (manual): validar los datos estructurados.

#### Observaciones

- Las tres herramientas coinciden en tres problemas: botón sin nombre, contraste insuficiente y falta de `lang`. El `aria-hidden` con contenido enfocable lo detectan axe y Lighthouse, pero no WAVE.
- Los tres errores de contraste de axe afectan solo a dos textos distintos: el `<span lang="en">` está dentro de `p.eslogan` y comparte color y fondo. Los tres errores de WAVE hay que cruzarlos con estos en la revisión manual.
- WAVE marca 4 alertas de texto alternativo redundante y 1 posible encabezado. Son alertas, no errores: hay que comprobarlas a mano antes de decidir si son barreras reales o falsos positivos.
- Lighthouse SEO detecta que la página está bloqueada para la indexación (probablemente una etiqueta `noindex`). A confirmar en la revisión de código.

**Qué no detecta ninguna de las tres:**

(completar después de la revisión manual)

### 1.2 Revisión manual (protocolo de 10 pruebas)

| # | Prueba | Resultado | Hallazgos relacionados |
|---|---|---|---|
| 1 | Teclado (Tab, Mayús+Tab, Enter, Espacio, Esc) | | |
| 2 | Foco (visible, en orden, no tapado) | | |
| 3 | Lector de pantalla (encabezados, enlaces, campos) | | |
| 4 | Zoom 200 %, 400 % y 320 px | | |
| 5 | Espaciado de texto (Text Spacing) | | |
| 6 | Contraste (texto, hover, foco, bordes, iconos) | | |
| 7 | Formularios (enviar vacío, etiquetas, autocomplete) | | |
| 8 | Movimiento y tiempo (2 minutos sin tocar) | | |
| 9 | Imágenes (alt correcto o vacío si decorativa) | | |
| 10 | Código (lang, title, meta, encabezados, ARIA) | | |

**Elementos que parecían errores pero están bien (no corregir):**

| Elemento | Por qué parece un error | Por qué es correcto |
|---|---|---|
| | | |

### 1.3 Registro de hallazgos

Prioridad: 1 = nivel A (bloquea el acceso), 2 = nivel AA, 3 = mejora recomendable. (Equivale a las prioridades 1-2-3 de WCAG 1.0.)

| ID | Ubicación | Descripción | Criterio WCAG (nº y nombre) | Nivel | Principio | Detectado por | Evidencia | Quién se ve afectado | Prioridad |
|---|---|---|---|---|---|---|---|---|---|
| H01 | | | | | | | capturas/h01.png | | |
| H02 | | | | | | | capturas/h02.png | | |
| H03 | | | | | | | capturas/h03.png | | |

### 1.4 Reflexión (máx. 10 líneas)

- Hallazgos totales:
- Detectados por herramientas automáticas:
- Porcentaje:

(Texto: qué tipo de barreras se escaparon a las herramientas y por qué.)

---

## Fase 2 · Correcciones

### 2.1 Tabla de commits

| ID | Commit | Qué se cambió |
|---|---|---|
| H01 | `fix(H01): ... (x.x.x)` | |
| H02 | `fix(H02): ... (x.x.x)` | |

### 2.2 Las 3 correcciones más importantes

#### Corrección 1 (HXX)

**Antes:**

```html

```

**Después:**

```html

```

**Por qué esta solución:**

#### Corrección 2 (HXX)

**Antes:**

```html

```

**Después:**

```html

```

**Por qué esta solución:**

#### Corrección 3 (HXX)

**Antes:**

```html

```

**Después:**

```html

```

**Por qué esta solución:**

---

## Fase 3 · Verificación

### 3.1 Test externos sobre la versión publicada

| Herramienta | Resultado inicial | Resultado final | Captura |
|---|---|---|---|
| WAVE | | | |
| axe DevTools | | | |
| Lighthouse (Accesibilidad) | | | |
| Validador HTML del W3C | | | |
| PageSpeed Insights | | | |

**Alertas restantes y por qué no son un fallo:**

### 3.2 Matriz de compatibilidad

| Navegador / tecnología | Dispositivo | Teclado | Lector de pantalla | Zoom 200 % | Observaciones |
|---|---|---|---|---|---|
| Chrome | Escritorio | | | | |
| Firefox | Escritorio | | | | |
| Edge o Safari | Escritorio | | — | | |
| Navegador móvil o emulación | Móvil 360 px | — | | | |

---

## Fase 4 · Visibilidad en buscadores

### 4.1 Lighthouse SEO

| Antes | Después | Captura |
|---|---|---|
| | 100 | |

### 4.2 Búsqueda local objetivo

- **Búsqueda elegida:**
- **Justificación:**
- **Title:**
- **Meta description:**
- **h1:**

### 4.3 Datos estructurados (JSON-LD)

```json

```

Validado con: (prueba de resultados enriquecidos de Google / validator.schema.org). Captura:

### 4.4 robots.txt, sitemap.xml y Open Graph

- robots.txt:
- sitemap.xml:
- Etiquetas Open Graph:
- Nota: en GitHub Pages como proyecto el robots.txt no tiene efecto real, porque los buscadores solo lo leen en la raíz del dominio.

### 4.5 Tabla de solapamiento accesibilidad + SEO

| # | Cambio realizado | Efecto en accesibilidad | Efecto en SEO |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

---

## Fase 5 · Vídeo

- **Enlace (Drive, compartido con el profesorado):**
- Guion resumido:
  1. Teclado: original vs. corregida (2 barreras)
  2. Lector de pantalla (2 barreras)
  3. Barrera que ninguna herramienta detectó y cómo la encontré
  4. A quién afectaba la barrera más grave y qué cambia ahora
