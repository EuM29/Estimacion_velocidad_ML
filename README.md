# Visión vehicular · UNAH

Sitio bilingüe de apoyo al manuscrito en preparación sobre estimación de velocidad vehicular. HTML, CSS y JavaScript sin proceso de compilación. Requiere JavaScript para presentar el contenido. Las fuentes remotas originales tienen alternativas locales del sistema.

## Estructura

- `index.html` presenta el estudio, el resumen gráfico y los datos.
- El menú abre documentos independientes en la raíz. `metodologia.html` incluye herramientas, `algoritmos.html` reúne siete procedimientos, `resultados.html` muestra los análisis, `evidencias.html` enlaza el archivo experimental y `autores.html` contiene el equipo, la disponibilidad y las referencias. Los antiguos fragmentos del inicio redirigen a las páginas correspondientes.
- `preprocesado/imagenes.html` redirige a `preprocesamiento.html`. Las páginas `resultados/videos_finales.html` y `un_objeto/seguimiento1.html` conservan las rutas del archivo experimental. No cambiar la capitalización de los recursos.
- `assets/content.js` reúne las traducciones por pares ES/EN, los datos comunes y las plantillas. Cada entrada HTML define su índice en `data-page` según el orden de `links`. Solo las dos galerías de video usan un nivel de subdirectorio.
- `assets/examples.js` presenta siete fragmentos de Python autorizados como texto. Mantener la correspondencia entre algoritmos, números de línea y operaciones resaltadas en ambos idiomas. No incorporar archivos fuente completos.
- `assets/site.js` controla el menú, el diálogo de ampliación, el idioma y el tema. Usa las claves locales `unah-lang` y `unah-theme`. Al inicio usa español y el tema del sistema. Sin almacenamiento disponible los controles siguen operativos en la página.
- `assets/site.css` contiene los colores por tema, las reglas de idioma y los cortes adaptativos.
- `assets/fig/` contiene los resúmenes ES/EN, las curvas de precisión-exhaustividad y F1, la matriz de confusión y las trayectorias. Las figuras originales conservan sus etiquetas y colores. Marcas en `assets/brands/` procedentes de Simple Icons y del repositorio de LabelImg. YOLOv5 se identifica con la marca Ultralytics. Las marcas pertenecen a sus titulares.

## Revisión local

Desde la raíz ejecutar `python3 -m http.server 8000 --bind 127.0.0.1` y abrir http://localhost:8000/. Para reproducir el prefijo de GitHub Pages, servir desde la carpeta superior y abrir /Estimacion_velocidad_ML/ si ese es el nombre del directorio. No servir carpetas que contengan materiales privados.

## Actualización

1. Trabajar en una rama de revisión. Verificar toda afirmación y figura con los autores antes de incorporarla. Mantener fuentes científicas, modelos, ZIP e informes internos fuera de Git.
2. Editar los pares de texto en content.js y conservar los identificadores de sección. Usar únicamente contenido de confianza, ya que las plantillas contienen HTML. Revisar nombres accesibles, pies y ambos SVG.
3. En rows cada fila corresponde a names en el orden consecutivas, acumulada, extremos. Mantener cadenas con la precisión publicada. Cada grupo de tres valores representa media, diferencia absoluta y porcentaje, primero sin calibración y luego con ella. Revisar además el resumen y la interpretación estadística. Las cifras están transcritas, no se recalculan en el cliente.
4. Probar rutas relativas, enlaces, videos, teclado, teclas Escape y Tab, persistencia de preferencias, ecuaciones y tablas en móvil y escritorio. Comparar ES y EN con el manuscrito.
5. Revisar el diff y registrar cambios por commit. Para deshacer una revisión usar git revert sobre el commit correspondiente en la rama de trabajo. Integración y publicación en Pages requieren aprobación independiente.

## Cambios de esta revisión

Se preservan los archivos multimedia previos. Se añaden navegación bilingüe, dos temas, galerías ampliables, comparaciones del ID 2, metodología y recursos académicos. Los videos del archivo ilustran el proceso y no certifican las cifras de validación.

## Recorrido de metodología

Las siete tarjetas de metodologia.html enlazan a adquisicion.html, preprocesamiento.html, deteccion.html, seguimiento.html, homografia.html, rapidez.html y calibracion.html. Evidencias reúne videos experimentales y seguimiento individual. El preprocesamiento se consulta en Metodología.

Cada documento usa data-page="4" para mantener activa Metodología y data-stage para elegir la etapa. Conservar el mismo orden en stageRoutes, methods y las vistas de assets/stages.js. Las traducciones de detalle están emparejadas en ese módulo. Las cifras de calibración se leen de rows en content.js. Los diagramas representan conceptos y no son mediciones. Para añadir fotografías completas, agregar sus rutas y pies bilingües a la galería de adquisición.
