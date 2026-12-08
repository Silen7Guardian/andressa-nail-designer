(function(){
  const PIN = "1234", KEY = "andressa_carimbados";
  const br = s => String(s||"").replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, "$3/$2/$1");
  const getB = () => { try { return JSON.parse(localStorage.getItem(KEY)||"[]"); } catch(e){ return []; } };
  const setB = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch(e){} };
  const q = new URLSearchParams(location.search), slot = (q.get("carimbar")||"").trim(), pin = (q.get("pin")||"").trim();
  if(slot && pin === PIN){ const a = getB(); [slot, br(slot)].forEach(x => { if(x && !a.includes(x)) a.push(x); }); setB(a); }
  if(q.get("limpar") === PIN) setB([]);
  function hideManual(){
    document.querySelectorAll("input,label,div,p,section").forEach(el=>{
      const txt=(el.innerText||el.placeholder||"").toLowerCase();
      if(el.id==="horarioDesejado"||txt.includes("quinta-feira às 14h30")||(txt.trim()==="horário desejado"&&el.children.length<=2)){
        if(el.tagName==="INPUT") el.type="hidden";
        const box=el.closest(".card,.box,.field,.campo,div,p,section");
        if(box&&!box.querySelector("button")&&box.id!=="bloco-agenda-andressa") box.style.display="none";
      }
    });
  }
  function getHora(){
    const i=document.getElementById("horarioDesejado");
    let v=(i&&i.value)||"";
    if(!v){ const m=(document.body.innerText||"").match(/\b([01]?\d|2[0-3]):[0-5]\d\b/); if(m) v=m[0]; }
    v=br(v).trim();
    if(!v||/combinar/i.test(v)) return "";
    if(!/\d{2}\/\d{2}\/\d{4}/.test(v)){
      const d=new Date(), dd=String(d.getDate()).padStart(2,"0"), mm=String(d.getMonth()+1).padStart(2,"0"), aa=d.getFullYear();
      v=dd+"/"+mm+"/"+aa+"_"+v;
    } else { v=v.replace(" às ","_"); }
    return v;
  }
  function buildCarimboUrl(ch){
    const base = location.pathname.endsWith("/") ? location.pathname : location.pathname.replace(/[^/]*$/, "/");
    return location.origin + base + "nail-design.html?carimbar=" + encodeURIComponent(ch) + "&pin=" + PIN;
  }
  function addLink(u){
    if(!u||!/wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(u)) return u;
    const ch=getHora(); if(!ch) return u;
    const lk=buildCarimboUrl(ch);
    try{
      const x=new URL(u); let tx=br(x.searchParams.get("text")||"");
      if(!tx.includes("carimbar=")) tx+="\n\nCarimbar horario: "+lk;
      x.searchParams.set("text",tx); return x.toString();
    }catch(e){ return u; }
  }
  const wo=window.open; if(wo) window.open=(u,t,f)=>{ hideManual(); return wo.call(window,addLink(u),t,f); };
  document.addEventListener("click",e=>{ hideManual(); const a=e.target.closest("a"); if(a&&a.href) a.href=addLink(a.href); },true);
  function lock(){
    hideManual();
    if(typeof pintarHoras==="function") try{pintarHoras();}catch(e){}
    const bq=getB(); if(!bq.length) return;
    document.querySelectorAll("button").forEach(b=>{
      const tx=(b.innerText||"").trim();
      if(/^\d{1,2}:\d{2}$/.test(tx)&&bq.some(c=>c===tx||c.endsWith("_"+tx)||c.endsWith(" "+tx))){
        b.disabled=true; b.style.opacity="0.4"; b.style.textDecoration="line-through"; b.style.pointerEvents="none";
      }
    });
  }
  window.addEventListener("load",()=>{ lock(); setTimeout(lock,300); });
  setInterval(hideManual,600);
})();
