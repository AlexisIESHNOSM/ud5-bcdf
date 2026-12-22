# UD5 · Auditoría de accesibilidad y SEO

- **Alumno/a:** Alexis Domínguez Castro
- **Código de control:** UD5-BCDF
- **URL publicada:** https://alexisieshnosm.github.io/ud5-bcdf/
- **Negocio:** Aula Bécquer | Escuela de música en la Macarena, Sevilla
- **Uso de IA:** He usado IA como tutor para entender criterios WCAG y errores de código. No ha realizado las pruebas, las mediciones ni las capturas.

---

## Fase 1 · Auditoría inicial

### 1.1 Análisis automático

Las tres herramientas se pasaron sobre la versión original publicada (https://alexisieshnosm.github.io/ud5-bcdf/), antes de tocar el código.

| Herramienta | Resultado | Qué detecta | Captura |
|---|---|---|---|
| WAVE | 2 errores, 3 errores de contraste, 5 alertas | Idioma ausente; botón vacío; 3 contrastes muy bajos; 4 alertas de alt redundante; 1 posible encabezado | capturas/wave-original.png |
| axe DevTools | 6 incidencias (1 crítica, 5 graves) | Botón sin nombre; contenido enfocable dentro de `aria-hidden`; 3 nodos con contraste insuficiente; `<html>` sin `lang` | capturas/axe-original.png |
| Lighthouse (Accesibilidad) | **85 / 100** | Botón sin nombre; `aria-hidden` con descendiente enfocable; contraste; `lang` | capturas/lighthouse-original.png |
| Lighthouse (SEO) | **63 / 100** | Página bloqueada para la indexación | capturas/lighthouse-original.png (misma captura) |

#### Qué ha encontrado cada herramienta

- Las tres herramientas coinciden en el botón sin nombre, el contraste y la falta de `lang`. El `aria-hidden` con contenido enfocable lo detectan axe y Lighthouse, pero no WAVE.
- Los tres contrastes de axe son dos textos distintos (el `<span>` está dentro del eslogan). WAVE cuenta además las comillas «» como un tercer elemento, con 3,46:1 porque no tiene en cuenta la opacidad del eslogan.
- WAVE marca cuatro alertas de texto alternativo redundante. Es una alerta, no un error, y no incumple ningún criterio de WCAG. En el análisis final ya no aparecen.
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
| 4 alertas de WAVE «Redundant alternative text» | Parecen un fallo de texto alternativo | Son alertas, no errores, y no incumplen ningún criterio de WCAG. En el análisis final de WAVE ya no aparecen |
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
| H06 | Formulario de contacto (`setInterval`, js/main.js) | El formulario se vacía automáticamente cada 90 000 ms (90 s) sin aviso ni opción de ajustarlo | 2.2.1 Tiempo ajustable | A | Operable | Revisión manual (2 min sin tocar) | capturas/h06.png, capturas/h06b.png | Personas que tardan más en escribir: movilidad reducida, discapacidad cognitiva, baja visión | 1 |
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

Cada hallazgo se ha corregido con su propio commit, trabajando sobre la web de la raíz del repositorio (`original/` no se ha modificado). No se han tocado los elementos que estaban bien: la imagen de «Oferta del mes» sin foco, el `autocomplete` del boletín, el `lang="en"` del eslogan, el botón «Pausar opiniones», los `alt` de la tabla, la imagen separadora y la tabla con scroll. Además hay un commit de formato (`style:`) que ordena el HTML, el CSS y el JS sin cambiar su comportamiento.

### 2.1 Tabla de commits

| ID | Commit | Qué se cambió |
|---|---|---|
| H08 | `fix(H08): idioma del documento declarado (3.1.1)` | Añadido `lang="es"` a `<html>` |
| H07 | `fix(H07): nombre accesible en el botón de búsqueda (4.1.2)` | Añadido `aria-label="Buscar"` al botón de la lupa |
| H02 | `fix(H02): CTA visible para tecnologías de apoyo (4.1.2)` | Eliminado `aria-hidden="true"` del contenedor de la CTA |
| H03 | `fix(H03): autocomplete en nombre, correo y teléfono (1.3.5)` | Añadido `autocomplete="name"`, `"email"` y `"tel"` a los tres campos |
| H10 | `fix(H10): alt que describe la oferta (1.1.1)` | El `alt` pasa a recoger el texto de la imagen: «-20 % en clase de prueba. Solo durante marzo. Código: AULA20» |
| H11 | `fix(H11): títulos de tarjeta como encabezados (1.3.1)` | Los cuatro `div.titulo-tarjeta` pasan a `h3.titulo-tarjeta` |
| H09 | `fix(H09): contraste suficiente en los textos de la portada (1.4.3)` | Eliminada la regla `.hero p { color: #9585ac }`; el texto vuelve a ser blanco sobre #45296e (11,7:1; 10,7:1 en el eslogan con su opacidad) |
| H06 | `fix(H06): eliminado el reinicio automático del formulario (2.2.1)` | Eliminado el `setInterval` que vaciaba el formulario cada 90 s |
| H05 | `fix(H05): tarjetas que crecen con el contenido (1.4.12)` | En `.tarjeta`, `height: 235px; overflow: hidden` pasa a `min-height: 235px` |
| H04 | `fix(H04): contenido reajustable sin scroll horizontal (1.4.10)` | Eliminados `min-width: 1100px` del `body` y las reglas que forzaban 4 y 3 columnas en `.rejilla` y `.pie`; además, en pantallas estrechas o de poca altura la cabecera deja de ser fija (`position: static`), porque al 400 % tapaba el contenido |
| H01 | `fix(H01): menú Servicios operable con teclado (2.1.1)` | El `<span>` pasa a `<button>` con `aria-expanded` y `aria-controls`; añadidos el CSS y el JS que abren y cierran el submenú con teclado |
| HTML | `fix(html): output del presupuesto fuera del label para validar en el W3C` | El `<output>` del presupuesto pasa de estar dentro del `<label>` a ir a su lado, en un `<div>`, porque HTML no admite un `<output>` dentro de un `<label for>`. Es un error de validez, no una barrera de accesibilidad |

### 2.2 Las 3 correcciones más importantes

#### Corrección 1 (H01): menú «Servicios» operable con teclado

**Antes:**

```html
<li class="con-sub hover-only"><span class="falso-enlace">Servicios ▾</span><ul class="submenu">...</ul></li>
```

```css
.hover-only .submenu { display: none; }
.hover-only:hover .submenu { display: block; }
```

**Después:**

```html
<li class="con-sub hover-only">
  <button type="button" class="btn-sub" aria-expanded="false" aria-controls="submenu">Servicios ▾</button>
  <ul class="submenu" id="submenu">...</ul>
</li>
```

```css
.con-sub.abierto .submenu { display: block; }
```

```js
(function () {
  var li = document.querySelector('.con-sub'),
    b = li.querySelector('.btn-sub');
  b.addEventListener('click', function () {
    var o = li.classList.toggle('abierto');
    b.setAttribute('aria-expanded', String(o));
  });
  li.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      li.classList.remove('abierto');
      b.setAttribute('aria-expanded', 'false');
      b.focus();
    }
  });
})();
```

**Por qué esta solución:** he elegido sustituir el `<span>` por un `<button>` nativo porque es el elemento que ya recibe foco con Tab y se activa con Enter y Espacio, sin tener que programar nada de eso. Descarté dejar el `<span>` y añadirle `role="button"` y `tabindex="0"`, porque sería usar ARIA para imitar un botón, y la primera regla de ARIA dice que, si existe un elemento nativo, hay que usarlo. Añadí `aria-expanded` y `aria-controls` porque el HTML no puede decir por sí solo si el menú está abierto ni qué controla. Mantuve el efecto `:hover` para no cambiar el diseño ni el uso con ratón, y programé Esc para cerrar el menú y devolver el foco al botón, de modo que con teclado se pueda salir de él.

#### Corrección 2 (H06): formulario que se vaciaba solo

**Antes:**

```js
setInterval(function () {
  var f = document.querySelector('.formulario');
  if (f) f.reset();
}, 90000);
```

**Después:**

```js
// (código eliminado)
```

**Por qué esta solución:** he elegido eliminar el temporizador en lugar de avisar o ampliar el tiempo porque no aportaba nada al negocio: solo borraba lo escrito cada 90 s sin avisar. Las otras opciones del criterio 2.2.1 (permitir ajustarlo o ampliarlo con un aviso y un botón) habrían añadido código y nuevos puntos donde fallar solo para mantener una función que nadie necesita. Quitarlo resuelve el problema por completo y no afecta al resto del formulario.

#### Corrección 3 (H11): títulos de las tarjetas como encabezados

**Antes:**

```html
<li class="tarjeta"><div class="titulo-tarjeta">Grabación en estudio</div> ... </li>
```

**Después:**

```html
<li class="tarjeta"><h3 class="titulo-tarjeta">Grabación en estudio</h3> ... </li>
```

**Por qué esta solución:** he elegido `h3` porque es el elemento HTML nativo para un título de tercer nivel, y así quien navega por encabezados con lector de pantalla encuentra los cuatro títulos. Descarté dejar el `div` y añadirle `role="heading"` y `aria-level="3"`, porque es ARIA donde ya existe un elemento nativo. El `h3` encaja en la jerarquía de la página (`h1` en la portada, `h2` en «Servicios» y `h3` en cada tarjeta) sin saltarse niveles. Comprobé en el CSS que la regla de estilo de los títulos ya incluía `.tarjeta h3`, así que el aspecto visual no cambia.

---

## Fase 3 · Verificación

### 3.1 Test externos sobre la versión publicada

Todos los análisis se han repetido sobre la versión corregida publicada en https://alexisieshnosm.github.io/ud5-bcdf/.

| Herramienta | Resultado inicial | Resultado final | Captura |
|---|---|---|---|
| WAVE | 2 errores, 3 errores de contraste, 5 alertas | **0 errores, 0 errores de contraste, 1 alerta** (AIM Score 10/10) | capturas/wave-final.png |
| axe DevTools | 6 incidencias (1 crítica, 5 graves) | **0 incidencias** | capturas/axe-final.png |
| Lighthouse (Accesibilidad) | 85 / 100 | **100 / 100** | capturas/lighthouse-final.png |
| Lighthouse (SEO) | 63 / 100 | **100 / 100** (tras la fase 4) | capturas/lighthouse-seo-final.png |
| PageSpeed Insights (móvil) | — | Rendimiento 100, Accesibilidad 100, Prácticas recomendadas 100, SEO 63 (resultado de la medición anterior a la corrección SEO) | capturas/pagespeed-final.png |
| Validador HTML del W3C (Nu Html Checker) | **1 error** (`<output>` dentro de `<label>`, línea 263) | **0 errores** | capturas/w3c-inicial.png, capturas/w3c-final.png |

**Alertas restantes y por qué no son un fallo:**

- **Validador HTML:** validator.w3.org y validator.nu devolvían «503» y «502» el día de la verificación, así que se usó validator.unl.edu, una instancia del Nu Html Checker alojada por la Universidad de Nebraska–Lincoln. El error detectado (`<output>` dentro de un `<label for>`) no es una barrera de accesibilidad, solo un error de validez, y se corrigió con el commit `fix(html)` de la tabla 2.1.

- **WAVE, «Possible heading» (1 alerta):** el icono aparece sobre el eslogan «Music for everyone». Es una frase publicitaria dentro de un párrafo, no un título, así que no debe ser un encabezado. Es un falso positivo.
- **Lighthouse y PageSpeed, SEO:** la página mantenía inicialmente `<meta name="robots" content="noindex, nofollow">`, que bloqueaba la indexación. Se ha eliminado durante la fase 4 y se ha vuelto a comprobar Lighthouse.
- **axe DevTools:** se ejecutó con el conjunto de reglas WCAG 2.1 AA porque la versión gratuita no permite seleccionar 2.2. Los criterios nuevos de WCAG 2.2 (2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7 y 3.3.8) se comprueban a mano en el protocolo manual.
- **PageSpeed, «No hay datos» de usuarios reales:** es normal en una web nueva y con poco tráfico, no depende del código.

#### Repetición del protocolo manual sobre la web corregida

Las diez pruebas de la fase 1 se han repetido sobre la versión publicada, y no se ha encontrado ninguna barrera.

| # | Prueba | Resultado tras las correcciones | Hallazgo resuelto |
|---|---|---|---|
| 1 | Teclado | El menú «Servicios» recibe foco con Tab, se abre con Enter o Espacio, se recorren sus cuatro enlaces y se cierra con Esc | H01 |
| 2 | Foco | Contorno visible en todos los elementos y orden coherente; la cabecera no tapa el foco | — |
| 3 | Lector de pantalla (NVDA) | La lupa se anuncia como «Buscar», la imagen de la oferta con su texto y los títulos de las tarjetas aparecen en la lista de encabezados | H02, H07, H10, H11 |
| 4 | Zoom 200 %, 400 % y 320 px | Sin scroll horizontal y sin pérdida de contenido; la cabecera no tapa el contenido | H04 |
| 5 | Espaciado de texto | El texto de las tarjetas de «Servicios» cabe y no se corta | H05 |
| 6 | Contraste | Los textos de la portada son blancos sobre #45296e (11,7:1) | H09 |
| 7 | Formularios | Nombre, correo y teléfono se autorrellenan; el envío vacío muestra errores en texto | H03 |
| 8 | Movimiento y tiempo | El formulario conserva lo escrito sin límite de tiempo; el carrusel de opiniones se puede pausar | H06 |
| 9 | Imágenes | Los `alt` describen lo que muestran y la imagen decorativa mantiene `alt=""` | H10 |
| 10 | Código | `<html lang="es">`, encabezados `h1` › `h2` › `h3` sin saltos y sin `aria-hidden` sobre contenido enfocable | H02, H08, H11 |

### 3.2 Matriz de compatibilidad

| Navegador / tecnología | Dispositivo | Teclado | Lector de pantalla | Zoom 200 % | Observaciones |
|---|---|---|---|---|---|
| Chrome | Escritorio | OK | NVDA: OK | OK | Protocolo manual completo sin incidencias: menú «Servicios» operable, formulario sin reinicio y cabecera sin tapar el contenido al 400 % |
| Firefox | Escritorio | OK | NVDA: OK | OK | Protocolo manual repetido sin incidencias: menú «Servicios» operable con Enter y Esc, formulario sin reinicio, lupa anunciada como «Buscar» y títulos de las tarjetas en la lista de encabezados |
| Edge o Safari | Escritorio | OK | — | OK | Edge. Sin incidencias: menú «Servicios» operable con Enter y Esc, formulario que conserva lo escrito y cabecera sin tapar el contenido al 400 % |
| Navegador móvil o emulación | Móvil 360 px | — | NVDA: OK (emulación en escritorio); TalkBack y VoiceOver no probados | OK | Emulación de Chrome. Sin scroll horizontal en la página; menú y formulario utilizables. La tabla de precios se desplaza horizontalmente dentro de su propia región (excepción de tablas de datos del criterio 1.4.10) y es operable con teclado |

---

## Fase 4 · Visibilidad en buscadores

### 4.1 Lighthouse SEO

| Antes | Después | Captura |
|---|---|---|
| 63 / 100 | **100 / 100** | capturas/lighthouse-seo-final.png |

La puntuación inicial era de 63/100 porque la página tenía la etiqueta `noindex, nofollow`, que impedía que los buscadores indexaran la página. Para solucionarlo, eliminé esa etiqueta y añadí los elementos básicos de SEO, cada uno en su commit:

- Eliminación de `noindex, nofollow` (`fix(SEO-01)`).
- `title`, `meta description` y `h1` orientados a la búsqueda elegida (4.2).
- `canonical` y etiquetas Open Graph (4.4).
- Datos estructurados JSON-LD de tipo `LocalBusiness` (4.3).
- `robots.txt` y `sitemap.xml` en la raíz (4.4). un título descriptivo, una meta description, una URL canónica y etiquetas Open Graph. También incorporé los datos estructurados y los archivos `robots.txt` y `sitemap.xml`.

### 4.2 Búsqueda local objetivo

- **Búsqueda elegida:** clases de música en la Macarena, Sevilla.
- **Justificación:** es una búsqueda local que combina el servicio principal del negocio (clases de música) con su ubicación (la Macarena, Sevilla). Permite orientar la página a personas que buscan una escuela de música en esa zona.
- **Title:** `Clases de música en la Macarena, Sevilla | Aula Bécquer`
- **Meta description:** `Escuela de música en la Macarena (Sevilla): clases de guitarra, piano y música para bebés, y grabación en estudio. Reserva tu clase de prueba.`
- **h1:** `Aula Bécquer: clases de música en la Macarena, Sevilla`

### 4.3 Datos estructurados (JSON-LD)

He añadido datos estructurados en formato JSON-LD dentro del `<head>` de la página. He utilizado el tipo `LocalBusiness`, reconocido por Schema.org, para describir el negocio, su dirección, teléfono, página web y horario de apertura.

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://alexisieshnosm.github.io/ud5-bcdf/#negocio",
  "name": "Aula Bécquer",
  "description": "Escuela de música en la Macarena, Sevilla. Clases de guitarra, piano y música para bebés, y grabación en estudio.",
  "url": "https://alexisieshnosm.github.io/ud5-bcdf/",
  "telephone": "+34954529412",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle Castilla, 77",
    "addressLocality": "Sevilla",
    "addressRegion": "Andalucía",
    "addressCountry": "ES"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:30",
      "closes": "14:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "17:30",
      "closes": "20:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ]
}
```

- **Validado con:** validator.schema.org.
- **Resultado:** **0 errores**.
- **Captura:** `capturas/jsonld-validacion.png`.

### 4.4 robots.txt, sitemap.xml y Open Graph

- **robots.txt:** creado en la raíz del proyecto. Contiene las directivas `User-agent: *` y `Allow: /`, además de la dirección del sitemap mediante la línea `Sitemap: https://alexisieshnosm.github.io/ud5-bcdf/sitemap.xml`.
- **sitemap.xml:** creado en la raíz del proyecto. Incluye la URL pública de la página mediante la etiqueta `<loc>`, para facilitar que los buscadores descubran la dirección.
- **Etiquetas Open Graph:** añadidas en el `<head>` para controlar cómo se presenta la página cuando se comparte en redes sociales. Se han incluido `og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url` y `og:image`.
- **Nota:** como la web está publicada en GitHub Pages dentro de un subdirectorio (`/ud5-bcdf/`), el `robots.txt` no tiene efecto real, porque los buscadores solo lo leen en la raíz del dominio. Se ha creado igualmente para aprender a hacerlo.

