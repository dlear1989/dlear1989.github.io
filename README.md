# Daniel Lear — versión de prueba

Web académica estática, en inglés, preparada para GitHub Pages. No necesita instalaciones, compilación ni servicios de pago.

## Verla en tu ordenador

Abre `index.html` con tu navegador. Toda la web y la animación funcionan también sin conexión; los enlaces a artículos y al CV necesitan internet.

## Publicarla gratis en GitHub Pages

1. Accede a tu cuenta en [GitHub](https://github.com/) o crea una.
2. Crea un repositorio **público** llamado `TUUSUARIO.github.io`, sustituyendo TUUSUARIO por tu nombre real de usuario de GitHub. Si ya tienes ese repositorio, usa otro nombre, por ejemplo `academic-website`.
3. En el repositorio, selecciona **Add file → Upload files**. Sube el contenido de esta carpeta: `index.html`, la carpeta `assets`, `.nojekyll` y este README. `index.html` debe quedar en la raíz, sin una carpeta adicional `daniel-lear-site` por encima. Si tu ordenador oculta `.nojekyll`, puedes crearlo después con **Add file → Create new file**.
4. Guarda con **Commit changes** en la rama `main`.
5. En **Settings → Pages**, elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y pulsa **Save**.
6. Espera a que termine el despliegue. GitHub mostrará el enlace publicado en esa misma pantalla. Con el primer nombre será `https://TUUSUARIO.github.io/`; con otro nombre será `https://TUUSUARIO.github.io/academic-website/`.

La web utiliza rutas relativas y funciona con ambas direcciones. El código y los archivos del repositorio serán públicos. Un dominio propio es opcional y se compra por separado.

Documentación: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Cambiar contenido y aspecto

- **Textos, artículos y enlaces:** edita `index.html`. Cada artículo ocupa un elemento `<li class="paper">`. Puedes duplicarlo para añadir otro y ajustar el contador de la categoría.
- **CV:** busca el enlace de Google Drive en `index.html` (aparece en la navegación, la portada y About). Puedes sustituirlo por un archivo local, por ejemplo `assets/cv.pdf`, tras subirlo a esa carpeta.
- **Colores y diseño:** edita las variables al principio de `assets/style.css`.
- **Animación:** está en `assets/main.js`; respeta la preferencia del dispositivo de reducir movimiento y se pausa cuando no está visible.
- **Imagen personal:** esta prueba usa un dibujo de flujo original en lugar de una fotografía. Puedes incorporar una foto propia más adelante.

Los cambios guardados en `main` se publicarán automáticamente.

## Contenido y revisión editorial

Contenido trasladado el 14 de diciembre de 2026 desde las páginas públicas Home, Research, CV y About me de https://sites.google.com/view/daniellear/.

Se conservan 2 preprints, 12 publicaciones, 1 contribución adicional, la biografía, los antecedentes académicos, el contacto y el enlace original al CV. Se han corregido erratas y espaciado. No se han inventado perfiles académicos, asignaturas ni nuevos puestos. El dibujo de flujo es decorativo y no representa un resultado científico concreto.

Los años de “Unidirectional flocks… II” (2021) y “Existence and stability…” (2022) se han corregido tras consultar el CV completo y el portal institucional. El CV sigue enlazado en Google Drive.

No se ha publicado ni modificado tu Google Site. El diseño y la animación son nuevos, inspirados en la referencia visual, sin copiar sus archivos.


## Segunda versión: About, perfiles, docencia y TFG

- About se organiza en listas: puesto actual, puestos anteriores, formación e intereses. El resumen académico queda aquí, con enlace al CV completo.
- Google Scholar y ORCID proceden de los enlaces del portal del investigador de Cantabria: https://web.unican.es/portal-investigador/en/research-staff/researcher-detail?i=B06DF07A5DAFE760 . arXiv enlaza a la lista verificada de artículos por autor, no a un identificador de perfil supuesto.
- Docencia muestra una selección de las asignaturas y semestres del CV completo enlazado en la web original: https://drive.google.com/file/d/1E_diHVBK69v7nKrOdNzrRRoPnNpMGiLM/view . La asignatura del máster de EDP se obtuvo de https://web.unican.es/estudios/detalle-profesorado?pi=B06DF07A5DAFE760 .
- Los siete TFG proceden de UCrea: https://repositorio.unican.es/search?spc.page=1&query=Lear%20Claveras . Se enlaza la ficha pública, sin copiar las memorias. Los años son los del repositorio; no se equiparan los meses de depósito y defensa. Los dos TFG de 2026 no estaban aún en el CV, y su dirección se ha verificado en sus fichas. No se han añadido resultados de búsqueda ajenos a la supervisión.
- Por indicación del autor, se han retirado el bloque docente de la UAM y el premio docente de UIC.
- Los títulos de las asignaturas y TFG se conservan en su idioma original.

### Añadir próximos eventos

Busca `id="upcoming-events"` en `index.html`. El apartado está bajo About y oculto porque faltan eventos confirmados. Añade elementos como este dentro de su `<ul>`:

```html
<li><time datetime="2027-01">Jan 2027</time> · Nombre del evento, lugar · <a href="URL_REAL">Website</a></li>
```

Sustituye fecha, nombre, lugar y enlace por los datos reales; después elimina el atributo `hidden` del `<aside>`. Para ocultarlo otra vez, vuelve a añadir `hidden`. Las citas pasadas del CV no se han presentado como eventos futuros.

## Ajustes de portada y docencia

La portada tiene un único botón Curriculum vitae. Se han retirado el pie de la animación y Discover more. Los títulos se acortan a Research y Teaching. La asignatura del máster se muestra como una fila más en Cantabria con Spring 2027, confirmado por el autor. La formación doctoral en la UAM se conserva en About.

## Últimos ajustes

Cada sección utiliza únicamente el encabezado numerado (01 / About, 02 / Research, 03 / Teaching, 04 / Contact), conservando el nivel semántico h2. El autor confirma Spring 2026 y 2027 tanto para Análisis Matemático y Métodos Numéricos como para la asignatura del máster.

## Revisión de publicaciones

La lista tiene 1 artículo aceptado en Revista Matemática Iberoamericana, 1 preprint, 12 artículos publicados y 1 contribución adicional. Los publicados usan DOI y se ajustaron los títulos a las versiones editoriales. Véase REVISION-ENLACES.md para las fuentes y los límites de la comprobación.
