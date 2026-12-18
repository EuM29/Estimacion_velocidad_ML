// Each pair carries the Spanish and English text in the same order.
function pref(key, value) {
  try {
    if (value === undefined) return localStorage.getItem("unah-" + key);
    localStorage.setItem("unah-" + key, value);
  } catch {}
}
const page = Number(document.body.dataset.page),
  isArchive = page >= 1 && page <= 3,
  root = isArchive ? "../" : "";
const t = (es, en) =>
  `<span lang="es">${es}</span><span lang="en">${en}</span>`;
const siteName = ["Visión vehicular", "Vehicle vision"];
const title = [
  "Estimación de la velocidad vehicular mediante técnicas de visión computacional y aprendizaje profundo",
  "Vehicle Speed Estimation Using Computer Vision and Deep Learning Techniques",
];
const pages = [
  title,
  ["Preprocesamiento", "Preprocessing"],
  ["Videos experimentales", "Experimental videos"],
  ["Seguimiento individual", "Single-vehicle tracking"],
];
const links = [
  "index.html",
  "preprocesado/imagenes.html",
  "resultados/videos_finales.html",
  "un_objeto/seguimiento1.html",
];
const nav = [
  ["investigacion", "Inicio", "Home"],
  ["metodologia", "Metodología", "Methods"],
  ["algoritmos", "Algoritmos", "Algorithms"],
  ["resultados", "Resultados", "Results"],
  ["evidencias", "Evidencias", "Evidence"],
  ["autores", "Autores", "Authors"],
];
const routes = nav.slice(1);
links.push(...routes.map(([id]) => id + ".html"));
pages.push(...routes.map(([, es, en]) => [es, en]));
const current = isArchive ? 4 : page ? page - 3 : 0;
const jump = (id) =>
  root + (id === "investigacion" ? "index.html" : id + ".html");
function redirectLegacy() {
  if (page !== 0) return;
  const id = location.hash.slice(1);
  const dest =
    id === "validacion"
      ? "resultados"
      : id === "tecnologias"
        ? "metodologia"
        : id;
  if (routes.some(([key]) => key === dest))
    location.replace(jump(dest) + location.hash);
}
redirectLegacy();
window.addEventListener("hashchange", redirectLegacy);

const figure = (path, es, en, hero = false) =>
  `<figure><button class="zoom" data-es="${es}" data-en="${en}"><img src="${root + (path === "assets/fig/es.svg" && pref("lang") === "en" ? "assets/fig/en.svg" : path)}" alt="" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'}><b aria-hidden="true">+</b></button><figcaption>${t(es, en)}</figcaption></figure>`;
const stageRoutes = [
  "adquisicion",
  "preprocesamiento",
  "deteccion",
  "seguimiento",
  "homografia",
  "rapidez",
  "calibracion",
];
const stageIndex = stageRoutes.indexOf(document.body.dataset.stage);
const step = (i, name, desc) =>
  `<a class="method-card" href="${stageRoutes[i - 1]}.html"><small>0${i} <span aria-hidden="true">→</span></small><h3>${name}</h3><p>${desc}</p></a>`;
