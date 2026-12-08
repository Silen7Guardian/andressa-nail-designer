(function () {
  const CFG = { pin: "1234", sinal: 20, pix: "(62) 994993591", tag: "\n\nCarimbar horario: " };
  const brl = (v) => "R$ " + Number(v || 0).toFixed(2).replace(".", ",");
  const hoje = () => { const d = new Date(); return [d.getDate(), d.getMonth() + 1, d.getFullYear()].map(n => String(n).padStart(2, "0")).join("/"); };
  function linkCarimbo(h) {
    let v = String(h || "").trim();
    if (!v || /combinar/i.test(v)) { const m = (document.body.innerText || "").match(/\b([01]?\d|2[0-3]):[0-5]\d\b/); if (m) v = m[0]; }
    if (!v || /combinar/i.test(v)) return "";
    v = /\d{2}\/\d{2}\/\d{4}/.test(v) ? v.replace(" às ", "_") : hoje() + "_" + v;
    return location.origin + location.pathname + "?carimbar=" + encodeURIComponent(v) + "&pin=" + CFG.pin;
  }
  function pegarInfo() {
    const txt = document.body.innerText || "";
    const inps = Array.from(document.querySelectorAll("input,textarea,select"));
    let qtd = "1", obs = "";
    inps.forEach(el => {
      const d = ((el.placeholder||"")+(el.name||"")+(el.id||"")+((el.closest("label,div,.campo,.field,.box")||{}).innerText||"")).toLowerCase();
      const v = (el.value || "").trim();
      if (!v) return;
      if (el.type === "number" || /qtd|quant|aplic|unha/i.test(d)) qtd = v;
      else if (/formato|obs|observ|cor|amendoada|quadrada|bailarina/i.test(d)) obs = v;
    });
    const mEq = txt.match(/([A-Za-zÀ-ÿ0-9\s\-]+?)\s*[×x*]\s*(\d+)\s*=\s*R\$\s*([0-9.,]+)/i);
    let srv = mEq ? mEq[1].trim() : "";
    let totNum = mEq ? Number(mEq[3].replace(/\./g, "").replace(",", ".")) : 0;
    if (!srv) {
      const mSrv = txt.match(/(Esmalta[çc][ãa]o em Gel|Reposi[çc][ãa]o da unha|Manuten[çc][ãa]o|Alongamento|Banho de gel|Blindagem)[^\n]*/i);
      srv = mSrv ? mSrv[0].trim() : "Serviço de Nail Design";
    }
    if (!totNum) {
      const mPreco = txt.match(new RegExp(srv.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]{0,80}?R\\$\\s*([0-9.,]+)", "i"));
      if (mPreco) totNum = Number(mPreco[1].replace(/\./g, "").replace(",", ".")) * (Number(qtd) || 1);
    }
    return { srv, qtd, obs, tot: totNum > 0 ? brl(totNum) : "A confirmar" };
  }
  function msgTexto(lk) {
    const h = ((document.getElementById("horarioDesejado") || {}).value || "").trim() || "A combinar";
    const i = pegarInfo();
    return [
      "💅✨ *Olá, Andressa! Chegou um novo pedido de agendamento!* ✨🌸",
      "Tudo pronto para deixar as unhas impecáveis por aqui! 💖", "",
      "📋 *Resumo do atendimento:*",
      "• *Serviço:* " + i.srv, "• *Quantidade:* " + i.qtd,
      "• *Formato / Obs.:* " + (i.obs || "A combinar no studio"), "• *Horário escolhido:* " + h,
      "• *Valor total do serviço:* " + i.tot, "• *Sinal de pré-agendamento:* " + brl(CFG.sinal),
      "🔑 *Chave Pix:* " + CFG.pix, "",
      "Assim que o comprovante do sinal for enviado, a vaga já fica confirmada! 🥰"
    ].join("\n") + (lk ? CFG.tag + lk : "");
  }
  function montarUrl(u) {
    if (!u || !/wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(u)) return u;
    const hVal = ((document.getElementById("horarioDesejado") || {}).value || "").trim();
    const txt = msgTexto(linkCarimbo(hVal));
    try { const url = new URL(u); url.searchParams.set("text", txt); return url.toString(); }
    catch (_) { return u.split("?")[0] + "?text=" + encodeURIComponent(txt); }
  }
  const origOpen = window.open;
  if (origOpen) window.open = function (u, t, f) { return origOpen.call(window, montarUrl(u), t, f); };
  document.addEventListener("click", function (e) {
    const hVal = ((document.getElementById("horarioDesejado") || {}).value || "").trim();
    window.__msgAndressa = msgTexto(linkCarimbo(hVal));
    const a = e.target.closest("a[href]");
    if (a && /wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(a.href)) a.href = montarUrl(a.href);
  }, true);
})();
