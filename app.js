var FOTOS=[{t:"Aplicação",s:"Acabamento delicado"},{t:"Banho de Gel",s:"Brilho e resistência"},{t:"Esmaltação em Gel",s:"Cor impecavel"}];
var SVC={Aplicação:{n:"Aplicação",v:90,d:120},Manutenção:{n:"Manutenção",v:90,d:90},BanhoGel:{n:"Banho de Gel",v:70,d:90},EsmaltaçãoGel:{n:"Esmaltação em Gel",v:60,d:60},Reposição:{n:"Reposição de unhas",v:5,d:10,u:1}};
function p2m(h){if(!h)return null;var p=h.split(":");return Number(p[0])*60+Number(p[1])}
function m2h(m){m=((m%1440)+1440)%1440;var a=String(Math.floor(m/60)),b=String(m%60);return(a.length<2?"0"+a:a)+":"+(b.length<2?"0"+b:b)}
function fmtDur(m){m=Math.max(0,Number(m)||0);var h=Math.floor(m/60),min=m%60;if(h>0&&min>0)return h+"h "+min+"min";if(h>0)return h+"h";return min+"min";}function calc(){var sel=document.getElementById("servico"),k=sel?sel.value:"Aplicação",x=SVC[k]||SVC.Aplicação,qEl=document.getElementById("qtdUnhas"),q=Math.min(10,Math.max(1,Number(qEl&&qEl.value?qEl.value:1))),v=(x.u?x.v*q:(q>1?x.v*q:x.v)),d=(x.u?x.d*q:(q>1?x.d*q:x.d)),dtEl=document.getElementById("data"),hrEl=document.getElementById("hora"),dt=dtEl?dtEl.value:"",ini=p2m(hrEl?hrEl.value:"");return{k:k,x:x,q:q,v:v,d:d,dt:dt,ini:ini,fim:ini!==null?ini+d:null}}
function sincronizar(){var sel=document.getElementById("servico"),k=sel?sel.value:"Aplicação",qb=document.getElementById("qtdBox");if(qb)qb.style.display=k==="Reposição"?"block":"none";var cs=document.querySelectorAll(".card-svc");for(var i=0;i<cs.length;i++){if(cs[i].getAttribute("data-k")===k)cs[i].classList.add("ativo");else cs[i].classList.remove("ativo")}sincronizar()}
function sincronizar(){var r=calc(),rv=document.getElementById("resumoValor"),rd=document.getElementById("resumoDuracao"),rt=document.getElementById("resumoTermino"),cf=document.getElementById("conflito");if(rv)rv.textContent="R$ "+r.v.toFixed(2).replace(".",",");if(rd)rd.textContent=fmtDur(r.d);if(rt)rt.textContent=r.fim!==null?m2h(r.fim):"--:--";var res=[];try{res=JSON.parse(localStorage.getItem("res_andressa")||"[]")}catch(e){res=[]}var conf=false;if(r.dt&&r.ini!==null){for(var i=0;i<res.length;i++){var a=res[i];if(a.dt===r.dt&&r.ini<a.fim&&r.fim>a.ini){conf=true;break}}}if(cf)cf.style.display=conf?"block":"none"}
function copiarPix(){var el=document.getElementById("chavePix"),msg=document.getElementById("msgPix"),txt=el?el.textContent:"";if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).catch(function(){})}var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(ta);if(msg)msg.textContent="Chave copiada!"}
function enviarWhatsApp(){var nEl=document.getElementById("nome"),n=(nEl&&nEl.value?nEl.value.trim():"")||"Cliente",r=calc();if(r.dt&&r.ini!==null){var res=[];try{res=JSON.parse(localStorage.getItem("res_andressa")||"[]")}catch(e){res=[]}res.push({dt:r.dt,ini:r.ini,fim:r.fim});try{localStorage.setItem("res_andressa",JSON.stringify(res))}catch(e){}sincronizar()}var qN=Number((document.getElementById("qtdUnhas")||{}).value||1),nA=((document.getElementById("nomesAtendidas")||{}).value||"").trim(),dS=(document.getElementById("dataSubsequente")||{}).value||"";var msg="Ola, Andressa! Meu nome e "+n+". Servico: "+r.x.n+(r.x.u?" ("+r.q+" unhas)":"")+" | Valor: R$ "+r.v.toFixed(2).replace(".",",")+" | Duracao: "+fmtDur(r.d)+(r.ini!==null?" | Hora: "+m2h(r.ini):"")+" | Sinal Pix: R$ 20,00";window.open("https://wa.me/5562996809114?text="+encodeURIComponent(msg),"_blank")}
function montar(){var vit=document.getElementById("vitrine"),boxS=document.getElementById("cardsServicos"),sel=document.getElementById("servico");if(vit){vit.innerHTML="";for(var i=0;i<FOTOS.length;i++){(function(f){var d=document.createElement("div");d.className="foto-card";d.innerHTML='<div class="foto-tela"><span><strong>'+f.t+'</strong><br><small>Toque para ampliar</small></span></div><div class="foto-leg"><strong>'+f.t+'</strong><small>'+f.s+'</small></div>';d.onclick=function(){alert(f.t+" - "+f.s)};vit.appendChild(d)})(FOTOS[i])}}if(sel){var ks0=Object.keys(SVC);sel.innerHTML="";for(var m=0;m<ks0.length;m++){var k0=ks0[m],o0=document.createElement("option");o0.value=k0;o0.textContent=SVC[k0].n;sel.appendChild(o0)}}if(boxS&&sel){boxS.innerHTML="";var ks=Object.keys(SVC);for(var j=0;j<ks.length;j++){(function(k){var x=SVC[k],c=document.createElement("div");c.className="card-svc";c.setAttribute("data-k",k);c.innerHTML='<div><strong>'+x.n+'</strong><small>'+(x.u?"10 min/unha":fmtDur(x.d))+'</small></div><span>'+(x.u?"R$ 5,00/unha":"R$ "+x.v+",00")+'</span>';c.onclick=function(){sel.value=k;sincronizar();var ag=document.getElementById("agendar");if(ag&&ag.scrollIntoView)ag.scrollIntoView()};boxS.appendChild(c)})(ks[j])}}sincronizar()}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",montar)}else{montar()}
function proxDia(d){if(!d)return"";var p=d.split("-");if(p.length!==3)return"";var x=new Date(+p[0],+p[1]-1,+p[2]+1);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")}function fmtDataBr(d){if(!d)return"--/--/----";var p=String(d).split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:d}function limitarHoraJanela(el){if(!el||!el.value)return;var p=el.value.split(":");if(p.length<2)return;var m=Number(p[0])*60+Number(p[1]);if(isNaN(m))return;if(m<480){el.value="08:00"}else if(m>1200){el.value="21:00"}}function calcEncaixe(r){var lim=1200,ini=r.ini!==null?r.ini:480,dur=r.d||0,fim=ini+dur,restMin=Math.max(0,fim-lim),dispMin=Math.max(0,lim-ini),unitMin=r.x&&r.x.d?r.x.d:60,cabemHoje=Math.floor(dispMin/unitMin),restamOutra=restMin>0?Math.ceil(restMin/unitMin):0;return{fim:fim,restMin:restMin,cabemHoje:cabemHoje,restamOutra:restamOutra}}function abrirRevisao(){var qNow=Number((document.getElementById("qtdUnhas")||{}).value||1),rtEl=document.getElementById("resumoTermino");if(rtEl)rtEl.style.display=qNow>5?"none":"";limitarHoraJanela(document.getElementById("hora"));limitarHoraJanela(document.getElementById("horaSubsequente"));var r=calc(),b=document.getElementById("painelRevisao"),t=document.getElementById("revResumo"),e=document.getElementById("revGrupoExtra"),sub=document.getElementById("dataSubsequente"),n=(document.getElementById("nome")||{}).value||"Cliente";if(!b||!t)return;var tm=r.ini!==null&&typeof m2h==="function"?m2h(r.fim):"--:--";var hs=(document.getElementById("horaSubsequente")||{}).value||"";var hp=hs||(r.ini!==null&&typeof m2h==="function"?m2h(r.ini):"--:--");var dx=r.q>5?(sub&&sub.value?sub.value:proxDia(r.dt)):r.dt;var enc=calcEncaixe(r),fimStr=typeof m2h==="function"?m2h(enc.fim):"--:--",infoEnc=enc.restamOutra>0?"<br><span style=\"color:#9e2a5b\">Passa das 21:00 (até "+fimStr+"): cabem ~<b>"+enc.cabemHoje+"</b> no dia e restam ~<b>"+enc.restamOutra+"</b> p/ outra data</span>":"<br>Término estimado: <b>"+fimStr+"</b> (cabem ~<b>"+enc.cabemHoje+"</b>)";var lh=(r.q>5?"Início prévio: <b>"+hp+"</b>":"Até <b>"+tm+"</b>")+infoEnc;t.innerHTML="Cliente: <b>"+n+"</b><br>Serviço: <b>"+r.x.n+"</b> ("+r.q+" unhas)<br>Total: <b>R$ "+r.v.toFixed(2).replace(".",",")+"</b><br>Data: <b>"+fmtDataBr(dx)+"</b> • "+lh+"";if(e){e.style.display=r.q>5?"block":"none";if(r.q>5&&sub&&!sub.value&&r.dt)sub.value=proxDia(r.dt)}b.style.display="block"}function ligarEventos(){var s=document.getElementById("servico"),q=document.getElementById("qtdUnhas"),d=document.getElementById("data"),h=document.getElementById("hora");if(s){s.onchange=sincronizar;s.oninput=sincronizar}if(q){q.onchange=sincronizar;q.oninput=sincronizar}if(d){d.onchange=sincronizar;d.oninput=sincronizar}if(h){h.onchange=function(){limitarHoraJanela(h);sincronizar()};h.oninput=function(){limitarHoraJanela(h);sincronizar()}}var bPix=document.getElementById("btnCopiarPix")||document.querySelector("[onclick*='copiarPix']");var bAg=document.getElementById("agendar");if(bAg)bAg.onclick=abrirRevisao;if(bPix)bPix.onclick=copiarPix;var bWpp=document.getElementById("btnWhatsApp")||document.querySelector("[onclick*='enviarWhatsApp']");if(bWpp)bWpp.onclick=enviarWhatsApp}
var _montar=montar;montar=function(){_montar();ligarEventos()};ligarEventos();