const methods = [
  [
    "Adquisición",
    "Acquisition",
    "Video del bulevar Suyapa, frente a la UNAH. Se etiquetaron cuatro clases con LabelImg.",
    "Video from Suyapa Boulevard opposite UNAH. Four classes were annotated with LabelImg.",
  ],
  [
    "Preprocesamiento",
    "Preprocessing",
    "Una máscara binaria conserva la carretera y excluye el entorno.",
    "A binary mask retains the road and excludes the surroundings.",
  ],
  [
    "Detección",
    "Detection",
    "YOLOv5 localiza vehículos y predice sus clases en una pasada.",
    "YOLOv5 locates vehicles and predicts classes in a single pass.",
  ],
  [
    "Seguimiento",
    "Tracking",
    "Una extrapolación lineal predice la posición. La asignación global enlaza cajas compatibles por IoU.",
    "Linear extrapolation predicts position. Global assignment links compatible boxes by IoU.",
  ],
  [
    "Homografía",
    "Homography",
    "Cuatro correspondencias relacionan píxeles y metros en el plano de la carretera (8.42 m × 58.55 m).",
    "Four correspondences relate pixels to metres on the road plane (8.42 m × 58.55 m).",
  ],
  [
    "Rapidez",
    "Speed",
    "Se comparan pares consecutivos, distancia acumulada y extremos de trayectoria.",
    "Consecutive pairs, accumulated distance and trajectory endpoints are compared.",
  ],
  [
    "Calibración",
    "Calibration",
    "Se multiplica la estimación original por 1.5 y se compara con la referencia aproximada del ID 2.",
    "The original estimate is multiplied by 1.5 and compared with the approximate reference for ID 2.",
  ],
];
const names = [
  t("Observaciones consecutivas", "Consecutive observations"),
  t("Distancia acumulada", "Accumulated distance"),
  t("Extremos de trayectoria", "Trajectory endpoints"),
];
const points =
  t(
    "Posiciones en metros y fotogramas ordenados",
    "Positions in metres and ordered frames",
  ) + " · Pᵢ = (Xᵢ, Yᵢ), fᵢ, fps";
