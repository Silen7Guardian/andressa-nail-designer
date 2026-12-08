(function(){
  const HORAS = ["08:00","10:00","13:00","15:00","17:00","19:00","21:00"];
  const KEY = "andressa_agenda_v1";
  function hoje(){
    const d = new Date();
    return d.toISOString().slice(0,10);
  }
  function lerMapa(){
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); }
    catch(e){ return {}; }
  }
  function salvarMapa(m){
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch(e){}
  }
  function render(){
    if(document.getElementById("bloco-agenda-andressa")) return;
    const alvo = Array.from(document.querySelectorAll("button,a")).find(el =>
      ((el.innerText||"")+" "+(el.id||"")).toLowerCase().includes("whatsapp") ||
      ((el.innerText||"")+" "+(el.id||"")).toLowerCase().includes("agendar")
    );
    if(!alvo || !alvo.parentNode) return;
    const wrap = document.createElement("div");
    wrap.id = "bloco-agenda-andressa";
    wrap.style.cssText = "margin:14px 0;padding:12px;border:1px solid #e5c6d6;border-radius:12px;background:#fff9fc;";
    wrap.innerHTML = "<div style=\"font-weight:700;margin-bottom:8px;\">📅 Data e Horários da Andressa</div>" +
      "<input id=\"dataAndressa\" type=\"date\" value=\""+hoje()+"\" style=\"padding:8px;border-radius:8px;border:1px solid #ccc;width:100%;max-width:100%;min-width:0;box-sizing:border-box;margin-bottom:10px;\">" +
      "<div id=\"gradeHorasAndressa\" style=\"display:grid;grid-template-columns:repeat(3,1fr);gap:8px;\"></div>";
    alvo.parentNode.insertBefore(wrap, alvo);
    pintarHoras();
    document.getElementById("dataAndressa").addEventListener("change", pintarHoras);
  }
  function pintarHoras(){
    const box = document.getElementById("gradeHorasAndressa");
    const dEl = document.getElementById("dataAndressa");
    if(!box || !dEl) return;
    const dia = dEl.value || hoje();
    const mapa = lerMapa();
    const ocupados = mapa[dia] || [];
    box.innerHTML = "";
    HORAS.forEach(h => {
      const btn = document.createElement("button");
      btn.type = "button";
      const preso = ocupados.includes(h);
      btn.disabled = preso;
      btn.textContent = preso ? (h + " • Agendado") : h;
      btn.style.cssText = "padding:9px 6px;border-radius:8px;border:1px solid #d48fb3;cursor:" +
        (preso ? "not-allowed" : "pointer") + ";background:" +
        (preso ? "#eee" : "#fff") + ";color:" + (preso ? "#777" : "#222") + ";font-weight:600;";
      if(!preso){
        btn.addEventListener("click", () => {
          box.querySelectorAll("button").forEach(b => {
            if(!b.disabled) b.style.background = "#fff";
          });
          btn.style.background = "#ffd6ea";
          let inp = document.getElementById("horarioDesejado");
          if(!inp){
            inp = document.createElement("input");
            inp.type = "hidden";
            inp.id = "horarioDesejado";
            document.body.appendChild(inp);
          }
          inp.value = dia + " às " + h;
          inp.dataset.dia = dia;
          inp.dataset.hora = h;
        });
      }
      box.appendChild(btn);
    });
  }
  document.addEventListener("click", function(e){
    const el = e.target.closest("button,a");
    if(!el || el.closest("#bloco-agenda-andressa")) return;
    const rot = (el.innerText || "").toLowerCase();
    if(rot.includes("whatsapp") || rot.includes("agendar")){
      const inp = document.getElementById("horarioDesejado");
      const dia = (inp && inp.dataset.dia) || (document.getElementById("dataAndressa") && document.getElementById("dataAndressa").value) || hoje();
      const hora = inp && inp.dataset.hora;
      if(hora){
        const mapa = lerMapa();
        mapa[dia] = mapa[dia] || [];
        if(!mapa[dia].includes(hora)) mapa[dia].push(hora);
        salvarMapa(mapa);
        setTimeout(pintarHoras, 150);
      }
    }
  }, true);
  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
window.addEventListener("load", function(){
  const el = document.getElementById("horarioDesejado");
  if(el){
    const box = el.closest("div,p,label,section") || el;
    box.style.display = "none";
  }
});
window.addEventListener("load", function(){
  document.querySelectorAll("span,div,p,small").forEach(function(el){
    if(el.children.length === 0 && (el.textContent || "").trim().toUpperCase().includes("NAIL DESIGN")){
      el.textContent = "Andressa Nail Designer";
    }
  });
});
window.addEventListener("load", function(){
  const st = document.createElement("style");
  st.textContent = "html,body{max-width:100%;overflow-x:hidden;box-sizing:border-box;} *,*::before,*::after{box-sizing:border-box;max-width:100%;} main,section,header,footer,.container,.wrap,.wrapper,#bloco-agenda-andressa{margin-left:auto!important;margin-right:auto!important;}";
  document.head.appendChild(st);
});
window.addEventListener("load", function(){
  const css = document.createElement("style");
  css.textContent = "html,body{margin:0!important;padding-left:10px!important;padding-right:10px!important;width:100%!important;max-width:100%!important;overflow-x:hidden!important;box-sizing:border-box!important;} body > *{max-width:100%!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}";
  document.head.appendChild(css);
});



