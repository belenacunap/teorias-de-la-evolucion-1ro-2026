
const fases = {
  lamarck:{
    title:"🦒 Lamarckismo",
    subtitle:"Uso y desuso + herencia de caracteres adquiridos",
    desc:"Explicación histórica que propuso que los organismos desarrollan rasgos por necesidad durante su vida y los heredan. Hoy se usa para contrastar con la genética moderna.",
    visual:"Las señales se desplazan hacia arriba: representa la idea de cambio por necesidad individual.",
    dots:[[28,62,"#f59e0b"],[42,48,"#f59e0b"],[58,42,"#f59e0b"],[74,55,"#f59e0b"]]
  },
  darwin:{
    title:"🐦 Darwin y Wallace",
    subtitle:"Selección natural sobre variación heredable",
    desc:"En una población existen variaciones. Si algunas favorecen supervivencia o reproducción en un ambiente, sus portadores dejan más descendencia.",
    visual:"Algunas variantes quedan destacadas: el ambiente favorece ciertos rasgos heredables.",
    dots:[[18,70,"#22c55e"],[38,36,"#f59e0b"],[66,30,"#22d3ee"],[80,68,"#f59e0b"]]
  },
  sintetica:{
    title:"🧬 Teoría sintética",
    subtitle:"Evolución = cambio en frecuencias alélicas",
    desc:"Integra selección natural y genética. Considera mutación, recombinación, deriva genética, flujo génico y selección natural.",
    visual:"Los puntos de colores representan alelos que cambian en la población con el tiempo.",
    dots:[[21,38,"#22d3ee"],[32,65,"#f59e0b"],[49,28,"#22c55e"],[62,58,"#ec4899"],[77,42,"#8b5cf6"],[85,72,"#22d3ee"]]
  },
  especiacion:{
    title:"🌿 Especiación",
    subtitle:"Aislamiento + divergencia",
    desc:"Cuando poblaciones quedan separadas y acumulan diferencias genéticas o reproductivas, pueden originarse nuevas especies.",
    visual:"Las ramas se separan desde un ancestro común: representa divergencia evolutiva.",
    dots:[[26,30,"#22c55e"],[70,30,"#22d3ee"],[37,78,"#f59e0b"],[61,78,"#ec4899"]]
  },
  evidencia:{
    title:"🔎 Evidencias evolutivas",
    subtitle:"Fósiles, anatomía, ADN y biogeografía",
    desc:"Distintas líneas de evidencia apuntan a ancestros comunes y cambios acumulados: fósiles, homologías, ADN compartido y distribución geográfica.",
    visual:"Las señales aparecen en distintos puntos del árbol: varias evidencias sostienen una explicación común.",
    dots:[[20,20,"#22d3ee"],[80,22,"#22c55e"],[18,82,"#f59e0b"],[82,80,"#ec4899"],[50,50,"#8b5cf6"]]
  }
};

function selectPhase(key){
  const p = fases[key];
  document.querySelectorAll(".phase-btn").forEach(b=>b.classList.remove("active"));
  const btn = document.querySelector(`[data-phase="${key}"]`);
  if(btn) btn.classList.add("active");
  document.getElementById("simTitle").textContent = p.title;
  document.getElementById("simSubtitle").textContent = p.subtitle;
  document.getElementById("simDesc").textContent = p.desc;
  document.getElementById("simVisual").textContent = p.visual;
  const holder = document.getElementById("traitDots");
  holder.innerHTML = "";
  p.dots.forEach((d,i)=>{
    const s = document.createElement("span");
    s.className = "dot";
    s.style.left = d[0]+"%";
    s.style.top = d[1]+"%";
    s.style.background = d[2];
    s.style.animationDelay = (i*.16)+"s";
    holder.appendChild(s);
  });
}