montarGrade=function(r){var ini=r.ini!==null?r.ini:890,dur=r.d||0,unit=r.x&&r.x.d?r.x.d:120,total=Math.max(1,Math.ceil(dur/unit)),cur=ini,out=[],extra=false,prevFim=ini;for(var i=0;i<total;i++){var sMin=cur,eMin=sMin+unit;if(eMin>1200){if(!extra&&prevFim<=1140&&eMin<=1260){extra=true}else{break}}out.push((typeof m2h==="function"?m2h(sMin):sMin)+"/ "+(typeof m2h==="function"?m2h(eMin):eMin));prevFim=eMin;cur=eMin+(i<total-1?10:0)}return{blocos:out,encaixados:out.length,restam:Math.max(0,total-out.length),extra:extra}};

montarGrade=function(r){
  var ini=r.ini!==null?r.ini:890,dur=r.d||0,unit=r.x&&r.x.d?r.x.d:120,total=Math.max(1,Math.ceil(dur/unit)),cur=ini,out=[],extra=false,prevFim=ini;
  for(var i=0;i<total;i++){
    var sMin=cur,eMin=sMin+unit;
    if(eMin>1200){if(!extra&&prevFim<=1140&&eMin<=1260){extra=true}else{break}}
    var h1=typeof m2h==="function"?m2h(sMin):sMin,h2=typeof m2h==="function"?m2h(eMin):eMin;
    out.push("Unha "+(i+1)+": "+h1+" / "+h2);
    prevFim=eMin;cur=eMin+(i<total-1?10:0);
  }
  return{blocos:out,encaixados:out.length,restam:Math.max(0,total-out.length),extra:extra};
};
var _origRev=window.abrirRevisao;
function abrirRevisao(){var r=typeof calc==="function"?calc():null,box=document.getElementById("painelRevisao"),res=document.getElementById("revResumo"),ext=document.getElementById("revGrupoExtra"),sub=document.getElementById("dataSubsequente"),nomeEl=document.getElementById("nome"),cli=(nomeEl&&nomeEl.value?nomeEl.value.trim():"")||"Cliente";if(!r||!box||!res)return;if(ext){ext.style.display=r.q>5?"block":"none";if(r.q>5&&sub&&!sub.value&&r.dt&&typeof proxDia==="function")sub.value=proxDia(r.dt);}var dtFmt=typeof fmtDataBr==="function"?fmtDataBr(r.dt):(r.dt||"--/--/----");var av20="Término padrão das atividades: <b>21:00</b> (exceção: se encerrar até 19:00, estende apenas 1 atendimento até no máximo 21:00; se encerrar às 19:05 ou depois, não estende; os demais atendimentos/pessoas ficam para o dia subsequente ou data escolhida).";res.innerHTML="Cliente: <b>"+cli+"</b><br>Serviço: <b>"+r.x.n+"</b> ("+r.q+(r.q===1?" unha":" unhas")+")<br>Total: <b>R$ "+r.v.toFixed(2).replace(".",",")+"</b><br>Data: <b>"+dtFmt+"</b><br>"+av20;box.style.display="block";}

