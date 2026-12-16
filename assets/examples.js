const extracts=[[73, "imagen_segmentada = cv2.bitwise_and(\n    imagen_original,\n    imagen_original,\n    mask=mascara_ajustada\n)"], [452, "with dt[1]:\n    visualize = increment_path(save_dir / Path(path).stem, mkdir=True) if visualize else False\n    pred = model(im, augment=augment, visualize=visualize)\n\n# NMS\nwith dt[2]:\n    pred = non_max_suppression(pred, conf_thres, iou_thres, classes, agnostic_nms, max_det=max_det)"], [182, "    pred_box = track.box(frame)\n    for j, detection in enumerate(detections):\n        if track.cls_id != detection['cls_id']:\n            continue\n        overlap = IOUmetric(pred_box, detection['bbox'])\n        if overlap >= self.min_iou:\n            costs[i, j] = 1.0 - overlap\n\nmatched = set()\nif costs.size:\n    rows, cols = linear_sum_assignment(costs)"], [50, "puntos = puntos.reshape(-1, 1, 2)\n\npuntos_reales = cv2.perspectiveTransform(\n    puntos, H\n).reshape(-1, 2)\n\ndf[\"X_metros\"] = puntos_reales[:, 0]\ndf[\"Y_metros\"] = puntos_reales[:, 1]"], [103, "rapidez_csv = grupo[\"velocidad\"].mean()\n\nif CSV_YA_CALIBRADO:\n    csv_con = rapidez_csv\n    csv_sin = rapidez_csv / FACTOR\nelse:\n    csv_sin = rapidez_csv\n    csv_con = rapidez_csv * FACTOR"], [130, "desplazamientos = np.diff(\n    coordenadas, axis=0\n)\n\ndistancias = np.linalg.norm(\n    desplazamientos, axis=1\n)\n\ndistancia_acumulada = distancias.sum()\n\nacumulada_sin = (\n    distancia_acumulada / tiempo\n) * 3.6\n\nacumulada_con = acumulada_sin * FACTOR"], [116, "distancia_extremos = np.linalg.norm(\n    coordenadas[-1] - coordenadas[0]\n)\n\nextremos_sin = (\n    distancia_extremos / tiempo\n) * 3.6\n\nextremos_con = extremos_sin * FACTOR"]];
const operations=[
 ['OpenCV',[[73,'Aplicar máscara','Apply mask'],[76,'Región de interés','Region of interest']]],
 ['YOLOv5',[[452,'Inferencia','Inference'],[457,'Supresión de duplicados','Duplicate suppression']]],
 ['SciPy',[[182,'Predicción','Prediction'],[184,'Clase','Class'],[186,'Costo IoU','IoU cost'],[190,'Asignación global','Global assignment']]],
 ['OpenCV',[[50,'Coordenadas de imagen','Image coordinates'],[52,'Proyección','Projection'],[56,'Posición en metros','Position in metres']]],
 ['pandas',[[103,'Media del CSV','CSV mean'],[105,'Calibración','Calibration']]],
 ['NumPy',[[130,'Desplazamientos','Displacements'],[134,'Longitudes','Lengths'],[138,'Suma','Sum'],[140,'Rapidez','Speed']]],
 ['NumPy',[[116,'Distancia','Distance'],[120,'Rapidez','Speed'],[124,'Calibración','Calibration']]]
]
function colorize(line){
 return line.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/#.*|['"][^'"]*['"]|\b(?:for|in|if|and|else|with|continue|False|True|not)\b|\b\d+(?:\.\d+)?\b|\b\w+(?=\()/g,word=>`<span class="${word.startsWith('#')?'comment':/^['"\d]/.test(word)?'num':/^(for|in|if|and|else|with|continue|False|True|not)$/.test(word)?'kw':'fn'}">${word}</span>`)
}
const panel=document.querySelector('#algoritmos')
const old=[...panel.querySelectorAll('details')]
const introText=panel.querySelector('p')
old.forEach(item=>item.remove())
panel.insertAdjacentHTML('beforeend',`<div class="lab"><div class="rail">${algorithms.map(([name],i)=>`<button aria-controls="inspector"><b>0${i+1}</b>${name}</button>`).join('')}</div><div id="inspector"></div></div>`)
panel.append(introText)
const inspector=panel.querySelector('#inspector')
const rail=[...panel.querySelectorAll('.rail button')]
function selectAlgorithm(i){
 rail.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 const [library,ops]=operations[i], [first,src]=extracts[i]
 const [name,input,output,note,...lines]=algorithms[i]
 inspector.innerHTML=`<div class="progress" style="--done:${(i+1)/7*100}%"></div>
 <div class="labhead"><small>0${i+1} / 07</small><div><button data-es="Anterior" data-en="Previous">←</button><button data-es="Siguiente" data-en="Next">→</button></div></div>
 <h2 tabindex="-1">${name}</h2><p>${note}</p>
 <div class="modes"><button aria-pressed="true">Python</button><button aria-pressed="false">${t('Pseudocódigo','Pseudocode')}</button></div>
 <div class="snippet"><div class="editorTitle"><b>&lt;/&gt;　Python</b><span>${library}</span></div>
 <pre tabindex="0" role="region" aria-label="Python"><code>${src.split('\n').map((line,j)=>`<span class="line" data-number="${first+j}">${colorize(line)}</span>`).join('\n')}</code></pre>
 <div class="steps">${ops.map(([,es,en])=>`<button aria-pressed="false">${t(es,en)}</button>`).join('')}</div>
 </div><div class="code" hidden><b>${t('Entrada','Input')}</b> · ${input}<ol>${lines.map(l=>`<li>${l}</li>`).join('')}</ol><b>${t('Salida','Output')}</b> · ${output}</div>`
 const buttons=inspector.querySelectorAll('.labhead button')
 buttons.forEach((b,j)=>{
 b.setAttribute('aria-label',b.dataset[document.documentElement.lang])
 b.onclick=()=>{selectAlgorithm((i+(j?1:6))%7);inspector.querySelectorAll('.labhead button')[j].focus()}
 })
 const modes=inspector.querySelectorAll('.modes button')
 modes.forEach((b,j)=>b.onclick=()=>{
 modes.forEach(el=>el.setAttribute('aria-pressed',el===b))
 inspector.querySelector('.snippet').hidden=!!j
 inspector.querySelector('.code').hidden=!j
 })
 const steps=inspector.querySelectorAll('.steps button')
 steps.forEach((b,j)=>b.onclick=()=>{
 const active=b.getAttribute('aria-pressed')==='false'
 steps.forEach(el=>el.setAttribute('aria-pressed',active&&el===b))
 inspector.querySelectorAll('.line').forEach(el=>el.classList.toggle('lit',active&&+el.dataset.number>=ops[j][0]&&+el.dataset.number<(ops[j+1]?.[0]??Infinity)))
 })
}
rail.forEach((b,i)=>b.onclick=()=>{selectAlgorithm(i);if(matchMedia('(max-width:760px)').matches||inspector.getBoundingClientRect().top<76)inspector.scrollIntoView()})
selectAlgorithm(0)
