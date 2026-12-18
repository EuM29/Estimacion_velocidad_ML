// Shared by the seven detail pages. The diagrams are explanatory, not measurements.
function stagePage(i) {
  const text = (es, en) => `<p>${t(es, en)}</p>`;
  const heading = (es, en) => `<h2>${t(es, en)}</h2>`;
  const link = (url, es, en) =>
    `<a class="more" href="${url}">${t(es, en)} ↗</a>`;
  const formula = (x) => `<div class="formula">${x}</div>`;
  function explorer(options) {
    return `<div class="explorer"><div class="choices">${options.map(([es, en], j) => `<button aria-pressed="${j === 0}">${t(es, en)}</button>`).join("")}</div><div aria-live="polite">${options.map(([, , body], j) => `<div class="phase" ${j ? "hidden" : ""}>${body}</div>`).join("")}</div></div>`;
  }
  const raw = "assets/fig/original.png";
  const gallery = (items) =>
    explorer(items.map(([src, a, b, c, d]) => [a, b, figure(src, c, d)]));
  const svg = (body) =>
    `<svg viewBox="0 0 620 240" aria-hidden="true" class="scheme">${body}</svg>`;
  const label = (x, y, str) => `<text x="${x}" y="${y}">${str}</text>`;
  const dot = (x, y, on) =>
    `<circle cx="${x}" cy="${y}" r="${on ? 10 : 5}" class="${on ? "hot" : ""}"/>`;
  const body = [
    () =>
      text(
        "La cámara registró el tráfico en un tramo recto del bulevar Suyapa frente a la UNAH, en Tegucigalpa. La vista aérea sitúa el tramo y los fotogramas completos muestran el campo visual antes de delimitar la carretera.",
        "The camera recorded traffic on a straight stretch of Suyapa Boulevard opposite UNAH in Tegucigalpa. The aerial view locates the study segment. Full frames show the field of view before road masking.",
      ) +
      gallery([
        [
          "resultados/imagenes/medida_aerea.jpg",
          "Mapa",
          "Map",
          "Vista aérea del tramo de captura · 14.0829° N, 87.1654° O (aprox.)",
          "Aerial view of the capture site · 14.0829° N, 87.1654° W (approx.)",
        ],
        [
          raw,
          "Fotograma 1",
          "Frame 1",
          "Escena completa de la imagen base del estudio.",
          "Full scene from the study’s base image.",
        ],
        [
          "resultados/imagenes/frame_00000.png",
          "Fotograma 2",
          "Frame 2",
          "Vista completa del bulevar en otro instante.",
          "Full view of the boulevard at another moment.",
        ],
        [
          "preprocesado/imagenes/frame_00159_origi.png",
          "Fotograma 3",
          "Frame 3",
          "Fotograma original de la secuencia de preprocesamiento.",
          "Original frame from the preprocessing sequence.",
        ],
      ]) +
      heading("De la captura al etiquetado", "From capture to annotation") +
      text(
        "Se seleccionaron 600 imágenes del video. Con LabelImg se delimitaron 3,843 vehículos en cuatro clases. Una imagen puede contener varias anotaciones. Roboflow permitió dividir las imágenes en entrenamiento (70%), validación (20%) y prueba (10%).",
        "The study selected 600 video frames. LabelImg was used to draw boxes around 3,843 vehicle instances in four classes. Each frame can contain several annotations. Roboflow split the images into training (70%), validation (20%) and testing (10%).",
      ) +
      link(
        "index.html#investigacion",
        "Consultar las clases y sus recuentos",
        "See classes and counts",
      ),
    () =>
      text(
        "Para separar la calzada del resto de la escena se delimitó la región de interés con una máscara binaria. Selecciona cada vista para identificar lo que se conserva y lo que se excluye.",
        "A binary mask separates the roadway from the rest of the scene. Select each view to see which areas are retained or excluded.",
      ) +
      gallery([
        [
          raw,
          "Original",
          "Original",
          "La toma completa incluye aceras, edificios y el sentido contrario.",
          "The full view includes sidewalks, buildings and opposing traffic.",
        ],
        [
          "preprocesado/imagenes/MASCARA_final.png",
          "Máscara",
          "Mask",
          "Blanco · región de interés. Negro · zona excluida.",
          "White · region of interest. Black · excluded area.",
        ],
        [
          "assets/fig/segmentada.png",
          "Segmentación",
          "Segmentation",
          "La calzada conserva sus colores y el exterior queda en negro. Las tomas ilustran instantes distintos.",
          "The road retains its colours and the exterior is black. The frames illustrate different moments.",
        ],
      ]) +
      heading("Cómo se aplica la máscara", "Applying the mask") +
      text(
        "El contorno blanco sigue los bordes de la vía y se estrecha en la distancia por la perspectiva. Se ajusta la máscara al tamaño del fotograma. Con cv2.bitwise_and, OpenCV conserva el valor original de cada píxel seleccionado y asigna cero al resto.",
        "The white outline follows the road edges and narrows in the distance due to perspective. The mask is matched to the frame dimensions. With cv2.bitwise_and, OpenCV preserves each selected pixel and sets the others to zero.",
      ) +
      text(
        "Esta operación selecciona una zona de la imagen. La identificación de cada vehículo corresponde a la etapa de detección.",
        "This operation selects an image region. Individual vehicles are identified during detection.",
      ),
    () =>
      text(
        "YOLOv5 procesa la región de interés para localizar vehículos. Cada caja indica la extensión de una detección y lleva una clase y una puntuación de confianza.",
        "YOLOv5 processes the region of interest to locate vehicles. Each box marks the extent of a detection and carries a class and a confidence score.",
      ) +
      gallery(
        [
          "Automóviles y microbús",
          "Motocicleta",
          "Vehículos a distintas distancias",
        ].map((name, j) => [
          "resultados/imagenes/det" + (j + 1) + ".jpg",
          "Escena 0" + (j + 1),
          "Scene 0" + (j + 1),
          name,
          ["Cars and minibus", "Motorcycle", "Vehicles at different distances"][
            j
          ],
        ]),
      ) +
      heading("Cómo leer una detección", "Reading a detection") +
      text(
        "Tras la inferencia se filtran las predicciones por confianza y se aplica supresión de no máximos para reducir cajas redundantes. La confianza de una caja describe una predicción individual. El mAP@0.5 de 0.933 resume el rendimiento del detector en la evaluación.",
        "After inference, confidence filtering and non-maximum suppression reduce redundant boxes. Box confidence describes an individual prediction. The mAP@0.5 of 0.933 summarises detector performance during evaluation.",
      ) +
      link(
        "resultados.html",
        "Ver curvas y matriz de confusión",
        "View curves and confusion matrix",
      ),
    () =>
      text(
        "El seguimiento enlaza detecciones de un mismo vehículo entre fotogramas. Recorre el esquema para ver cómo dos observaciones permiten predecir la siguiente posición.",
        "Tracking links detections of the same vehicle across frames. Step through the diagram to see how two observations predict the next position.",
      ) +
      explorer(
        [
          [
            "Observar",
            "Observe",
            "Se registran los dos últimos centros y sus fotogramas. Con una sola detección se conserva la última caja.",
            "The two latest centres and their frames are recorded. With one detection the last box is retained.",
          ],
          [
            "Predecir",
            "Predict",
            "Se extrapola el centro con una tasa de desplazamiento constante y se mantienen las dimensiones de la última caja.",
            "The centre is extrapolated at a constant displacement rate, keeping the last box dimensions.",
          ],
          [
            "Asociar",
            "Match",
            "La caja discontinua es la predicción. La caja continua es una detección candidata. Su intersección dividida por la unión define la IoU.",
            "The dashed box is the prediction. The solid box is a candidate detection. Their intersection divided by their union defines IoU.",
          ],
        ].map(([a, b, c, d], j) => [
          a,
          b,
          svg(
            `<path d="M100 120 H${j ? 510 : 305}"/>` +
              [100, 305, 510]
                .slice(0, j ? 3 : 2)
                .map(
                  (x, k) =>
                    `<rect x="${x - 53}" y="82" width="106" height="76" class="${k === 2 ? "prediction" : ""}"/>${dot(x, 120, k === 2)}${label(x, 55, ["Pₖ₋₁", "Pₖ", "P̂(f)"][k])}`,
                )
                .join("") +
              (j === 2 ? '<rect x="474" y="96" width="106" height="76"/>' : ""),
          ) + text(c, d),
        ]),
      ) +
      formula(
        "<b>u</b>ₖ = (Pₖ − Pₖ₋₁) / (fₖ − fₖ₋₁)　·　P̂(f) = Pₖ + <b>u</b>ₖ(f − fₖ)",
      ) +
      text(
        "Se admiten pares de la misma clase con IoU ≥ 0.1. La asignación global minimiza el costo total con costo 1 − IoU por par admisible. Dos detecciones asociadas confirman una trayectoria. El esquema es ilustrativo.",
        "Same-class pairs with IoU ≥ 0.1 are eligible. Global assignment minimises total cost using 1 − IoU for each eligible pair. Two associated detections confirm a track. The diagram is schematic.",
      ) +
      link(
        "un_objeto/seguimiento1.html",
        "Ver el seguimiento en video",
        "Watch tracking in video",
      ),

    () =>
      text(
        "En una imagen en perspectiva, una misma distancia física ocupa menos píxeles al alejarse de la cámara. La homografía relaciona puntos de la imagen con puntos sobre el plano de la carretera. Selecciona un punto para localizarlo en ambos planos.",
        "Under perspective, the same physical distance spans fewer pixels farther from the camera. A homography relates image points to points on the road plane. Select a point to locate it in both planes.",
      ) +
      explorer(
        ["P₁", "P₂", "P₃", "P₄"].map((name, j) => {
          const left = [
              [45, 187],
              [250, 187],
              [111, 42],
              [185, 42],
            ],
            right = [
              [403, 187],
              [559, 187],
              [403, 42],
              [559, 42],
            ];
          return [
            name,
            name,
            svg(
              `<path d="M45 187 H250 L185 42 H111 Z M403 187 H559 V42 H403 Z"/>${label(320, 120, "→")}${label(145, 228, "(u, v) · px")}${label(480, 228, "(x, y) · m")}` +
                [left, right]
                  .map((plane) =>
                    plane
                      .map(
                        ([x, y], k) =>
                          dot(x, y, k === j) +
                          label(
                            x + (k % 2 ? 26 : -26),
                            y + 6,
                            ["P₁", "P₂", "P₃", "P₄"][k],
                          ),
                      )
                      .join(""),
                  )
                  .join(""),
            ) +
              formula(
                name +
                  " → (" +
                  ["0.00, 0.00", "8.42, 0.00", "0.00, 58.55", "8.42, 58.55"][
                    j
                  ] +
                  ") m",
              ),
          ];
        }),
      ) +
      text(
        "Esquema sin escala. Las cuatro correspondencias aportan ocho ecuaciones para los ocho coeficientes. Para cada vehículo se proyecta el punto medio del borde inferior de la caja, que aproxima el contacto con el pavimento.",
        "Not to scale. Four correspondences supply eight equations for eight coefficients. For each vehicle the bottom midpoint of the box is projected as an approximation of road contact.",
      ) +
      formula(
        "x = (au + bv + c) / (gu + hv + 1)<br>y = (du + ev + f) / (gu + hv + 1)",
      ),
    () =>
      text(
        "La rapidez se calcula con posiciones en metros y tiempo en segundos. La diferencia de fotogramas dividida por fps determina el tiempo transcurrido. Alterna entre los tres procedimientos para comparar qué distancia utiliza cada uno.",
        "Speed is computed from positions in metres and time in seconds. The frame difference divided by fps gives elapsed time. Switch between the three procedures to compare the distance used by each.",
      ) +
      explorer(
        [
          [
            "Consecutivas",
            "Consecutive",
            "Cada par sucesivo proporciona una estimación local.",
            "Each successive pair gives a local estimate.",
            "K<sub>k+1</sub> = d<sub>k+1</sub> · fps / fr<sub>k+1</sub>",
          ],
          [
            "Acumulada",
            "Accumulated",
            "Se suman todos los segmentos recorridos y se divide por el tiempo total.",
            "All segment lengths are added and divided by total elapsed time.",
            "K<sub>acumulada</sub> = D<sub>acumulada</sub> · fps / fr<sub>total</sub>",
          ],
          [
            "Extremos",
            "Endpoints",
            "Se mide la distancia directa entre el inicio y el final. Aproxima la distancia recorrida en trayectorias rectas sin cambios de sentido.",
            "The direct distance between start and finish approximates travel distance on straight paths without reversals.",
            "K<sub>extremos</sub> = D<sub>extremos</sub> · fps / fr<sub>total</sub>",
          ],
        ].map(([a, b, c, d, f], j) => {
          const pts = [
            [50, 160],
            [154, 115],
            [258, 142],
            [362, 88],
            [466, 115],
            [570, 70],
          ];
          return [
            a,
            b,
            svg(
              `<polyline points="${pts.join(" ")}"/><polyline class="active-path" points="${[pts.slice(1, 3), pts, [pts[0], pts[5]]][j].join(" ")}"/>` +
                pts
                  .map(
                    ([x, y], k) =>
                      dot(
                        x,
                        y,
                        j === 0
                          ? k === 1 || k === 2
                          : j === 1 || k === 0 || k === 5,
                      ) +
                      label(
                        x,
                        y + (k % 2 ? -25 : 36),
                        ["P₀", "Pₖ", "Pₖ₊₁", "", "", "Pₙ₋₁"][k],
                      ),
                  )
                  .join(""),
            ) +
              text(c, d) +
              formula(f),
          ];
        }),
      ) +
      text(
        "Esquema del manuscrito. La conversión de m/s a km/h se realiza mediante v = 3.6K.",
        "Diagram based on the manuscript. Conversion from m/s to km/h uses v = 3.6K.",
      ),
    () =>
      text(
        "El estudio aplicó un factor multiplicativo de 1.5 a las estimaciones. Solo el vehículo ID 2 tenía una referencia aproximada de 35.00 km/h. Compara las medias y su diferencia absoluta respecto a esa referencia.",
        "The study applied a multiplicative factor of 1.5 to the estimates. Only vehicle ID 2 had an approximate reference of 35.00 km/h. Compare mean speeds and their absolute differences from that reference.",
      ) +
      explorer(
        [
          ["Sin calibración", "Before calibration"],
          ["Con calibración", "After calibration"],
        ].map(([a, b], j) => [
          a,
          b,
          rows
            .map(
              (r, k) =>
                `<article class="reading"><b>${names[k]}</b><strong>${r[3 * j]} km/h</strong><div class="scale" aria-hidden="true"><div style="width:${Number(r[3 * j]) * 2}%"></div></div>${t("Diferencia absoluta", "Absolute difference")} · ${r[3 * j + 1]} km/h (${r[3 * j + 2]})</article>`,
            )
            .join("") +
            text(
              "La línea vertical marca 35.00 km/h.",
              "The vertical line marks 35.00 km/h.",
            ),
        ]),
      ) +
      text(
        "La calibración redujo la diferencia para observaciones consecutivas y extremos, pero la aumentó para distancia acumulada. La comparación usa la diferencia absoluta entre media y referencia. Una sola referencia no permite generalizar el factor.",
        "Calibration reduced the difference for consecutive observations and endpoints but increased it for accumulated distance. The comparison uses the absolute difference between the mean and the reference. A single reference cannot establish general applicability of the factor.",
      ) +
      link(
        "resultados.html#validacion",
        "Ver tablas de validación",
        "View validation tables",
      ),
  ];
  const stageLink = (k) =>
    `<a href="${stageRoutes[k]}.html">${k < i ? "← " : ""}${t(...methods[k].slice(0, 2))}${k > i ? " →" : ""}</a>`;
  return `<section class="detail"><small><a href="metodologia.html">← ${t("Metodología", "Methods")}</a>　/　0${i + 1} · 07</small><h1>${t(...methods[i].slice(0, 2))}</h1>${body[i]()}</section><div class="pager">${i ? stageLink(i - 1) : "<span></span>"}${i < 6 ? stageLink(i + 1) : link("metodologia.html", "Metodología", "Methods")}</div>`;
}
document.addEventListener("DOMContentLoaded", () => {
  const controls = [...document.querySelectorAll(".choices button")];
  const phases = document.querySelectorAll(".phase");
  controls.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        controls.forEach((b, k) => {
          b.setAttribute("aria-pressed", i === k);
          phases[k].hidden = i !== k;
        });
      }),
  );
});