function abrirRevisao(){var r=typeof calc==="function"?calc():null,box=document.getElementById("painelRevisao"),res=document.getElementById("revResumo"),ext=document.getElementById("revGrupoExtra"),sub=document.getElementById("dataSubsequente"),nomeEl=document.getElementById("nome"),cli=(nomeEl&&nomeEl.value?nomeEl.value.trim():"")||"Cliente";if(!r||!box||!res)return;if(ext){ext.style.display=r.q>5?"block":"none";if(r.q>5&&sub&&!sub.value&&r.dt&&typeof proxDia==="function")sub.value=proxDia(r.dt);}var dtFmt=typeof fmtDataBr==="function"?fmtDataBr(r.dt):(r.dt||"--/--/----");var av20="Término padrão das atividades: <b>21:00</b> (exceção: se encerrar até 19:00, estende apenas 1 atendimento até no máximo 21:00; se encerrar às 19:05 ou depois, não estende; os demais atendimentos/pessoas ficam para o dia subsequente ou data escolhida).";res.innerHTML="Cliente: <b>"+cli+"</b><br>Serviço: <b>"+r.x.n+"</b> ("+r.q+(r.q===1?" unha":" unhas")+")<br>Total: <b>R$ "+r.v.toFixed(2).replace(".",",")+"</b><br>Data: <b>"+dtFmt+"</b><br>"+av20;box.style.display="block";}