const interval = "fr<sub>total</sub> = f<sub>n−1</sub> − f₀";
const algorithms = [
  [
    t("Preprocesamiento", "Preprocessing"),
    t("Fotograma y máscara de carretera", "Frame and road mask"),
    t("Imagen segmentada", "Segmented image"),
    t(
      "La región de interés limita el área de detección.",
      "The region of interest limits the detection area.",
    ),
    t("Redimensionar a 416 × 416 píxeles.", "Resize to 416 × 416 pixels."),
    t(
      "Conservar cada píxel dentro de la máscara.",
      "Keep each pixel within the mask.",
    ),
    t("Asignar cero a los píxeles restantes.", "Set all other pixels to zero."),
  ],
  [
    t("Detección vehicular", "Vehicle detection"),
    t(
      "Imagen segmentada y detector YOLOv5 entrenado",
      "Segmented image and trained YOLOv5 detector",
    ),
    t("Cajas, clases y confianzas", "Boxes, classes and confidence scores"),
    t(
      "La supresión de duplicados ocurre antes del seguimiento.",
      "Duplicate suppression precedes tracking.",
    ),
    t(
      "Preparar y normalizar la imagen para inferencia.",
      "Prepare and normalise the image for inference.",
    ),
    t(
      "Predecir cajas y clases con YOLOv5.",
      "Predict boxes and classes with YOLOv5.",
    ),
    t(
      "Filtrar por confianza y aplicar supresión de no máximos.",
      "Filter by confidence and apply non-maximum suppression.",
    ),
    t(
      "Reescalar las cajas al fotograma de entrada.",
      "Rescale boxes to the input frame.",
    ),
  ],
  [
    t("Seguimiento por IoU", "IoU tracking"),
    t(
      "Trayectorias, detecciones y fotograma actual",
      "Tracks, detections and current frame",
    ),
    t("Detecciones confirmadas con ID", "Confirmed detections with IDs"),
    t(
      "La asignación rectangular de costo mínimo evita reutilizar una detección.",
      "Minimum-cost rectangular assignment prevents reusing a detection.",
    ),
    t(
      "Descartar trayectorias con más de diez fotogramas de antigüedad desde la última detección.",
      "Drop tracks last observed more than ten frames ago.",
    ),
    t(
      "Extrapolar linealmente el centro desde las dos últimas observaciones. Con una sola, mantener la caja.",
      "Linearly extrapolate the centre from the last two observations. With only one, retain the box.",
    ),
    "P̂(f) = P<sub>k</sub> + <b>u</b><sub>k</sub>(f − f<sub>k</sub>)",
    t(
      "Admitir pares de igual clase con IoU ≥ 0.1 y costo 1 − IoU.",
      "Allow same-class pairs with IoU ≥ 0.1 and cost 1 − IoU.",
    ),
    t(
      "Resolver la asignación global y actualizar las asociaciones válidas.",
      "Solve global assignment and update valid matches.",
    ),
    t(
      "Crear ID para detecciones libres y emitir trayectorias con al menos dos detecciones.",
      "Create IDs for unmatched detections and report tracks with at least two detections.",
    ),
  ],
  [
    t("Transformación proyectiva", "Projective transformation"),
    t(
      "Cajas y cuatro correspondencias del plano",
      "Boxes and four planar correspondences",
    ),
    "Pᵢ = (Xᵢ, Yᵢ) · m",
    t(
      "El borde inferior aproxima el contacto con la carretera.",
      "The lower edge approximates road contact.",
    ),
    t(
      "Resolver el sistema de la homografía con las correspondencias.",
      "Solve the homography system using the correspondences.",
    ),
    t(
      "Tomar el punto medio inferior de cada caja.",
      "Select the bottom midpoint of each box.",
    ),
    t(
      "Proyectar el punto y normalizar las coordenadas homogéneas.",
      "Project the point and normalise the homogeneous coordinates.",
    ),
    "x = (au + bv + c) / (gu + hv + 1)",
    "y = (du + ev + f) / (gu + hv + 1)",
  ],
  [
    names[0],
    points,
    "K<sub>k+1</sub> · m/s",
    t(
      "Cada par genera una estimación local.",
      "Each pair produces a local estimate.",
    ),
    t("Para cada par sucesivo, calcular", "For each successive pair, compute") +
      " d<sub>k+1</sub> = ‖P<sub>k+1</sub> − P<sub>k</sub>‖₂",
    "fr<sub>k+1</sub> = f<sub>k+1</sub> − f<sub>k</sub>",
    "K<sub>k+1</sub> = d<sub>k+1</sub> · fps / fr<sub>k+1</sub>",
  ],
  [
    names[1],
    points,
    "K<sub>acumulada</sub> · m/s",
    t(
      "Incluye los desplazamientos intermedios de toda la trayectoria.",
      "Includes intermediate displacements along the entire path.",
    ),
    interval,
    "D<sub>acumulada</sub> = ∑<sub>i=1</sub><sup>n−1</sup> √((Xᵢ − X<sub>i−1</sub>)² + (Yᵢ − Y<sub>i−1</sub>)²)",
    "K<sub>acumulada</sub> = D<sub>acumulada</sub> · fps / fr<sub>total</sub>",
  ],
  [
    names[2],
    points,
    "K<sub>extremos</sub> · m/s",
    t(
      "Aproxima la distancia en recorridos rectilíneos sin cambio de sentido.",
      "Approximates distance on straight paths without reversals.",
    ),
    interval,
    "D<sub>extremos</sub> = √((X<sub>n−1</sub> − X₀)² + (Y<sub>n−1</sub> − Y₀)²)",
    "K<sub>extremos</sub> = D<sub>extremos</sub> · fps / fr<sub>total</sub>",
  ],
];
const toolsUsed = [
  ["Python", "Procesamiento y análisis", "Processing and analysis"],
  ["YOLOv5", "Detección", "Detection", "ultralytics"],
  ["PyTorch", "Inferencia", "Inference"],
  ["OpenCV", "Máscaras y video", "Masks and video"],
  ["SciPy", "Asignación global", "Global assignment"],
  ["NumPy", "Operaciones matriciales", "Matrix operations"],
  ["Roboflow", "Partición de datos", "Data splitting"],
  ["LabelImg", "Anotación", "Annotation"],
  ["Google Colab", "Cuadernos de trabajo", "Notebooks", "googlecolab"],
];
const rows = [
  ["21.59", "13.41", "38.31%", "32.38", "2.62", "7.49%"],
  ["32.02", "2.98", "8.51%", "48.03", "13.03", "37.23%"],
  ["25.24", "9.76", "27.89%", "37.86", "2.86", "8.17%"],
];
const authors = [
  ["Ruth Moreno", "ruth.moreno@unah.hn", "0009-0002-8002-0572"],
  ["María Mendoza", "mfmendozam@unah.hn", "0009-0004-6742-434X"],
  ["Henry Ocampo", "henry.ocampo@unah.edu.hn", "0000-0002-0340-839X"],
  ["Iván Henríquez", "ivan.henriquez@unah.edu.hn", "0009-0007-6901-6042"],
];

