(function(){
  const FONE = "5562996809114";
  const SINAL = 20;
  const brl = v => "R$ " + Math.max(0, Number(v) || 0).toFixed(2).replace(".", ",");
  function dados(){
    let servico = "Aplicação", unit = 90;
    const sel = document.querySelector(".item.selecionado,.item.ativo,.item.selected");
    if(sel){
      const t = (sel.innerText || "").trim().split("\n").filter(Boolean);
      if(t[0]) servico = t[0];
      const m = (sel.innerText || "").match(/R\$\s*([0-9]+(?:[.,][0-9]{1,2})?)/);
      if(m) unit = parseFloat(m[1].replace(",", "."));
    }
    const qEl = document.querySelector("input[type='number'],#quantidade,#qtd");
    const qtd = Math.max(1, parseInt(qEl ? qEl.value : "1", 10) || 1);
    const hEl = document.getElementById("horarioDesejado");
    const horario = (hEl && hEl.value.trim()) ? hEl.value.trim() : "A combinar";
    const obsEl = Array.from(document.querySelectorAll("input[type='text'],textarea")).find(e => e.id !== "horarioDesejado" && e.value.trim());
    const obs = obsEl ? obsEl.value.trim() : "A definir";
    const total = unit * qtd;
    const restante = Math.max(0, total - SINAL);
    return { servico, qtd, horario, obs, total, restante };
  }
  function msg(){
    const d = dados();
    return ["✨ *Solicitação de Agendamento — Nail Design Studio* ✨","","Olá! Gostaria de reservar meu horário:","","💅 *Serviço:* "+d.servico+" (Qtd: "+d.qtd+")","🕒 *Horário desejado:* "+d.horario,"🎨 *Formato / Observação:* "+d.obs,"","💰 *Resumo de Valores*","• *Valor total do serviço:* "+brl(d.total),"• *Pré-agendamento:* "+brl(SINAL),"• *Valor restante no dia do atendimento:* "+brl(d.restante),"","Aguardo a confirmação para realizar o pagamento do pré-agendamento e garantir meu horário. Obrigada!"].join("\n");
  }
  function abrirDireto(e){
    const alvo = e.target.closest("button,a,[role='button']");
    if(!alvo) return;
    const txt = ((alvo.innerText || "") + " " + (alvo.getAttribute("href") || "") + " " + (alvo.id || "")).toLowerCase();
    if(txt.includes("whatsapp") || txt.includes("agendar") || txt.includes("wa.me")){
      e.preventDefault();
      e.stopPropagation();
      if(typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      const url = "whatsapp://send?phone=" + FONE + "&text=" + encodeURIComponent(msg());
      const a = document.createElement("a");
      a.href = url;
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }
  window.addEventListener("click", abrirDireto, true);
})();