// CARIMBO-ANDRESSA
(function(){const PIN="1234",KEY="andressa_carimbados";const br=s=>String(s||"").replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g,"$3/$2/$1");const get=()=>JSON.parse(localStorage.getItem(KEY)||"[]");const set=a=>localStorage.setItem(KEY,JSON.stringify(a));const q=new URLSearchParams(location.search),slot=(q.get("carimbar")||"").trim(),pin=(q.get("pin")||"").trim(),limpar=(q.get("limpar")||"").trim();if(slot&&pin===PIN){const a=get();[slot,br(slot)].forEach(x=>{if(x&&!a.includes(x))a.push(x)});set(a);}if(limpar===PIN)set([]);const fix=()=>{const i=document.getElementById("horarioDesejado");if(i&&i.value)i.value=br(i.value);};const add=u=>{if(!u||!/wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(u))return u;const i=document.getElementById("horarioDesejado");const v=br((i&&i.value)||"").trim();if(!v||/combinar/i.test(v))return u;const lk=location.origin+location.pathname+"?carimbar="+encodeURIComponent(v.replace(" às ","_"))+"&pin="+PIN;try{const x=new URL(u);let tx=br(x.searchParams.get("text")||"");if(!tx.includes("carimbar="))tx+="

Carimbar horario: "+lk;x.searchParams.set("text",tx);return x.toString();}catch(e){return u;}};const wo=window.open;if(wo)window.open=(u,t,f)=>{fix();return wo.call(window,add(u),t,f);};document.addEventListener("click",e=>{fix();const a=e.target.closest("a");if(a&&a.href)a.href=add(a.href);},true);const lock=()=>{fix();if(typeof pintarHoras==="function")try{pintarHoras();}catch(e){}const bq=get();if(!bq.length)return;document.querySelectorAll("button").forEach(b=>{const tx=(b.innerText||"").trim();if(/^\d{1,2}:\d{2}$/.test(tx)&&bq.some(c=>c===tx||c.endsWith("_"+tx)||c.endsWith(" "+tx))){b.disabled=true;b.style.opacity="0.4";b.style.textDecoration="line-through";b.style.pointerEvents="none";}});};window.addEventListener("load",()=>{lock();setTimeout(lock,300);});setInterval(fix,600);})();

// OCULTA-MANUAL
window.addEventListener("DOMContentLoaded",()=>{const i=document.getElementById("horarioDesejado");if(i){i.type="hidden";const w=i.closest(".field,.campo,.form-group,.box,.card,div,p,label");if(w&&!w.id&&!w.querySelector("button"))w.style.display="none";}});
setTimeout(()=>{const s=document.createElement("script");s.src="carimbo.js";document.body.appendChild(s);},50);

// BOTOES-HORARIOS
(function(){
  const HORAS_PADRAO = ["08:00","09:00","10:00","11:00","14:00","15:00","16:00","17:00"];
  function hojeBr(){
    const d = new Date();
    const dd = String(d.getDate()).padStart(2,"0");
    const mm = String(d.getMonth()+1).padStart(2,"0");
    const aa = d.getFullYear();
    return dd + "/" + mm + "/" + aa;
  }
  function montarBotoes(){
    const btnZap = Array.from(document.querySelectorAll("button,a")).find(el =>
      (el.innerText || "").toLowerCase().includes("whatsapp") || (el.innerText || "").toLowerCase().includes("agendar")
    );
    if(!btnZap || !btnZap.parentNode) return;
    if(document.getElementById("grade-horarios-andressa")) return;

    const wrap = document.createElement("div");
    wrap.id = "grade-horarios-andressa";
    wrap.style.cssText = "margin:10px 0 14px;padding:10px;border:1px solid #e5c6d6;border-radius:10px;background:#fff9fc;";

    const titulo = document.createElement("div");
    titulo.textContent = "Escolha um horário (" + hojeBr() + "):";
    titulo.style.cssText = "font-size:13px;font-weight:600;margin-bottom:8px;color:#333;";
    wrap.appendChild(titulo);

    const grid = document.createElement("div");
    grid.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";

    let inp = document.getElementById("horarioDesejado");
    if(!inp){
      inp = document.createElement("input");
      inp.type = "hidden";
      inp.id = "horarioDesejado";
      document.body.appendChild(inp);
    }

    HORAS_PADRAO.forEach(h => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = h;
      b.style.cssText = "padding:8px 10px;border-radius:8px;border:1px solid #d48fb3;background:#fff;color:#222;font-weight:600;cursor:pointer;";
      b.addEventListener("click", () => {
        grid.querySelectorAll("button").forEach(x => { if(!x.disabled) x.style.background = "#fff"; });
        b.style.background = "#ffd6ea";
        inp.value = hojeBr() + " às " + h;
        inp.dispatchEvent(new Event("change", {bubbles:true}));
      });
      grid.appendChild(b);
    });

    wrap.appendChild(grid);
    btnZap.parentNode.insertBefore(wrap, btnZap);

    document.querySelectorAll("input,label,div,p,section").forEach(el => {
      if(el.closest("#grade-horarios-andressa") || el.id === "grade-horarios-andressa") return;
      const txt = (el.innerText || el.placeholder || "").toLowerCase();
      if(el.id === "horarioDesejado" || txt.includes("quinta-feira às 14h30") || (txt.trim() === "horário desejado" && el.children.length <= 2)){
        if(el.tagName === "INPUT") el.type = "hidden";
        const box = el.closest(".card,.box,.field,.campo,div,p,section");
        if(box && !box.querySelector("button") && box.id !== "grade-horarios-andressa"){
          box.style.display = "none";
        }
      }
    });
  }

  window.addEventListener("load", () => { montarBotoes(); setTimeout(montarBotoes, 300); });
  setInterval(montarBotoes, 700);
})();
setTimeout(()=>{const s=document.createElement("script");s.src="slot_lock.js";document.body.appendChild(s);},50);

setTimeout(()=>{const s=document.createElement("script");s.src="slot_lock.js";document.body.appendChild(s);},50);