const section = (id, n, es, en, content) =>
  `<section id="${id}"><small>${t(...siteName)}　/　${n}</small>${id === nav[current][0] && page && !isArchive ? `<h1>${t(es, en)}</h1>` : `<h2>${t(es, en)}</h2>`}${content}</section>`;
const intro = `<div class="hero" id="inicio"><div><small>${t(...siteName)}　/　${t("Visión computacional", "Computer vision")}</small><h1>${t(...title)}</h1><p>${authors.map(([name]) => name).join(" · ")}</p><a class="cta" href="resultados.html">${t("Explorar resultados", "Explore results")} →</a> <a class="more" href="#resumen">${t("Resumen gráfico", "Graphical abstract")} ↓</a></div>${figure("resultados/imagenes/det1.jpg", "Detección en la región de interés", "Detection within the region of interest", true)}</div>
<div class="stats">${[
  ["600", "Imágenes", "Images"],
  ["3,843", "Instancias etiquetadas", "Labelled instances"],
  ["0.933", "mAP@0.5", "mAP@0.5"],
  ["06", "Trayectorias", "Trajectories"],
]
  .map(([x, a, b]) => `<div><strong>${x}</strong>${t(a, b)}</div>`)
  .join("")}</div>`;
const study = section(
  "investigacion",
  "01",
  "Del video a la trayectoria",
  "From video to trajectory",
  `<p class="lead">${t("¿Cómo estimar la rapidez a partir de una cámara fija? En Tegucigalpa, Honduras, el estudio combina detección, seguimiento y geometría proyectiva para medir desplazamientos sobre la carretera.", "How can speed be estimated from a fixed camera? In Tegucigalpa, Honduras, the study combines detection, tracking and projective geometry to measure displacement on the road.")}</p>
<h3 id="resumen">${t("Resumen gráfico", "Graphical abstract")}</h3>
${figure("assets/fig/es.svg", "Resumen gráfico de los métodos y resultados del ID 2", "Graphical abstract of methods and results for ID 2")}
<h3>${t("Conjunto de datos", "Dataset")}</h3><p>${t("La partición en Roboflow destinó 70% al entrenamiento, 20% a validación y 10% a prueba. Las cifras siguientes cuentan objetos anotados, no fotografías.", "The Roboflow split allocated 70% to training, 20% to validation and 10% to testing. The counts below refer to annotated objects, not photographs.")}</p>
<div class="grid">${[
    ["1,370", "SUV o pickup", "SUV or pickup"],
    ["1,874", "Turismo", "Passenger car"],
    ["171", "Motocicleta", "Motorcycle"],
    ["428", "Microbús", "Minibus"],
  ]
    .map(([n, a, b]) => `<article><strong>${n}</strong> · ${t(a, b)}</article>`)
    .join("")}</div>`,
);
const methodology = section(
  "metodologia",
  "02",
  "Metodología",
  "Methodology",
  `<div class="method-grid">${methods.map(([a, b, c, d], i) => step(i + 1, t(a, b), t(c, d))).join("")}</div>`,
);
const procedures = section(
  "algoritmos",
  "03",
  "Algoritmos",
  "Algorithms",
  `<p>${t("Los procedimientos estiman K en m/s. Para expresarlo en km/h se utiliza", "The procedures estimate K in m/s. To express it in km/h use")} <b>v = 3.6K</b>. ${t("Los subíndices se conservan en ambos idiomas.", "Subscripts follow the manuscript in both languages.")}</p>${algorithms.map(([name, input, output, note, ...lines], i) => `<details><summary>0${i + 1}　${name}</summary><p>${note}</p><div class="code"><b>${t("Entrada", "Input")}</b> · ${input}<ol>${lines.map((l) => `<li>${l}</li>`).join("")}</ol><b>${t("Salida", "Output")}</b> · ${output}</div></details>`).join("")}`,
);
const results = section(
  "resultados",
  "04",
  "Resultados experimentales",
  "Experimental results",
  `<div class="duo">${figure("assets/fig/pr.png", "Precisión y exhaustividad por clase · mAP@0.5 de 0.933", "Precision and recall by class · mAP@0.5 of 0.933")}${figure("assets/fig/f1.png", "F1 frente a confianza · 0.92 para todas las clases con confianza 0.430", "F1 versus confidence · 0.92 across all classes at 0.430 confidence")}${figure("assets/fig/confusion.png", "Matriz de confusión normalizada · filas de clase predicha y columnas de clase real", "Normalised confusion matrix · predicted classes in rows and true classes in columns")}${figure("assets/fig/tracks.png", "Seis trayectorias · posición horizontal y vertical en píxeles", "Six trajectories · horizontal and vertical position in pixels")}</div>
<h3 id="validacion">${t("Calibración del vehículo ID 2", "Calibration for vehicle ID 2")}</h3>
<p class="lead">${t("Solo el ID 2 contó con una referencia aproximada de 35.00 km/h. La calibración acercó dos procedimientos a esa referencia y alejó el de distancia acumulada.", "Only ID 2 had an approximate reference of 35.00 km/h. Calibration brought two procedures closer to that reference and moved accumulated distance further away.")}</p>
${[0, 3]
  .map(
    (j) =>
      `<div class="scroll" tabindex="0" role="region" data-es="Tabla de rapidez ${j ? 2 : 1}" data-en="Speed table ${j ? 2 : 1}"><table><caption>${j ? t("Con calibración · factor 1.5", "With calibration · factor 1.5") : t("Sin calibración", "Without calibration")}</caption><thead><tr>${[t("Procedimiento", "Procedure"), t("Rapidez media", "Mean speed") + " (km/h)", t("Diferencia absoluta", "Absolute difference") + " (km/h)", t("Diferencia porcentual", "Percentage difference")].map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows
        .map(
          (r, i) =>
            `<tr><th scope="row">${names[i]}</th>${r
              .slice(j, j + 3)
              .map((v) => `<td>${v}</td>`)
              .join("")}</tr>`,
        )
        .join("")}</tbody></table></div>`,
  )
  .join("")}
<p>${t("La diferencia absoluta compara la media estimada con la referencia. El MAE promediaría las diferencias absolutas individuales.", "Absolute difference compares the estimated mean with the reference. MAE would average individual absolute differences.")}</p>
<div class="limits"><h3>${t("Distribución y límites del estudio", "Distribution and study limitations")}</h3>${t("En las 99 observaciones consecutivas del ID 2, la mediana pasó de 23.68 a 35.52 km/h y el rango intercuartílico de 2.27 a 3.40 km/h. La menor diferencia absoluta calibrada fue 2.62 km/h. Una sola referencia aproximada no permite generalizar la calibración. Se requiere validación independiente.", "For the 99 consecutive observations of ID 2, the median changed from 23.68 to 35.52 km/h and the interquartile range from 2.27 to 3.40 km/h. The smallest calibrated absolute difference was 2.62 km/h. One approximate reference cannot establish general applicability of the calibration. Independent validation is needed.")}</div>`,
);
const evidence = section(
  "evidencias",
  "05",
  "Archivo experimental",
  "Experimental archive",
  `<div class="grid three">${["preprocesado/imagenes/frame_00159_origi.png", "resultados/imagenes/frame_00129.png", "resultados/imagenes/det3.jpg"].map((src, i) => `<a class="tile" href="${links[i + 1]}"><img loading="lazy" alt="" src="${src}">${t(...pages[i + 1])} ↗</a>`).join("")}</div>`,
);
const tech = section(
  "tecnologias",
  "06",
  "Herramientas",
  "Tools",
  `<div class="grid three">${toolsUsed.map(([n, a, b, f]) => `<article><img class="logo" alt="" loading="lazy" src="assets/brands/${f || n.toLowerCase()}.${n === "LabelImg" ? "png" : "svg"}"><b>${n}</b><br>${t(a, b)}</article>`).join("")}</div>`,
);
const team = section(
  "autores",
  "07",
  "Equipo de investigación",
  "Research team",
  `<p>Universidad Nacional Autónoma de Honduras · ${t("Escuela de Matemática y Ciencias de la Computación", "School of Mathematics and Computer Science")}<br>Tegucigalpa, Honduras</p><div class="grid author-grid">${authors.map(([name, email, id], i) => `<article><h3>${name}</h3>${i ? "" : t("Autora de correspondencia", "Corresponding author") + "<br>"}<a href="mailto:${email}">${email}</a>${id ? `<br><a href="https://orcid.org/${id}">ORCID ↗ ${id}</a>` : ""}</article>`).join("")}</div>
<h3>${t("Disponibilidad de materiales", "Materials availability")}</h3><p>${t("Este sitio complementa el manuscrito en preparación con documentación metodológica, pseudocódigos, resultados y evidencias visuales. El código completo y los pesos entrenados podrán facilitarse previa solicitud razonable a la autora de correspondencia. Los datos derivados pueden solicitarse a los autores.", "This site supplements the manuscript in preparation with methods, pseudocode, results and visual evidence. Full source code and trained weights may be available upon reasonable request to the corresponding author. Derived data may be requested from the authors.")}</p>
<h3>${t("Referencias seleccionadas", "Selected references")}</h3><ul><li>He, Z., Zhao, K. &amp; Zeng, D. (2024). TLtrack: Combining Transformers and a Linear Model for Robust Multi-Object Tracking. AI, 5(3), 938–947.</li><li>Grents, A., Varkentin, V. &amp; Goryaev, N. (2020). Determining Vehicle Speed Based on Video Using Convolutional Neural Network. Transportation Research Procedia, 50, 192–200.</li><li>Ultralytics (2020). <a href="https://github.com/ultralytics/yolov5">YOLOv5</a>.</li><li>Bradski, G. (2000). The OpenCV Library. Dr. Dobb’s Journal of Software Tools.</li><li>Crouse, D. F. (2016). On implementing 2D rectangular assignment algorithms. IEEE Transactions on Aerospace and Electronic Systems.</li><li>Hartley, R. &amp; Zisserman, A. (2004). Multiple View Geometry in Computer Vision. Cambridge University Press.</li></ul>`,
);

