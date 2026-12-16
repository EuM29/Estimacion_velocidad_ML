// Illustrative adaptations. No model, research source files or experimental inputs.
const examples = [
  [
    "OpenCV",
    "La máscara binaria tiene el mismo tamaño que el fotograma. Solo los píxeles seleccionados conservan su color.",
    "The binary mask matches the frame dimensions. Only selected pixels retain their colour.",
    `roi = cv2.bitwise_and(
    frame, frame, mask=mask
)`,
  ],
  [
    "YOLOv5 · PyTorch",
    "El modelo recibe un lote normalizado. La supresión de no máximos filtra cajas redundantes antes del seguimiento.",
    "The model receives a normalised batch. Non-maximum suppression filters redundant boxes before tracking.",
    `batch = batch.float() / 255
predictions = model(batch)
boxes = non_max_suppression(
    predictions, conf_thres, iou_thres
)`,
  ],
  [
    "SciPy",
    "La matriz de costos ya penaliza los pares incompatibles. Tras la asignación global solo se conservan pares de igual clase con IoU ≥ 0.1.",
    "The cost matrix already penalises incompatible pairs. After global assignment, only same-class pairs with IoU ≥ 0.1 are retained.",
    `rows, cols = linear_sum_assignment(costs)
matches = [
    (i, j) for i, j in zip(rows, cols)
    if same_class[i, j] and iou[i, j] >= 0.1
]`,
  ],
  [
    "Python",
    "El punto medio inferior de la caja se proyecta al plano de la carretera con los ocho coeficientes de la homografía.",
    "The bottom midpoint of the box is projected onto the road plane using the eight homography coefficients.",
    `u, v = (x1 + x2) / 2, y2
x = (a*u + b*v + c) / (g*u + h*v + 1)
y = (d*u + e*v + f) / (g*u + h*v + 1)`,
  ],
  [
    "NumPy",
    "Para dos observaciones sucesivas se utiliza la diferencia entre sus números de fotograma, incluso si se saltaron fotogramas.",
    "Two successive observations use the difference between their frame numbers, even when frames were skipped.",
    `fr = frames[k+1] - frames[k]
d = np.linalg.norm(P[k+1] - P[k])
K = d * fps / fr
v = 3.6 * K`,
  ],
  [
    "NumPy",
    "Cada fila de P representa una posición en metros. Se suman las longitudes de los segmentos antes de dividir por el tiempo total.",
    "Each row of P is a position in metres. Segment lengths are summed before dividing by total elapsed time.",
    `steps = np.diff(P, axis=0)
D_acumulada = np.linalg.norm(
    steps, axis=1
).sum()
fr_total = frames[-1] - frames[0]
K_acumulada = D_acumulada * fps / fr_total`,
  ],
  [
    "NumPy",
    "Se usa el mismo intervalo total, pero la distancia se calcula solo con la primera y la última posición.",
    "The same total interval is used, but distance is computed from the first and last positions alone.",
    `D_extremos = np.linalg.norm(P[-1] - P[0])
fr_total = frames[-1] - frames[0]
K_extremos = D_extremos * fps / fr_total`,
  ],
];
function highlight(source) {
  return source
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(
      /\b(for|in|if|and)\b|\b\d+(?:\.\d+)?\b|\b\w+(?=\()/g,
      (token, kw) =>
        `<span class="${kw ? "kw" : /^\d/.test(token) ? "num" : "fn"}">${token}</span>`,
    );
}
const panel = document.querySelector("#algoritmos");
panel
  .querySelector("p")
  .insertAdjacentHTML(
    "afterend",
    `<p>${t("Cada algoritmo incluye un fragmento de Python adaptado de la investigación. Se muestran operaciones concretas que requieren las entradas y bibliotecas del proyecto. Los ejemplos de rapidez preceden a la calibración.", "Each algorithm includes a Python excerpt adapted from the research. These operations require project inputs and libraries. Speed examples precede calibration.")}</p>`,
  );
panel.querySelectorAll("details").forEach((item, i) => {
  const [library, es, en, source] = examples[i];
  item.insertAdjacentHTML(
    "beforeend",
    `<figure class="snippet">
 <figcaption><strong>${t("Python · Ejemplo adaptado", "Python · Adapted example")}</strong><span>${library}</span></figcaption>
 <pre tabindex="0" role="region" aria-label="Python ${i + 1}"><code>${highlight(source)}</code></pre>
 <p>${t(es, en)}</p></figure>`,
  );
  if (i === 0) item.open = true;
});