function abrirRevisao(){var r=typeof calc==="function"?calc():null,box=document.getElementById("painelRevisao"),res=document.getElementById("revResumo"),ext=document.getElementById("revGrupoExtra"),sub=document.getElementById("dataSubsequente"),nomeEl=document.getElementById("nome"),cli=(nomeEl&&nomeEl.value?nomeEl.value.trim():"")||"Cliente";if(!r||!box||!res)return;if(ext){ext.style.display=r.q>5?"block":"none";if(r.q>5&&sub&&!sub.value&&r.dt&&typeof proxDia==="function")sub.value=proxDia(r.dt);}var dtFmt=typeof fmtDataBr==="function"?fmtDataBr(r.dt):(r.dt||"--/--/----");var av20="Término padrão das atividades: <b>21:00</b> (exceção: se encerrar até 19:00, estende apenas 1 atendimento até no máximo 21:00; se encerrar às 19:05 ou depois, não estende; os demais atendimentos/pessoas ficam para o dia subsequente ou data escolhida).";res.innerHTML="Cliente: <b>"+cli+"</b><br>Serviço: <b>"+r.x.n+"</b> ("+r.q+(r.q===1?" unha":" unhas")+")<br>Total: <b>R$ "+r.v.toFixed(2).replace(".",",")+"</b><br>Data: <b>"+dtFmt+"</b><br>"+av20;box.style.display="block";}

