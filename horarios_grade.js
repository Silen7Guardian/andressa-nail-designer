(function () {
  const HORAS = ["08:00", "10:00", "13:00", "15:00", "17:00", "19:00", "21:00"];
  function hojeBr() {
    const d = new Date();
    return [d.getDate(), d.getMonth() + 1, d.getFullYear()]
      .map((n) => String(n).padStart(2, "0")).join("/");
  }
  function garantirCampo() {
    let inp = document.getElementById("horarioDesejado");
    if (!inp) {
      inp = document.createElement("input");
      inp.type = "hidden";
      inp.id = "horarioDesejado";
      document.body.appendChild(inp);
    }
    return inp;
  }
  function montarGrade() {
    if (document.getElementById("blocoHorariosFixos")) return;
    const alvo = Array.from(document.querySelectorAll("button,a")).find((el) =>
      /whatsapp|agendar/i.test((el.innerText || "") + " " + (el.id || ""))
    );
    if (!alvo || !alvo.parentNode) return;
    const inp = garantirCampo();
    const box = document.createElement("div");
    box.id = "blocoHorariosFixos";
    box.style.cssText = "margin:10px 0;padding:10px;border:1px solid #d48fb3;border-radius:10px;background:#fff9fc;";
    box.innerHTML = "<div style='font-weight:700;margin-bottom:8px;color:#222;'>Horários disponíveis (" + hojeBr() + ")</div>";
    const grid = document.createElement("div");
    grid.id = "gradeHorasAndressa";
    grid.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
    HORAS.forEach((h) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = h;
      b.style.cssText = "padding:8px 10px;border-radius:8px;border:1px solid #d48fb3;background:#fff;color:#222;font-weight:600;";
      b.addEventListener("click", () => {
        if (b.disabled) return;
        grid.querySelectorAll("button").forEach((x) => { if (!x.disabled) x.style.background = "#fff"; });
        b.style.background = "#ffd6ea";
        inp.value = hojeBr() + " às " + h;
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      });
      grid.appendChild(b);
    });
    box.appendChild(grid);
    alvo.parentNode.insertBefore(box, alvo);
  }
  window.addEventListener("DOMContentLoaded", montarGrade);
  window.addEventListener("load", montarGrade);
})();

(function () {
  const HORAS = ["08:00", "09:30", "11:00", "13:30", "15:00", "16:30", "18:00"];
  function garantirGrade() {
    if (document.getElementById("grade-horarios-andressa")) return;
    const campo = document.getElementById("horarioDesejado") ||
      Array.from(document.querySelectorAll("input,textarea")).find(el =>
        /hor[aá]rio|quinta|14h30/i.test((el.placeholder || "") + " " + (el.name || "") + " " + (el.id || ""))
      );
    const btn = Array.from(document.querySelectorAll("button,a")).find(el =>
      /whatsapp|agendar/i.test((el.innerText || "") + " " + (el.id || ""))
    );
    const alvo = campo ? (campo.closest(".campo,.field,.box,.card,div") || campo) : (btn ? btn.parentNode : null);
    if (!alvo || !alvo.parentNode) return;
    const wrap = document.createElement("div");
    wrap.id = "grade-horarios-andressa";
    wrap.style.cssText = "margin:10px 0 12px;padding:10px;border:1px solid #d48fb3;border-radius:10px;background:#fff8fb;";
    const lbl = document.createElement("div");
    lbl.textContent = "Horários disponíveis (toque para escolher):";
    lbl.style.cssText = "font-size:13px;font-weight:600;margin-bottom:8px;color:#333;";
    wrap.appendChild(lbl);
    const grid = document.createElement("div");
    grid.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
    HORAS.forEach(h => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = h;
      b.style.cssText = "padding:7px 10px;border-radius:8px;border:1px solid #c97aa3;background:#fff;color:#222;font-weight:600;";
      b.addEventListener("click", () => {
        let inp = document.getElementById("horarioDesejado") || campo;
        if (!inp) {
          inp = document.createElement("input");
          inp.type = "hidden";
          inp.id = "horarioDesejado";
          document.body.appendChild(inp);
        }
        inp.value = h;
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.dispatchEvent(new Event("change", { bubbles: true }));
        Array.from(grid.querySelectorAll("button")).forEach(x => {
          x.style.background = x === b ? "#3b232e" : "#fff";
          x.style.color = x === b ? "#fff" : "#222";
        });
      });
      grid.appendChild(b);
    });
    wrap.appendChild(grid);
    alvo.parentNode.insertBefore(wrap, alvo);
  }
  setInterval(garantirGrade, 600);
})();
