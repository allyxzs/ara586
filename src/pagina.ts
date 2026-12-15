// UI-objeto: placa de trilha de parque — poste de madeira com setas
// direcionais entalhadas para cada trilha, bússola de latão com agulha
// que gira, e quadro de avisos do checklist de impacto mínimo.
// Sem CDN, sem fonte externa.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 586 — Ecoturismo · placa de trilha</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;
background:linear-gradient(#bcd3e2 0 150px,#5f7f46 150px 100%);color:#27401e;
min-height:100vh;padding:22px 12px 44px}
h1{text-align:center;margin:0;font-size:31px;letter-spacing:1px;color:#27401e}
.sub{text-align:center;margin:6px 0 20px;font-style:italic;color:#3e5a30}
.cenario{max-width:940px;margin:0 auto;display:grid;grid-template-columns:1fr 290px;
gap:26px;align-items:start}
@media(max-width:760px){.cenario{grid-template-columns:1fr}}
/* poste com setas de trilha */
.poste{position:relative;padding:6px 0 10px}
.poste:before{content:"";position:absolute;left:50%;top:0;bottom:-26px;width:30px;
margin-left:-15px;background:repeating-linear-gradient(90deg,#6e4f2a 0 6px,#5d4222 6px 12px);
border-radius:5px;box-shadow:4px 6px 14px rgba(0,0,0,.35)}
.topo{position:relative;background:#3e5a30;color:#eef3dd;text-align:center;
border:3px solid #2c4222;border-radius:8px;padding:10px 14px;margin:0 auto 16px;
max-width:520px;font-variant:small-caps;letter-spacing:2px;box-shadow:3px 4px 0 rgba(0,0,0,.3)}
.seta{position:relative;width:min(480px,92%);margin:0 auto 14px;cursor:pointer;
background:repeating-linear-gradient(0deg,#8a6536 0 26px,#7d5a30 26px 30px);
border:3px solid #4f3a1c;color:#f7efda;padding:12px 34px 12px 20px;
box-shadow:3px 4px 0 rgba(0,0,0,.3);text-align:left;font-family:inherit}
.seta.direita{clip-path:polygon(0 0,calc(100% - 34px) 0,100% 50%,calc(100% - 34px) 100%,0 100%)}
.seta.esquerda{clip-path:polygon(34px 0,100% 0,100% 100%,34px 100%,0 50%);
padding:12px 20px 12px 44px;text-align:right}
.seta h3{margin:0;font-size:18px;letter-spacing:1px}
.seta p{margin:3px 0 0;font-size:14.5px;color:#e9dcba}
.seta .lotada{color:#ffb4a2;font-weight:bold;letter-spacing:2px}
.seta.selecionada{outline:3px solid #e8b93e;outline-offset:2px}
#detalhe{position:relative;max-width:560px;margin:4px auto 0;background:#f7efda;
border:3px solid #4f3a1c;border-radius:8px;padding:12px 18px;font-size:16px;
box-shadow:3px 4px 0 rgba(0,0,0,.3)}
/* bússola de latão */
.bussola-caixa{background:radial-gradient(circle at 50% 38%,#8a6d2f,#6e5620 78%);
border:4px solid #4f3d14;border-radius:16px;padding:18px 16px;text-align:center;
color:#f7efda;box-shadow:0 16px 34px rgba(0,0,0,.4)}
.bussola-caixa h2{margin:0 0 10px;font-variant:small-caps;letter-spacing:3px;font-size:17px}
.bussola{width:190px;height:190px;margin:0 auto;border-radius:50%;
background:radial-gradient(circle,#fdf8ea 58%,#e9dcba 100%);
border:8px solid #b08a35;position:relative;box-shadow:inset 0 0 24px rgba(138,109,47,.5)}
.bussola .cardeal{position:absolute;font-weight:bold;font-size:17px;color:#6e5620}
.bussola .n{top:7px;left:50%;transform:translateX(-50%);color:#b3402e}
.bussola .s{bottom:7px;left:50%;transform:translateX(-50%)}
.bussola .l{right:11px;top:50%;transform:translateY(-50%)}
.bussola .o{left:11px;top:50%;transform:translateY(-50%)}
.agulha{position:absolute;left:50%;top:50%;width:0;height:0;transition:transform .8s ease}
.agulha:before{content:"";position:absolute;left:-8px;top:-72px;
border:8px solid transparent;border-bottom:72px solid #b3402e}
.agulha:after{content:"";position:absolute;left:-8px;top:0;
border:8px solid transparent;border-top:72px solid #55585d}
.eixo{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;
border-radius:50%;background:#b08a35;border:2px solid #6e5620}
.direcoes{display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap}
.direcoes button{font-family:inherit;font-size:15px;padding:7px 14px;cursor:pointer;
background:#f7efda;color:#4f3d14;border:2px solid #4f3d14;border-radius:16px}
#rumo{min-height:22px;font-style:italic;margin:10px 0 0}
/* quadro de avisos do checklist */
.quadro{max-width:940px;margin:34px auto 0;background:#f7efda;border:4px solid #4f3a1c;
border-radius:8px;padding:18px 26px;box-shadow:0 16px 34px rgba(0,0,0,.35);position:relative}
.quadro h2{margin:0 0 6px;font-variant:small-caps;letter-spacing:2px;font-size:19px}
.quadro .pin{position:absolute;top:-10px;left:50%;width:18px;height:18px;margin-left:-9px;
border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff9d8a,#b3402e)}
.check{display:block;padding:7px 2px;border-bottom:1px dashed #b8a97f;font-size:16px;cursor:pointer}
.check input{margin-right:10px;transform:scale(1.3)}
.check.feito{color:#55703f}
.barra{height:14px;background:#d5dfba;border-radius:7px;overflow:hidden;margin:12px 0 4px}
.barra i{display:block;height:100%;background:#3e6b2f;transition:width .4s}
form{display:flex;gap:10px;flex-wrap:wrap;align-items:end;margin-top:14px}
label.campo{font-size:13px;display:flex;flex-direction:column;gap:4px}
input,select{font-family:inherit;font-size:16px;padding:7px 9px;border:1px solid #b8a97f;
border-radius:6px;background:#fffdf4}
button.acao{font-family:inherit;background:#3e6b2f;color:#f7efda;border:0;padding:10px 18px;
border-radius:6px;cursor:pointer;font-size:15px}
#resultado{font-size:17px;font-weight:bold}
.ressalva{margin-top:16px;border:2px dashed #8a6536;background:#fdf6e3;
padding:12px 16px;border-radius:8px}
.rodape{text-align:center;color:#eef3dd;margin-top:26px;font-size:13px;font-style:italic;
text-shadow:1px 1px 2px rgba(0,0,0,.5)}
</style></head><body>
<h1>ARA 586 — Ecoturismo</h1>
<p class="sub">placa de trilha do parque: setas, bússola e impacto mínimo · 100% local</p>
<div class="cenario">
  <section class="poste" aria-label="Poste com setas das trilhas">
    <div class="topo" id="topo">parque</div>
    <div id="setas"></div>
    <p id="detalhe">Toque numa seta para ver distância, guia e vagas da trilha.</p>
  </section>
  <aside class="bussola-caixa" aria-label="Bússola">
    <h2>Bússola do guia</h2>
    <div class="bussola">
      <span class="cardeal n">N</span><span class="cardeal s">S</span>
      <span class="cardeal l">L</span><span class="cardeal o">O</span>
      <div class="agulha" id="agulha"></div><div class="eixo"></div>
    </div>
    <div class="direcoes">
      <button data-rumo="0" data-nome="norte">Norte</button>
      <button data-rumo="90" data-nome="leste">Leste</button>
      <button data-rumo="180" data-nome="sul">Sul</button>
      <button data-rumo="270" data-nome="oeste">Oeste</button>
    </div>
    <p id="rumo">agulha apontando para o norte</p>
  </aside>
</div>
<section class="quadro" aria-label="Checklist de impacto mínimo">
  <span class="pin"></span>
  <h2>Quadro de avisos — checklist de impacto mínimo</h2>
  <div id="checklist"></div>
  <div class="barra"><i id="barra-check" style="width:0%"></i></div>
  <p id="placar-check"></p>
  <h2 style="margin-top:18px">Estimar o tempo de uma trilha</h2>
  <form id="form-tempo">
    <label class="campo">Distância (km)<input id="distancia" type="number" step="0.1" value="6.5" required></label>
    <label class="campo">Dificuldade
      <select id="dificuldade"><option>leve</option><option selected>moderada</option><option>difícil</option></select>
    </label>
    <button class="acao" type="submit">Estimar tempo</button>
    <span id="resultado" aria-live="polite"></span>
  </form>
  <div class="ressalva"><strong>Ressalva:</strong> <span id="ressalva"></span></div>
</section>
<p class="rodape">placa gerada localmente pelo ARA 586 · 127.0.0.1:5860 · deixe só pegadas</p>
<script>
let parque=null, resumo=null;
const $=id=>document.getElementById(id);
const pct=v=>v.toFixed(1).replace(".",",")+"%";
async function carregar(){
  const d=await (await fetch("/api/demo")).json();
  parque=d.parque; resumo=d.resumo; mostrar();
}
async function recalcular(){
  resumo=await (await fetch("/api/analisar",{method:"POST",
    headers:{"Content-Type":"application/json"},body:JSON.stringify(parque)})).json();
  mostrar();
}
function mostrar(){
  $("topo").textContent=resumo.parque.replace(" (exemplo)","")+" · ocupação "+pct(resumo.ocupacao);
  $("setas").innerHTML=resumo.trilhas.map((t,i)=>
    '<button class="seta '+(i%2?"esquerda":"direita")+'" data-i="'+i+'"><h3>'+t.nome+'</h3>'+
    "<p>"+t.distanciaKm.toFixed(1).replace(".",",")+" km · "+t.dificuldade+" · guia "+t.guia+"</p>"+
    "<p>"+t.inscritos+"/"+t.vagas+" inscritos · "+pct(t.ocupacao)+
    (t.lotada?' · <span class="lotada">LOTADA</span>':" · restam "+t.vagasRestantes+" vagas")+"</p></button>"
  ).join("");
  document.querySelectorAll(".seta").forEach(b=>b.onclick=()=>{
    document.querySelectorAll(".seta").forEach(x=>x.classList.toggle("selecionada",x===b));
    const t=resumo.trilhas[+b.dataset.i];
    $("detalhe").textContent=t.nome+": "+t.distanciaKm.toFixed(1).replace(".",",")+
      " km ("+t.dificuldade+"), guia "+t.guia+", "+t.inscritos+"/"+t.vagas+
      " inscritos — tempo estimado "+t.tempoEstimadoH.toFixed(2).replace(".",",")+
      " h no ritmo de referência.";
  });
  $("checklist").innerHTML=parque.checklist.map((item,i)=>
    '<label class="check '+(item.feito?"feito":"")+'"><input type="checkbox" data-check="'+i+'"'+
    (item.feito?" checked":"")+">"+item.item+"</label>").join("");
  document.querySelectorAll("[data-check]").forEach(c=>c.onchange=()=>{
    parque.checklist[+c.dataset.check].feito=c.checked; recalcular();});
  $("barra-check").style.width=resumo.checklist.percentual+"%";
  $("placar-check").textContent="Impacto mínimo: "+resumo.checklist.feitos+"/"+
    resumo.checklist.total+" itens ("+pct(resumo.checklist.percentual)+")"+
    (resumo.checklist.pendentes.length?" · faltam "+resumo.checklist.pendentes.length:" · grupo pronto para a trilha");
  $("ressalva").textContent=resumo.ressalva;
}
document.querySelectorAll("[data-rumo]").forEach(b=>b.onclick=()=>{
  $("agulha").style.transform="rotate("+b.dataset.rumo+"deg)";
  $("rumo").textContent="agulha apontando para o "+b.dataset.nome+" (demonstração local)";
});
$("form-tempo").addEventListener("submit",async ev=>{
  ev.preventDefault();
  const d=await (await fetch("/api/tempo",{method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({distanciaKm:parseFloat($("distancia").value),
      dificuldade:$("dificuldade").value})})).json();
  $("resultado").textContent=d.erro?d.erro:
    "Tempo estimado: "+d.tempoEstimadoH.toFixed(2).replace(".",",")+" h";
});
carregar();
</script></body></html>
`;
