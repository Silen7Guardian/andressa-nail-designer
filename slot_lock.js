(function () {
  const CONFIG = {
    pin: "1234",
    storageKey: "andressa_carimbados",
    horas: ["08:00", "10:00", "13:00", "15:00", "17:00", "19:00", "21:00"]
  };

  function toBrDate(s) {
    return String(s || "").replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, "$3/$2/$1");
  }

  function hojeBr() {
    const d = new Date();
    return (
      String(d.getDate()).padStart(2, "0") +
      "/" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "/" +
      d.getFullYear()
    );
  }

  function getBloqueados() {
    try {
      const raw = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  }

  function setBloqueados(lista) {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(lista));
    } catch (e) {}
  }

  const params = new URLSearchParams(location.search);
  const carimbarParam = (params.get("carimbar") || "").trim();
  const limparParam = (params.get("limpar") || "").trim();
  const pinParam = (params.get("pin") || "").trim();

  if (limparParam === CONFIG.pin) {
    setBloqueados([]);
  }

  if (carimbarParam && pinParam === CONFIG.pin) {
    const atual = getBloqueados();
    [carimbarParam, toBrDate(carimbarParam)].forEach((item) => {
      if (item && !atual.includes(item)) atual.push(item);
    });
    setBloqueados(atual);
  }

  function horaEstaBloqueada(hora) {
    const bloqueados = getBloqueados();
    const dataInput = document.getElementById("dataAndressa");
    const dataAtual = dataInput && dataInput.value ? toBrDate(dataInput.value) : hojeBr();
    const chaves = [
      hora,
      dataAtual + " às " + hora,
      dataAtual + "_" + hora,
      dataAtual + " " + hora
    ];
    return chaves.some((k) => bloqueados.includes(k));
  }

  function sincronizarGrade() {
    const grade = document.getElementById("gradeHorasAndressa");
    if (!grade) return;
    grade.querySelectorAll("button").forEach((btn) => {
      const h = (btn.textContent || "").trim();
      const bloqueado = horaEstaBloqueada(h);
      btn.disabled = bloqueado;
      btn.style.opacity = bloqueado ? "0.45" : "1";
      btn.style.textDecoration = bloqueado ? "line-through" : "none";
      btn.style.cursor = bloqueado ? "not-allowed" : "pointer";
    });
  }

  window.addEventListener("DOMContentLoaded", sincronizarGrade);
  window.addEventListener("load", sincronizarGrade);
  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "dataAndressa") sincronizarGrade();
  });
})();