(function(){
  var HORAS=["08:00","10:00","13:00","15:00","17:00","19:00","21:00"];
  function montarBotoes(){
    var box=document.getElementById("gradeHorariosFixos");
    var hMain=document.getElementById("hora");
    var hSub=document.getElementById("horaSubsequente");
    if(!box||!hMain||box.dataset.pronto)return;
    box.dataset.pronto="1";
    HORAS.forEach(function(hr){
      var b=document.createElement("button");
      b.type="button";
      b.textContent=hr;
      b.style.cssText="padding:6px 10px;border-radius:8px;border:1px solid #9e2a5b;background:#fff;color:#9e2a5b;font-weight:600;cursor:pointer";
      b.onclick=function(){
        var ext=document.getElementById("revGrupoExtra");
        var alvo=(ext&&ext.style.display!=="none"&&hSub&&document.activeElement===hSub)?hSub:hMain;
        alvo.value=hr;
        alvo.dispatchEvent(new Event("change",{bubbles:true}));
        if(typeof sincronizar==="function")sincronizar();
        if(typeof abrirRevisao==="function"&&document.getElementById("painelRevisao")&&document.getElementById("painelRevisao").style.display!=="none")abrirRevisao();
      };
      box.appendChild(b);
    });
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",montarBotoes);}else{montarBotoes();}
})();

function abrirRevisao(){var r=typeof calc==="function"?calc():null,box=document.getElementById("painelRevisao"),res=document.getElementById("revResumo"),ext=document.getElementById("revGrupoExtra"),sub=document.getElementById("dataSubsequente"),hSub=document.getElementById("horaSubsequente"),hMain=document.getElementById("hora"),nomeEl=document.getElementById("nome"),cli=(nomeEl&&nomeEl.value?nomeEl.value.trim():"")||"Cliente";if(!r||!box||!res)return;if(ext){ext.style.display=r.q>5?"block":"none";if(r.q>5&&sub&&!sub.value&&r.dt&&typeof proxDia==="function")sub.value=proxDia(r.dt);}var dtEx=r.q>5?(sub&&sub.value?sub.value:(typeof proxDia==="function"?proxDia(r.dt):r.dt)):r.dt;var dtFmt=typeof fmtDataBr==="function"?fmtDataBr(dtEx):(dtEx||"--/--/----");var hrEx=r.q>5?(hSub&&hSub.value?hSub.value:(hMain&&hMain.value?hMain.value:"--:--")):(hMain&&hMain.value?hMain.value:"--:--");res.innerHTML="Cliente: <b>"+cli+"</b><br>Serviço: <b>"+r.x.n+"</b> ("+r.q+(r.q===1?" unha":" unhas")+")<br>Total: <b>R$ "+r.v.toFixed(2).replace(".",",")+"</b><br>Data: <b>"+dtFmt+"</b> • Horário: <b>"+hrEx+"</b>";box.style.display="block";};

(function(){
  var SIM_OCUPADOS={};
  function getOcupadosDia(dt){
    var map={};
    for(var k in SIM_OCUPADOS){if(SIM_OCUPADOS[k])map[k]=true;}
    try{
      var raw=localStorage.getItem("res_andressa");
      if(raw){
        var arr=JSON.parse(raw);
        if(Array.isArray(arr)){
          arr.forEach(function(it){
            if(it&&it.data===dt&&it.hora)map[it.hora]=true;
          });
        }
      }
    }catch(e){}
    return map;
  }
  function atualizarGradeOcupacao(){
    var box=document.getElementById("gradeHorariosFixos");
    var dtEl=document.getElementById("data");
    var hEl=document.getElementById("hora");
    if(!box)return;
    var ocup=getOcupadosDia(dtEl?dtEl.value:"");
    var btns=box.querySelectorAll("button");
    var proxLivre="";
    btns.forEach(function(b){
      var hr=b.textContent.trim();
      var busy=!!ocup[hr];
      b.disabled=busy;
      b.style.opacity=busy?"0.45":"1";
      b.style.textDecoration=busy?"line-through":"none";
      b.style.background=busy?"#f2ecee":"#fff";
      if(!busy&&!proxLivre)proxLivre=hr;
    });
    var aviso=document.getElementById("avisoHorarioOcupado");
    if(!aviso){
      aviso=document.createElement("div");
      aviso.id="avisoHorarioOcupado";
      aviso.style.cssText="font-size:13px;color:#9e2a5b;margin:4px 0 8px";
      box.parentNode.insertBefore(aviso,box.nextSibling);
    }
    if(hEl&&ocup[hEl.value]){
      aviso.textContent="Horário "+hEl.value+" já agendado neste dia."+(proxLivre?" Próximo disponível: "+proxLivre+".":"");
    }else{
      aviso.textContent="";
    }
  }
  var _origSync=window.sincronizar;
  window.sincronizar=function(){
    if(typeof _origSync==="function")_origSync();
    atualizarGradeOcupacao();
  };
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",atualizarGradeOcupacao);}else{atualizarGradeOcupacao();}
})();

(function(){
  function getOcupadosDia(dt){
    var map={};
    try{
      var raw=localStorage.getItem("res_andressa");
      if(raw){
        var arr=JSON.parse(raw);
        if(Array.isArray(arr)){
          arr.forEach(function(it){
            if(it&&it.data===dt&&it.hora)map[it.hora]=true;
          });
        }
      }
    }catch(e){}
    return map;
  }
  function aplicarOpcao2(){
    var box=document.getElementById("gradeHorariosFixos");
    var dtEl=document.getElementById("data");
    var hEl=document.getElementById("hora");
    if(!box)return;
    var ocup=getOcupadosDia(dtEl?dtEl.value:"");
    var btns=box.querySelectorAll("button");
    var proxLivre="";
    btns.forEach(function(b){
      var hr=b.dataset.hr||b.textContent.replace(" (Ocupado)","").trim();
      b.dataset.hr=hr;
      var busy=!!ocup[hr];
      b.disabled=busy;
      b.textContent=busy?hr+" (Ocupado)":hr;
      b.style.opacity=busy?"0.5":"1";
      b.style.textDecoration=busy?"line-through":"none";
      b.style.background=busy?"#f2ecee":(hEl&&hEl.value===hr?"#9e2a5b":"#fff");
      b.style.color=busy?"#777":(hEl&&hEl.value===hr?"#fff":"#9e2a5b");
      if(!busy&&!proxLivre)proxLivre=hr;
    });
    var aviso=document.getElementById("avisoHorarioOcupado");
    if(!aviso){
      aviso=document.createElement("div");
      aviso.id="avisoHorarioOcupado";
      aviso.style.cssText="font-size:13px;font-weight:600;color:#9e2a5b;margin:4px 0 8px";
      box.parentNode.insertBefore(aviso,box.nextSibling);
    }
    if(hEl&&ocup[hEl.value]){
      aviso.textContent="O horário "+hEl.value+" já está reservado neste dia. Próximo horário livre: "+(proxLivre||"nenhum nesta data")+".";
    }else{
      aviso.textContent="";
    }
  }
  var _prevSync=window.sincronizar;
  window.sincronizar=function(){
    if(typeof _prevSync==="function")_prevSync();
    aplicarOpcao2();
  };
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",aplicarOpcao2);}else{aplicarOpcao2();}
})();

(function(){
  var HORAS=["08:00","10:00","13:00","15:00","17:00","19:00","21:00"];
  function horaAtiva(){
    var qEl=document.getElementById("qtd")||document.getElementById("quantidade");
    var q=qEl?parseInt(qEl.value,10)||1:1;
    var ext=document.getElementById("revGrupoExtra");
    var hMain=document.getElementById("hora");
    var hSub=document.getElementById("horaSubsequente");
    if(q>5&&ext&&ext.style.display!=="none"&&hSub&&hSub.value)return hSub.value;
    return (hMain&&hMain.value)||"";
  }
  function pintarBotoes(){
    var box=document.getElementById("gradeHorariosFixos");
    if(!box)return;
    var ativa=horaAtiva();
    box.querySelectorAll("button").forEach(function(b){
      if(b.disabled)return;
      var hr=b.dataset.hr||b.textContent.trim();
      b.dataset.hr=hr;
      var sel=(hr===ativa);
      b.setAttribute("aria-pressed",sel?"true":"false");
      b.style.background=sel?"#9e2a5b":"#ffffff";
      b.style.color=sel?"#ffffff":"#7a1640";
      b.style.borderColor="#9e2a5b";
    });
  }
  function fixarHoraNaRevisao(){
    var res=document.getElementById("revResumo");
    var ativa=horaAtiva();
    if(!res||!ativa)return;
    res.innerHTML=res.innerHTML.replace(/Hor[aá]rio:\s*<b>[^<]*<\/b>/i,"Horário: <b>"+ativa+"</b>");
  }
  document.addEventListener("click",function(ev){
    var btn=ev.target&&ev.target.closest?ev.target.closest("#gradeHorariosFixos button"):null;
    if(!btn||btn.disabled)return;
    var hr=btn.dataset.hr||btn.textContent.trim();
    var hMain=document.getElementById("hora");
    var hSub=document.getElementById("horaSubsequente");
    var qEl=document.getElementById("qtd")||document.getElementById("quantidade");
    var q=qEl?parseInt(qEl.value,10)||1:1;
    var alvo=(q>5&&hSub&&document.activeElement===hSub)?hSub:hMain;
    if(alvo){
      alvo.value=hr;
      alvo.dispatchEvent(new Event("change",{bubbles:true}));
    }
    setTimeout(function(){
      if(alvo&&alvo.value!==hr)alvo.value=hr;
      pintarBotoes();
      fixarHoraNaRevisao();
    },30);
  },true);
  var _rev=window.abrirRevisao;
  if(typeof _rev==="function"){
    window.abrirRevisao=function(){
      var r=_rev.apply(this,arguments);
      setTimeout(function(){pintarBotoes();fixarHoraNaRevisao();},30);
      return r;
    };
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",pintarBotoes);}else{pintarBotoes();}
})();

(function(){
  function aplicarVisualEstudio(){
    var root=document.documentElement;
    ["--bg","--fundo","--cor-fundo","--primary","--primaria","--accent","--vinho","--rosa"].forEach(function(v){
      root.style.setProperty(v,"#2b1e19","important");
    });
    document.body.style.setProperty("background","radial-gradient(circle at 88% 8%,rgba(196,136,112,.22),transparent 42%),linear-gradient(180deg,#faf6f3 0%,#f1e6de 100%)","important");
    document.body.style.setProperty("color","#2a1f1b","important");
    document.body.style.setProperty("font-family","\"Plus Jakarta Sans\",-apple-system,BlinkMacSystemFont,sans-serif","important");

    document.querySelectorAll("h1,h2,h3").forEach(function(el){
      el.style.setProperty("font-family","\"Cormorant Garamond\",Georgia,serif","important");
      el.style.setProperty("color","#2a1f1b","important");
    });

    document.querySelectorAll("button,a").forEach(function(el){
      if(el.closest && el.closest("#gradeHorariosFixos"))return;
      var txt=(el.textContent||"").trim().toLowerCase();
      if(txt.indexOf("agendar")!==-1 || txt.indexOf("redes")!==-1 || txt.indexOf("pix")!==-1 || txt.indexOf("whatsapp")!==-1 || el.tagName==="BUTTON"){
        el.style.setProperty("background","#2b1e19","important");
        el.style.setProperty("color","#ffffff","important");
        el.style.setProperty("border-color","#2b1e19","important");
        el.style.setProperty("border-radius","12px","important");
      }
    });

    document.querySelectorAll("div,section,article").forEach(function(el){
      var bg=el.style.background || el.style.backgroundColor || "";
      if(bg.indexOf("linear-gradient")!==-1 || bg.indexOf("pink")!==-1 || bg.indexOf("rose")!==-1 || bg.indexOf("255,")!==-1){
        el.style.setProperty("background","#ffffff","important");
        el.style.setProperty("border-color","#e5d5ca","important");
      }
    });

    document.querySelectorAll("select").forEach(function(s){
      s.style.setProperty("height","36px","important");
      s.style.setProperty("padding","4px 10px","important");
      s.style.setProperty("font-size","14px","important");
      s.style.setProperty("background","#ffffff","important");
      s.style.setProperty("color","#2a1f1b","important");
      s.style.setProperty("border-color","#d5bfb0","important");
      s.style.setProperty("border-radius","12px","important");
    });

    document.querySelectorAll("#gradeHorariosFixos button:not(:disabled)").forEach(function(b){
      var sel=b.getAttribute("aria-pressed")==="true";
      b.style.setProperty("background",sel?"#2b1e19":"#ffffff","important");
      b.style.setProperty("color",sel?"#ffffff":"#2a1f1b","important");
      b.style.setProperty("border","1px solid "+(sel?"#2b1e19":"#d5bfb0"),"important");
      b.style.setProperty("border-radius","12px","important");
    });
  }
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",function(){setTimeout(aplicarVisualEstudio,50);});
  }else{
    setTimeout(aplicarVisualEstudio,50);
  }
  document.addEventListener("click",function(){setTimeout(aplicarVisualEstudio,40);},true);
})();