const gallery = [
  [
    "frame_00159_origi",
    "Fotograma de entrada antes de aislar la carretera.",
    "Input frame before road isolation.",
  ],
  [
    "filtro",
    "Filtro gaussiano para suavizar variaciones locales.",
    "Gaussian filter smoothing local variation.",
  ],
  [
    "ruido",
    "Imagen tras la reducción de ruido.",
    "Image after noise reduction.",
  ],
  [
    "MASCARA_final",
    "Máscara que delimita la región de interés.",
    "Mask outlining the region of interest.",
  ],
  [
    "frame_00159",
    "Segmentación que excluye el entorno de la vía.",
    "Segmentation excluding the surroundings of the road.",
  ],
];
const videos = [
  [
    "prueba-1",
    "Registro original",
    "Original footage",
    "Escena de tráfico antes de aplicar el detector.",
    "Traffic scene before detection.",
  ],
  [
    "Exp_1_corre",
    "Detección y seguimiento",
    "Detection and tracking",
    "Las cajas delimitan vehículos y los identificadores enlazan detecciones.",
    "Boxes locate vehicles and identifiers link detections.",
  ],
  [
    "Exp_3_30fps",
    "Estimación de rapidez",
    "Speed estimation",
    "La secuencia muestra estimaciones durante el tránsito de varios vehículos.",
    "This sequence displays estimates as multiple vehicles pass.",
  ],
  [
    "velocidad_uno",
    "Una trayectoria",
    "One trajectory",
    "Se sigue un vehículo para observar cómo cambia su posición entre fotogramas.",
    "A single vehicle is tracked to observe position changes between frames.",
  ],
];
function archive() {
  const items =
    page === 1
      ? gallery.map(([file, a, b]) =>
          figure("preprocesado/imagenes/" + file + ".png", a, b),
        )
      : videos
          .slice(page === 2 ? 0 : 3, page === 2 ? 3 : 4)
          .map(([file, a, b, c, d]) => {
            const src = root + "resultados/videos/" + file + ".mp4";
            return `<article><video controls playsinline preload="metadata" data-es="${a}" data-en="${b}" src="${src}"></video><h2>${t(a, b)}</h2><p>${t(c, d)}</p><a href="${src}" download>${t("Descargar", "Download")} MP4 ↓</a></article>`;
          });
  return `<section><small><a href="../evidencias.html">← ${t("Archivo experimental", "Experimental archive")}</a></small><h1>${t(...pages[page])}</h1><p>${t("Material original del proyecto. Las secuencias ilustran el procedimiento y pueden corresponder a ensayos distintos de la validación del ID 2.", "Original project materials. Sequences illustrate the procedure and may come from trials distinct from ID 2 validation.")}</p><div class="${page === 3 ? "" : "duo"}">${items.join("")}</div><p><a href="${root + links[(page % 3) + 1]}">${t(...pages[(page % 3) + 1])} →</a></p></section>`;
}
const sections = [
  intro + study,
  methodology + tech,
  procedures,
  results,
  evidence,
  team,
];
const pagerLink = (index, back) => {
  const [id, es, en] = nav[index];
  return `<a href="${jump(id)}">${back ? "← " : ""}${t(es, en)}${back ? "" : " →"}</a>`;
};
const pager = `<div class="pager">${current ? pagerLink(current - 1, true) : ""}${pagerLink((current + 1) % nav.length, false)}</div>`;
if (stageIndex >= 0) pages[page] = methods[stageIndex].slice(0, 2);
const layout = `<a class="skip" href="#contenido">${t("Saltar al contenido", "Skip to content")}</a>
<header><div class="bar"><a class="brand" href="${root}index.html"><i>v.</i> ${t(...siteName)}</a>
<nav id="navigation">${nav.map(([id, a, b]) => `<a href="${jump(id)}" ${id === nav[current][0] ? (isArchive || stageIndex >= 0 ? 'aria-current="location"' : 'aria-current="page"') : ""}>${t(a, b)}</a>`).join("")}</nav>
<div class="switch"><button id="es" lang="es">ES</button> / <button id="en" lang="en">EN</button></div>
<button id="theme" data-es="Modo oscuro" data-en="Dark mode"></button>
<button id="menu" aria-expanded="false" aria-controls="navigation" data-es="Menú" data-en="Menu">☰</button></div></header>
<main id="contenido">${stageIndex >= 0 ? stagePage(stageIndex) : isArchive ? archive() : sections[current] + pager}</main>
<footer><div>${t(...siteName)} · Tegucigalpa, Honduras <a href="#contenido">${t("Volver arriba", "Back to top")} ↑</a></div></footer>
<dialog data-es="Figura ampliada" data-en="Enlarged figure"><form method="dialog"><a target="_blank" rel="noopener" id="full">${t("Tamaño original", "Full size")} ↗</a><button autofocus>${t("Cerrar", "Close")} ×</button></form><div><img alt=""></div></dialog>`;