function toggleTheme(){
  document.body.classList.toggle("light");
  localStorage.setItem("evoPremiumTheme", document.body.classList.contains("light")?"light":"dark");
}
function changeFont(delta){
  const current = Number(localStorage.getItem("evoPremiumFont") || "1");
  const next = Math.max(.9, Math.min(1.25, current+delta));
  document.documentElement.style.fontSize = (16*next)+"px";
  localStorage.setItem("evoPremiumFont", String(next));
}
function speakSection(id){
  const el = document.getElementById(id);
  if(!el) return;
  const u = new SpeechSynthesisUtterance(el.innerText.replace(/\s+/g," ").trim());
  u.lang = "es-CL";
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
function getAnswer(name){
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : "";
}
function calcular(){
  const correct = {q1:"b",q2:"c",q3:"b",q4:"a",q5:"c",q6:"b",q7:"a",q8:"c",q9:"b",q10:"a"};
  let score = 0;
  const detail = {darwin:0,sintetica:0,lamarck:0,evidencia:0,especiacion:0};
  Object.entries(correct).forEach(([q,ans])=>{
    if(getAnswer(q) === ans){
      score++;
      if(["q1","q2","q9"].includes(q)) detail.darwin++;
      if(["q3","q7"].includes(q)) detail.sintetica++;
      if(["q4"].includes(q)) detail.lamarck++;
      if(["q5","q6","q8"].includes(q)) detail.evidencia++;
      if(["q10"].includes(q)) detail.especiacion++;
    }
  });
  return {score, detail};
}
function reporte(nombre,curso,email,score,detail,t1,t2,t3){
  const pct = Math.round(score/10*100);
  const nivel = pct>=85 ? "Logro alto" : pct>=60 ? "Logro medio" : "Requiere refuerzo";
  const ref = [];
  if(detail.darwin < 2) ref.push("Reforzar selección natural: variación heredable, presión ambiental y reproducción diferencial.");
  if(detail.sintetica < 1) ref.push("Reforzar teoría sintética: alelos, mutación, recombinación, deriva y flujo génico.");
  if(detail.lamarck < 1) ref.push("Reforzar contraste Lamarck vs Darwin.");
  if(detail.evidencia < 2) ref.push("Reforzar evidencias: fósiles, homologías, ADN y biogeografía.");
  if(detail.especiacion < 1) ref.push("Reforzar especiación: aislamiento y divergencia reproductiva.");
  if(!ref.length) ref.push("Profundizar con análisis de casos reales y argumentación CER.");

  return `
REPORTE PEDAGÓGICO AUTOMÁTICO - TEORÍAS DE LA EVOLUCIÓN

Estudiante: ${nombre}
Curso: ${curso}
Correo institucional: ${email}
Fecha: ${new Date().toLocaleString("es-CL")}

Resultado quiz: ${score}/10 (${pct}%)
Nivel de logro: ${nivel}

Detalle por eje:
- Darwin/Wallace y selección natural: ${detail.darwin}/3
- Teoría sintética: ${detail.sintetica}/2
- Lamarckismo: ${detail.lamarck}/1
- Evidencias evolutivas: ${detail.evidencia}/3
- Especiación: ${detail.especiacion}/1

Sugerencias pedagógicas:
${ref.map(x=>"- "+x).join("\n")}

Ticket de salida:
1) Idea más importante:
${t1}

2) Diferencia Lamarck / Darwin:
${t2}

3) Duda o pregunta pendiente:
${t3}
`.trim();
}
function updateProgress(){
  const total = 10;
  const answered = Array.from({length:10},(_,i)=>`q${i+1}`).filter(getAnswer).length;
  const pct = Math.round(answered/total*100);
  const bar = document.getElementById("quizProgress");
  if(bar) bar.style.width = pct+"%";
}
function finalizarEvaluacion(){
  const nombre = document.getElementById("nombre").value.trim();
  const curso = document.getElementById("curso").value.trim();
  const email = document.getElementById("email").value.trim();
  const t1 = document.getElementById("ticket1").value.trim();
  const t2 = document.getElementById("ticket2").value.trim();
  const t3 = document.getElementById("ticket3").value.trim();
  if(!nombre || !curso || !email){ alert("Completa nombre, curso y correo institucional."); return; }
  if(!email.includes("@") || !email.includes(".")){ alert("Ingresa un correo válido."); return; }
  const missing = Array.from({length:10},(_,i)=>`q${i+1}`).filter(q=>!getAnswer(q));
  if(missing.length){ alert("Responde todas las preguntas del quiz."); return; }
  if(!t1 || !t2 || !t3){ alert("Completa el ticket de salida."); return; }
  const {score, detail} = calcular();
  const pct = Math.round(score/10*100);
  const rep = reporte(nombre,curso,email,score,detail,t1,t2,t3);

  document.getElementById("f_nombre").value = nombre;
  document.getElementById("f_curso").value = curso;
  document.getElementById("f_email").value = email;
  document.getElementById("f_puntaje").value = `${score}/10 (${pct}%)`;
  document.getElementById("f_reporte").value = rep;
  document.getElementById("f_ticket1").value = t1;
  document.getElementById("f_ticket2").value = t2;
  document.getElementById("f_ticket3").value = t3;

  const result = document.getElementById("resultado");
  result.style.display = "block";
  result.innerHTML = `<h3>✅ Actividad finalizada</h3><p>Tu reporte pedagógico fue generado y enviado a la profesora. Resultado: <strong>${score}/10</strong>.</p>`;

  const hist = JSON.parse(localStorage.getItem("evoPremiumResultados") || "[]");
  hist.push({nombre,curso,email,score,pct,fecha:new Date().toISOString()});
  localStorage.setItem("evoPremiumResultados", JSON.stringify(hist));

  setTimeout(()=>document.getElementById("formEnvio").submit(), 450);
}
document.addEventListener("DOMContentLoaded",()=>{
  if(localStorage.getItem("evoPremiumTheme")==="light") document.body.classList.add("light");
  const scale = Number(localStorage.getItem("evoPremiumFont") || "1");
  document.documentElement.style.fontSize = (16*scale)+"px";
  selectPhase("darwin");
  document.querySelectorAll('input[type="radio"]').forEach(r=>r.addEventListener("change", updateProgress));
});

function compararTeoria(){
  const val = document.getElementById("comparador").value;
  const out = document.getElementById("resultadoComparador");
  const data = {
    lamarck: "🦒 Lamarck: cambio por uso y desuso (modelo histórico).",
    darwin: "🐦 Darwin: selección natural sobre variación heredable.",
    sintetica: "🧬 Teoría sintética: genética + evolución moderna."
  };
  out.innerHTML = "<div class='cer-box'>" + (data[val] || "") + "</div>";
}
