(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function o(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(t){if(t.ep)return;t.ep=!0;const i=o(t);fetch(t.href,i)}})();const y=document.querySelector("#app");y.innerHTML=`
  <main style="max-width:720px;margin:24px auto;padding:20px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#f5f5f5;background:transparent;">
    <h1 style="margin:0 0 8px 0;font-size:24px;letter-spacing:0.2px;">Für die Crew der Alexander von Humboldt II</h1>
<div id="instructions" style="margin:4px 0 12px 0;font-size:16px;color:#f5f5f5;">
  <strong>Kurz-Anleitung:</strong>
  <ol style="margin:6px 0 0 18px;padding:0;">
    <li>Gib T (°C), Tᵥ (°C) und p (hPa) ein.</li>
    <li>Wähle den Modus: <em>Auto</em> (Tᵥ &lt; 0 → Eis), <em>Wasser</em> oder <em>Eis</em>.</li>
    <li>Tippe <em>Berechnen</em> – Ergebnisse stehen unten.</li>
  </ol>
</div>



    <section style="display:grid;gap:12px;margin:16px 0;">
      <label style="font-size:18px;font-weight:600;"> Lufttemperatur T (°C)
        <input id="inputT" type="number" step="0.1" value="25" inputmode="decimal" enterkeyhint="done" style="width:100%;padding:14px 12px;font-size:18px;border:2px solid #ffd400;border-radius:12px;outline:none;" />
      </label>

      <label style="font-size:18px;font-weight:600;"> Feuchtkugel Tᵥ (°C)
        <input id="inputTw" type="number" step="0.1" value="20" inputmode="decimal" enterkeyhint="done" style="width:100%;padding:14px 12px;font-size:18px;border:2px solid #ffd400;border-radius:12px;outline:none;" />
      </label>

      <label style="font-size:18px;font-weight:600;"> Luftdruck p (hPa)
       <input id="inputP" type="number" step="1" value="1013" inputmode="numeric" enterkeyhint="done" style="width:100%;padding:14px 12px;font-size:18px;border:2px solid #ffd400;border-radius:12px;outline:none;" />
      </label>

      <label style="display:block;font-size:18px;font-weight:600;margin-bottom:4px;"> Modus (Oberfläche der Feuchtkugel)
        <select id="mode" style="display:block;width:100%;padding:14px 12px;font-size:18px;border:2px solid #ffd400;border-radius:12px;outline:none;background:#1e1e1e;color:#f5f5f5;">

          <option value="auto" selected>Auto (Tw &lt; 0 → Eis)</option>
          <option value="water">Wasser</option>
          <option value="ice">Eis</option>
        </select>
      </label>

      <button id="btnCalc" style="display:block;width:100%;padding:14px 16px;font-size:20px;font-weight:600;cursor:pointer;border:none;border-radius:14px;background:#ffd400;color:#1a1a1a;box-shadow:0 4px 14px rgba(255,212,0,0.35);">Berechnen</button>


    </section>

    <section id="results" style="display:grid;gap:12px;border-top:2px solid rgba(255,255,255,0.25);padding-top:18px;">
  <div style="display:flex;justify-content:space-between;align-items:baseline;">
    <strong style="font-size:18px;">Relative Luftfeuchte (RH)</strong>
    <span id="outRH" style="font-size:28px;font-weight:700;">—</span>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:baseline;">
    <strong style="font-size:18px;">Taupunkt (°C)</strong>
    <span id="outTd" style="font-size:28px;font-weight:700;">—</span>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:baseline;">
    <strong style="font-size:18px;">Absolute Feuchte (g/m³)</strong>
    <span id="outRhov" style="font-size:28px;font-weight:700;">—</span>
  </div>
</section>


 <section id="warnings" style="margin-top:12px;color:#b00020;font-size:14px;"></section>

<footer style="margin-top:18px;font-size:12px;color:#ddd;opacity:0.9;">v0.2 • 2025-10-21</footer>
</main>
`;const h=273.15;function u(e){return 6.112*Math.exp(17.62*e/(243.12+e))}function b(e){return 6.112*Math.exp(22.46*e/(272.62+e))}function w(e,n){return 66e-5*(1+.00115*e)*n}function v(e){return Math.max(0,Math.min(100,e))}function T(e,n,o,r){if(n>e)throw new Error("Feuchtkugeltemperatur (Tᵥ) darf nicht größer als T sein.");const t=r==="auto"?n<0?"ice":"water":r,i=t==="water"?u(n):b(n),s=w(n,o),l=i-s*(e-n);if(l<=0||l>=o)throw new Error(`Unplausibler Dampfdruck e=${l.toFixed(3)} hPa. Prüfe Messung/Belüftung/Druck.`);const c=u(e),f=v(100*l/c),d=Math.log(l/6.112),p=243.12*d/(17.62-d),g=272.62*d/(22.46-d),m=p>=0?p:g,x=216.7*l/(e+h);return{modeUsed:t,e:l,RH:f,Td:m,absHumidity:x}}const a=e=>document.getElementById(e),E=()=>document.getElementById("warnings");function k(e){const n=E();if(!e.length){n.innerHTML="";return}const o=e.map(r=>r.startsWith("Modus:")?`
        <li style="list-style:none; margin:6px 0 0 0;">
          <span style="
            display:inline-block;
            background:#ffd400;
            color:#1a1a1a;
            font-weight:700;
            font-size:16px;
            padding:6px 10px;
            border-radius:10px;
          ">${r}</span>
        </li>`:`<li>${r}</li>`).join("");n.innerHTML=`<ul style="margin:0; padding-left:18px;">${o}</ul>`}document.getElementById("btnCalc")?.addEventListener("click",()=>{const e=parseFloat(a("inputT").value),n=parseFloat(a("inputTw").value),o=a("inputP").value?parseFloat(a("inputP").value):1013,r=document.getElementById("mode").value;if(Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(o)){alert("Bitte gültige Zahlen für T, Tᵥ und p eingeben.");return}const t=[];n>e&&t.push("Tᵥ darf nicht größer als T sein."),e-n<.2&&t.push("ΔT ist sehr klein – bitte stärker belüften oder Sonne vermeiden."),(o<900||o>1050)&&t.push("Ungewöhnlicher Druckwert – prüfe Eingabe (hPa).");try{const s=T(e,n,o,r);document.getElementById("outRH").textContent=s.RH.toFixed(1)+" %",document.getElementById("outTd").textContent=s.Td.toFixed(1),document.getElementById("outRhov").textContent=s.absHumidity.toFixed(2),document.title=`segel-psychro-pwa – ${s.modeUsed==="ice"?"Eis":"Wasser"}`,t.push(`Modus: ${s.modeUsed==="ice"?"Eis-Feuchtkugel":"Wasser-Feuchtkugel"}.`),k(t)}catch(s){alert(s?.message||"Fehler bei der Berechnung.")}});["inputT","inputTw","inputP"].forEach(e=>{document.getElementById(e)?.addEventListener("keydown",o=>{o.key==="Enter"&&document.getElementById("btnCalc")?.click()})});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(e=>console.error("SW registration failed:",e))});
