# UD5 · Auditoría de accesibilidad y SEO

- **Alumno/a:** Alexis Domínguez Castro
- **Código de control:** UD5-BCDF
- **URL publicada:** https://alexisIESHNOSM.github.io/ud5-bcdf/
- **Negocio:** Aula Bécquer | Escuela de música en la Macarena, Sevilla
- **Uso de IA:** He usado IA como tutor para entender criterios WCAG y errores de código. No ha realizado las pruebas, las mediciones ni las capturas.

---

## Fase 1 · Auditoría inicial

### 1.1 Análisis automático

Las tres herramientas se pasaron sobre la versión original publicada (https://alexisIESHNOSM.github.io/ud5-bcdf/), antes de tocar el código.

| Herramienta | Resultado | Qué detecta | Captura |
|---|---|---|---|
| WAVE | 2 errores, 3 errores de contraste, 5 alertas | Idioma ausente; botón vacío; 3 contrastes muy bajos; 4 alertas de alt redundante; 1 posible encabezado | capturas/wave-original.png |
| axe DevTools | 6 incidencias (1 crítica, 5 graves) | Botón sin nombre; contenido enfocable dentro de `aria-hidden`; 3 nodos con contraste insuficiente; `<html>` sin `lang` | capturas/axe-original.png |
| Lighthouse (Accesibilidad) | **85 / 100** | Botón sin nombre; `aria-hidden` con descendiente enfocable; contraste; `lang` | capturas/lighthouse-original.png |
| Lighthouse (SEO) | **63 / 100** | Página bloqueada para la indexación | capturas/lighthouse-original.png (misma captura) |

#### Qué ha encontrado cada herramienta

- Las tres herramientas coinciden en el botón sin nombre, el contraste y la falta de `lang`. El `aria-hidden` con contenido enfocable lo detectan axe y Lighthouse, pero no WAVE.
- Los tres contrastes de axe son dos textos distintos (el `<span>` está dentro del eslogan). WAVE cuenta además las comillas «» como un tercer elemento, con 3,46:1 porque no tiene en cuenta la opacidad del eslogan.
- WAVE marca cuatro alertas de alt redundante: son las miniaturas de la tabla de precios, cuyo `alt` repite el nombre de la fila. Es una alerta, no incumple ningún criterio.
- WAVE marca un «posible encabezado»: en la captura el icono aparece sobre el eslogan «Music for everyone», que es una frase publicitaria y no un título. Falso positivo.

**Qué no detecta ninguna de las tres:**

Ninguna detectó H01 (menú «Servicios» no operable con teclado), H03 (falta de `autocomplete`), H04 (reflow al 400 % y a 320 px), H05 (texto cortado con el espaciado del criterio 1.4.12), H06 (formulario que se vacía solo), H10 (`alt` que no describe la imagen) ni H11 (títulos de tarjetas que no son encabezados). Sí detectaron H02, H07, H08 y H09, que son fallos visibles en el código sin necesidad de interactuar con la página: un atributo que falta, un nombre vacío o un cálculo de color.

### 1.2 Revisión manual (protocolo de 10 pruebas)

| # | Prueba | Resultado | Hallazgos relacionados |
|---|---|---|---|
| 1 | Teclado (Tab, Mayús+Tab, Enter, Espacio, Esc) | El menú «Servicios ▾» no recibe foco y su submenú es inalcanzable con teclado. La sección «Oferta del mes» no recibe foco, lo cual es correcto (solo contiene una imagen). | H01 |
| 2 | Foco (visible, en orden, no tapado) | Contorno de foco visible y orden coherente. Sin elementos tapados por la cabecera fija. Sin hallazgos. | — |
| 3 | Lector de pantalla (NVDA) | La lupa se anuncia sin nombre. La imagen de la oferta se anuncia como «Fachada de nuestro local» pero contiene una oferta en texto. La CTA y el botón «Pausar opiniones» se anuncian correctamente. Listas de enlaces y campos sin problemas. Encabezados: los títulos de las tarjetas de «Servicios» no son encabezados (son `div`) y no aparecen en la lista de encabezados de NVDA (NVDA+F7). | H07, H10, H11 |
| 4 | Zoom 200 %, 400 % y 320 px | Al 400 % hay scroll horizontal y el contenido no se reorganiza en una columna. A 320 px se pierde contenido a la derecha. 200 %: también aparece scroll horizontal, porque el ancho mínimo de 1100 px no cabe en la ventana ampliada. | H04 |
| 5 | Espaciado de texto (Text Spacing) | En «Servicios», el texto de las tarjetas no cabe en la caja y se corta. | H05 |
| 6 | Contraste | Medido con WebAIM: 3,46:1 y 3,26:1 en la portada, sobre #45296e (mínimo 4,5:1). Resto de la página (pie, hover, foco, bordes de campos, iconos, mensajes de error, nota legal): sin más fallos; todos superan 4,5:1 (3:1 en bordes) o están compensados, como el foco, que lleva un anillo oscuro. | H09 |
| 7 | Formularios | Nombre, correo y teléfono sin `autocomplete`. Envío vacío: se muestran mensajes de error en texto, se marca el primer campo inválido y el foco va a él; correcto. | H03 |
| 8 | Movimiento y tiempo (2 min sin tocar) | El formulario se vacía solo, sin aviso. Tiempo medido: 90 s. El carrusel de opiniones se mueve, pero tiene botón de pausa. | H06 |
| 9 | Imágenes | La imagen de «Oferta del mes» tiene un `alt` que no describe su contenido. El resto de imágenes no presenta fallos. | H10 |
| 10 | Código | `<html>` sin `lang` (H08), `aria-hidden` sobre contenido enfocable (H02) y `noindex, nofollow` (SEO-01). Sin atributos ARIA inventados ni `aria-label` que difieran del texto visible. | H02, H08, SEO-01 |

**Elementos que parecían errores pero están bien (no corregir):**

| Elemento | Por qué parece un error | Por qué es correcto |
|---|---|---|
| Sección «Oferta del mes» (foco) | Tab no se detiene en ella | Solo contiene una imagen informativa; no es interactiva y no debe recibir foco |
| `autocomplete` del input del boletín | Parecía que ningún campo lo tenía | Ese campo sí lleva `autocomplete="email"` |
| `<span lang="en">` en «Music for everyone» | NVDA avisa de que el idioma no es compatible | Es el marcado correcto de un cambio de idioma (3.1.2). El aviso depende de que el sintetizador tenga voz inglesa; lo que falla es su contraste (H09) |
| Botón «Pausar opiniones» | NVDA lee «pulsado / no pulsado» y el texto cambia a «Reanudar» | Es un `<button>` nativo con nombre, rol y estado (`aria-pressed`) y permite pausar el carrusel (2.2.2) |
| 4 alertas de WAVE «Redundant alternative text» | Parecen un fallo de texto alternativo | Son las miniaturas de la tabla de precios; el `alt` repite el nombre de la fila pero no incumple ningún criterio |
| Alerta de WAVE «Possible heading» | Parece un encabezado mal marcado | Está sobre el eslogan «Music for everyone», que es una frase y no un título |
| Imagen separadora con `alt=""` | Parece una imagen sin texto alternativo | Es decorativa: el `alt` vacío es lo correcto |
| Tabla de precios con scroll horizontal | Aparece una barra de desplazamiento | Está en una región con nombre y `tabindex="0"`, accesible con teclado |

### 1.3 Registro de hallazgos

Prioridad: 1 = nivel A (bloquea el acceso), 2 = nivel AA, 3 = mejora recomendable. (Equivale a las prioridades 1-2-3 de WCAG 1.0.)

| ID | Ubicación | Descripción | Criterio WCAG (nº y nombre) | Nivel | Principio | Detectado por | Evidencia | Quién se ve afectado | Prioridad |
|---|---|---|---|---|---|---|---|---|---|
| H01 | Menú principal, «Servicios ▾» | Es un `<span>` no enfocable y el submenú solo aparece con `:hover`; no se puede abrir ni recorrer con teclado | 2.1.1 Teclado | A | Operable | Revisión manual (teclado) | capturas/h01.png | Usuarios solo de teclado, de lector de pantalla y de control por voz; personas con movilidad reducida | 1 |
| H02 | Portada, botón «Reserva tu clase de prueba» | Está dentro de un `div` con `aria-hidden="true"`: contenido enfocable oculto a las tecnologías de apoyo. NVDA lo anuncia al tabular; el fallo se documenta por código y herramientas | 4.1.2 Nombre, función, valor | A | Robusto | axe + Lighthouse | capturas/axe-original.png, capturas/h02.png | Usuarios de lector de pantalla | 1 |
| H03 | Formulario de contacto, campos nombre, correo y teléfono | Sin atributo `autocomplete` | 1.3.5 Identificar el propósito de la entrada | AA | Perceptible | Revisión manual | capturas/h03.png | Personas con discapacidad motora o cognitiva, dislexia o ayudas de escritura | 2 |
| H04 | Toda la página (`body { min-width: 1100px }`) | Al 400 % hay scroll horizontal y a 320 px se pierde contenido | 1.4.10 Reajuste (Reflow) | AA | Perceptible | Revisión manual (zoom 400 % y 320 px) | capturas/h04.png, h04b.png | Personas con baja visión que amplían y usuarios de móvil | 2 |
| H05 | Sección «Servicios», tarjetas (`height: 235px; overflow: hidden`) | Con el espaciado de texto del criterio aplicado, el texto se corta | 1.4.12 Espaciado del texto | AA | Perceptible | Revisión manual (Text Spacing) | capturas/h05.png | Personas con baja visión, dislexia o discapacidad cognitiva | 2 |
| H06 | Formulario de contacto (`setInterval`, js/main.js) | El formulario se vacía automáticamente cada 90 000 ms (90 s) sin aviso ni opción de ajustarlo | 2.2.1 Tiempo ajustable | A | Operable | Revisión manual (2 min sin tocar) | capturas/h06.png, h06b.png | Personas que tardan más en escribir: movilidad reducida, discapacidad cognitiva, baja visión | 1 |
| H07 | Cabecera, botón de la lupa (`.btn-icono`) | Botón solo con icono, sin texto, `aria-label` ni `title`; NVDA no anuncia ningún nombre | 4.1.2 Nombre, función, valor | A | Robusto | WAVE + axe + Lighthouse + NVDA | capturas/axe-original.png, capturas/h07.png | Usuarios de lector de pantalla y de control por voz | 1 |
| H08 | `<html>` | Sin atributo `lang` | 3.1.1 Idioma de la página | A | Comprensible | WAVE + axe + Lighthouse | capturas/axe-original.png | Usuarios de lector de pantalla y de traductores automáticos | 1 |
| H09 | Portada, «Aprende a tocar a cualquier edad» y «Music for everyone» | Texto claro sobre fondo morado: 3,46:1 (#9585ac) y 3,26:1 (#9180a9) sobre #45296e; mínimo 4,5:1. Texto de 18,4 px, no es texto grande | 1.4.3 Contraste (mínimo) | AA | Perceptible | WAVE + axe + Lighthouse + medición manual (WebAIM) | capturas/h09.png, h09b.png | Personas con baja visión, daltonismo o que usan la pantalla al sol | 2 |
| H10 | Sección «Oferta del mes», imagen | El `alt` («Fachada de nuestro local») no describe el contenido, que es una oferta en texto («-20 % en clase de prueba, solo durante marzo, código AULA20») | 1.1.1 Contenido no textual | A | Perceptible | Revisión manual (NVDA) | capturas/h10.png | Usuarios de lector de pantalla y con baja visión | 1 |
| H11 | Sección «Servicios», títulos de las 4 tarjetas | Están marcados como `div.titulo-tarjeta` en lugar de encabezados; no aparecen al navegar por encabezados | 1.3.1 Información y relaciones | A | Perceptible | Revisión manual (código + lector NVDA) | capturas/h11.png | Usuarios de lector de pantalla que navegan por encabezados | 1 |

**Hallazgo SEO (fuera de WCAG, se tratará en la fase 4):**

| ID | Ubicación | Descripción | Detectado por | Evidencia |
|---|---|---|---|---|
| SEO-01 | `<head>`, `<meta name="robots" content="noindex, nofollow">` | La página está bloqueada para la indexación | Lighthouse SEO + revisión de código | capturas/lighthouse-original.png |

### 1.4 Reflexión (máx. 10 líneas)

De los 11 hallazgos de accesibilidad, las herramientas automáticas detectaron 4 (H02, H07, H08 y H09): un **36,4 %**. Detectan lo que está escrito en el código: un atributo ausente, un botón sin nombre o un ratio de color. Se escaparon las barreras que dependen de usar la página, como el menú que solo funciona con ratón (H01) o el formulario que se vacía solo (H06). También las que dependen de cambiar el zoom o el espaciado (H04, H05), de entender para qué sirve un campo (H03) y de interpretar el significado: la imagen de la oferta tiene `alt`, pero es falso (H10), y los títulos de las tarjetas no son encabezados (H11). Además, WAVE señaló un «posible encabezado» que resultó ser un falso positivo. Por eso hay que combinar análisis automático con teclado, lector de pantalla, zoom y revisión del código.

---

## Fase 2 · Correcciones

Sigue este orden y haz **un commit por hallazgo**. No toques los elementos de la tabla de «parecían errores pero están bien».

### 2.1 Tabla de commits

| ID | Commit | Qué se cambió |
|---|---|---|
| H01 | `fix(H01): ... (2.1.1)` | |
| H02 | `fix(H02): ... (4.1.2)` | |
| H03 | `fix(H03): ... (1.3.5)` | |
| H04 | `fix(H04): ... (1.4.10)` | |
| H05 | `fix(H05): ... (1.4.12)` | |
| H06 | `fix(H06): ... (2.2.1)` | |
| H07 | `fix(H07): ... (4.1.2)` | |
| H08 | `fix(H08): ... (3.1.1)` | |
| H09 | `fix(H09): ... (1.4.3)` | |
| H10 | `fix(H10): ... (1.1.1)` | |
| H11 | `fix(H11): ... (1.3.1)` | |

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
