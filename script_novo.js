const FOTOS=[
{t:"Aplicacao",s:"Acabamento delicado",img:""},
{t:"Banho de Gel",s:"Brilho e resistencia",img:""},
{t:"Esmaltacao em Gel",s:"Cor impecavel",img:""}
];
const SVC={
Aplicacao:{n:"Aplicacao",v:90,d:120},
Manutencao:{n:"Manutencao",v:70,d:90},
BanhoGel:{n:"Banho de Gel",v:70,d:90},
EsmaltacaoGel:{n:"Esmaltacao em Gel",v:60,d:60},
Reposicao:{n:"Reposicao de unhas",v:5,d:10,u:1}
};
const vit=document.getElementById("vitrine"),boxS=document.getElementById("cardsServicos"),sel=document.getElementById("servico");
if(vit){FOTOS.forEach(function(f){const d=document.createElement("div");d.className="foto-card";d.innerHTML='<div class="foto-tela">'+(f.img?'<img src="'+f.img+'" alt="'+f.t+'">':'<span><strong>'+f.t+'</strong><br><small>Foto pronta em breve</small></span>')+'</div><div class="foto-leg"><strong>'+f.t+'</strong><small>'+f.s+'</small></div>';d.onclick=function(){alert(f.t+" - "+f.s)};vit.appendChild(d)})}
if(boxS&&sel){Object.keys(SVC).forEach(function(k){const x=SVC[k],c=document.createElement("div");c.className="card-svc";c.setAttribute("data-k",k);c.innerHTML='<div><strong>'+x.n+'</strong><small>'+(x.u?"10 min/unha":x.d+" min")+'</small></div><span>'+(x.u?"R$ 5,00/unha":"R$ "+x.v+",00")+'</span>';c.onclick=function(){sel.value=k;sincronizar();const ag=document.getElementById("agendar");if(ag)ag.scrollIntoView()};boxS.appendChild(c)})}
function p2m(h){if(!h)return null;const p=h.split(":");return Number(p[0])*60+Number(p[1])}
function m2h(m){m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")}
function calc(){const k=sel?sel.value:"Aplicacao",x=SVC[k]||SVC.Aplicacao,q=Math.max(1,Number((document.getElementById("qtdUnhas")||{}).value||1)),v=x.u?x.v*q:x.v,d=x.u?x.d*q:x.d,dt=(document.getElementById("data")||{}).value||"",ini=p2m((document.getElementById("hora")||{}).value||"");return{k:k,x:x,q:q,v:v,d:d,dt:dt,ini:ini,fim:ini!==null?ini+d:null}}
function sincronizar(){const k=sel?sel.value:"Aplicacao",qb=document.getElementById("qtdBox");if(qb)qb.style.display=k==="Reposicao"?"block":"none";document.querySelectorAll(".card-svc").forEach(function(el){if(el.getAttribute("data-k")===k)el.classList.add("ativo");else el.classList.remove("ativo")});atualizar()}
function atualizar(){const r=calc(),rv=document.getElementById("resumoValor"),rd=document.getElementById("resumoDuracao"),rt=document.getElementById("resumoTermino"),cf=document.getElementById("conflito");if(rv)rv.textContent="R$ "+r.v.toFixed(2).replace(".",",");if(rd)rd.textContent=r.d+" min";if(rt)rt.textContent=r.fim!==null?m2h(r.fim):"--:--";let res=[];try{res=JSON.parse(localStorage.getItem("res_andressa")||"[]")}catch(e){res=[]}const temConf=Boolean(r.dt&&r.ini!==null&&res.some(function(a){return a.dt===r.dt&&r.ini<a.fim&&r.fim>a.ini}));if(cf)cf.style.display=temConf?"block":"none"}
function copiarPix(){const el=document.getElementById("chavePix"),msg=document.getElementById("msgPix"),txt=el?el.textContent:"";if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).catch(function(){});if(msg)msg.textContent="Chave copiada!"}
function enviarWhatsApp(){const n=((document.getElementById("nome")||{}).value||"").trim()||"Cliente",r=calc();if(r.dt&&r.ini!==null){let res=[];try{res=JSON.parse(localStorage.getItem("res_andressa")||"[]")}catch(e){res=[]}res.push({dt:r.dt,ini:r.ini,fim:r.fim});try{localStorage.setItem("res_andressa",JSON.stringify(res))}catch(e){}atualizar()}const msg="Ola, Andressa! Meu nome e "+n+". Servico: "+r.x.n+(r.x.u?" ("+r.q+" unhas)":"")+" | Valor: R$ "+r.v.toFixed(2).replace(".",",")+" | Duracao: "+r.d+" min"+(r.dt?" | Data: "+r.dt:"")+(r.ini!==null?" | Hora: "+m2h(r.ini):"")+" | Sinal Pix: R$ 20,00";window.open("https://wa.me/5562996809114?text="+encodeURIComponent(msg),"_blank")}
sincronizar();