### 4.5 Tabla de solapamiento accesibilidad + SEO

| # | Cambio realizado | Efecto en accesibilidad | Efecto en SEO |
|---|---|---|---|
| 1 | Añadir `lang="es"` al elemento `<html>` | Permite que los lectores de pantalla identifiquen correctamente el idioma de la página y pronuncien el contenido. | Ayuda a identificar el idioma principal del contenido. |
| 2 | Convertir los títulos de las tarjetas de servicios en encabezados `<h3>` | Mejora la estructura semántica y permite navegar por los títulos con un lector de pantalla. | Organiza el contenido en una jerarquía clara y facilita que los buscadores comprendan sus secciones. |
| 3 | Mejorar el texto alternativo de la imagen de la oferta | Permite que las personas que no pueden ver la imagen conozcan la información que contiene. | Aporta contexto sobre la imagen y ayuda a los buscadores a interpretar su contenido. |
| 4 | Eliminar el ancho mínimo de 1100 px y adaptar la rejilla a pantallas pequeñas | Permite consultar la página con zoom y en dispositivos estrechos sin perder contenido ni necesitar desplazamiento horizontal general. | Mejora la experiencia de uso en móviles, importante para la usabilidad de la página. |
| 5 | Añadir un título y una meta description descriptivos | Facilita que el título y el resumen de la página comuniquen claramente su contenido antes de entrar en ella. | Ayuda a los buscadores a comprender la temática de la página y puede mejorar la presentación del resultado de búsqueda. |

---

## Fase 5 · Vídeo

- **Enlace (Drive, compartido con el profesorado):** pendiente de añadir.
- **Duración:** pendiente (objetivo: 2 o 3 minutos).
- **Se ve en pantalla:** la URL de la web y el pie con el código UD5-BCDF.

### Guion y barreras elegidas

| Punto | Qué se muestra | Barrera(s) | Criterio |
|---|---|---|---|
| 1. Teclado, original y corregida | Tab por el menú y por el formulario | H01 (menú «Servicios») y H06 (formulario que se vacía solo) | 2.1.1 y 2.2.1 |
| 2. Lector de pantalla, original y corregida | NVDA con el Visor de voz: botón de la lupa y lista de encabezados | H07 (lupa sin nombre) y H11 (títulos que no eran encabezados) | 4.1.2 y 1.3.1 |
| 3. Barrera que ninguna herramienta detectó | Imagen de «Oferta del mes» con NVDA y DevTools | H10 (`alt` que no describe la imagen) | 1.1.1 |
| 4. Cierre | La barrera más grave y a quién afectaba | H01 (menú «Servicios») | 2.1.1 |
