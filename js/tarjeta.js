(function(){
  /* Tarjeta de fidelidad animada: el cliente consulta sus sellos con su WhatsApp */
  var C=window.CONFIG||{};
  var $=function(i){return document.getElementById(i)};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  function guardar(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  var TIJERA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>';
  function tijera(){var s=document.createElement("span");s.className="ic";s.innerHTML=TIJERA;return s}

  function css(){
    var s=document.createElement("style");
    s.textContent=[
      '.fid-p{color:var(--mute);margin:0 0 16px;font:15px/1.45 Inter,sans-serif}',
      '.fid-p b{color:var(--y)}',
      '.fid-card{position:relative;overflow:hidden;max-width:520px;margin:0 auto 18px;padding:26px clamp(12px,4vw,22px) 18px;border-radius:22px;',
        'background:radial-gradient(110% 80% at 0% 0%,#2b2500 0%,transparent 55%),radial-gradient(110% 80% at 100% 100%,#2b2500 0%,transparent 55%),linear-gradient(160deg,#181818,#0a0a0a);',
        'border:1.5px solid rgba(255,212,0,.55);box-shadow:0 12px 40px rgba(255,212,0,.12),inset 0 0 0 1px #000}',
      '.fid-bar{position:absolute;left:0;top:0;height:7px;width:calc(100% + 60px);background:repeating-linear-gradient(-45deg,#ffd400 0 10px,#0a0a0a 10px 20px,#f5f5f5 20px 30px,#0a0a0a 30px 40px);animation:fidBar 2.4s linear infinite}',
      '.fid-card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.11) 50%,transparent 62%);transform:translateX(-130%);animation:fidShine 6s ease-in-out infinite}',
      '.fid-logo{display:block;width:min(250px,64%);margin:4px auto 2px;animation:fidFloat 4s ease-in-out infinite;filter:drop-shadow(0 4px 16px rgba(255,212,0,.28))}',
      '.fid-logo-t{text-align:center;font:italic 40px Anton,Impact,sans-serif;color:#eee;text-shadow:3px 3px 0 var(--y);margin:4px 0}',
      '.fid-t{text-align:center;margin:6px 0 18px;font:600 11px Inter,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:var(--y)}',
      '.fid-c{position:absolute;top:16px;right:16px;font:italic 20px Anton,Impact,sans-serif;color:var(--y);text-shadow:0 0 12px rgba(255,212,0,.4)}',
      '.fid-c small{font-size:12px;color:#8a8a8a}',
      '.fid-g{display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(6px,2.2vw,12px)}',
      '.fid-s{position:relative;aspect-ratio:1;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;',
        'border:2px solid rgba(255,212,0,.32);background:rgba(255,255,255,.035);color:#8d8d8d}',
      '.fid-s .n{font:italic clamp(12px,3.6vw,18px)/1 Anton,Impact,sans-serif}',
      '.fid-s .ic{display:block;width:34%}.fid-s .ic svg{display:block;width:100%;height:auto;opacity:.55}',
      '.fid-s .lb{font:800 clamp(7px,2.1vw,10px)/1 Inter,sans-serif;letter-spacing:.02em;text-transform:uppercase;text-align:center}',
      '.fid-s.premio{border-color:var(--y);color:var(--y);animation:fidGlow 2.6s ease-in-out infinite}',
      '.fid-s.ok{background:linear-gradient(145deg,#ffe65e,#ffd400 55%,#dcb400);border-color:#ffe65e;color:#000;animation:fidStamp .6s cubic-bezier(.2,1.4,.4,1) both;animation-delay:calc(var(--i)*90ms)}',
      '.fid-s.ok .ic svg{opacity:1}',
      '.fid-s.ok.premio{box-shadow:0 0 18px rgba(255,212,0,.55)}',
      '.fid-s.prox{border-style:dashed;border-color:var(--y);color:var(--y);animation:fidPulse 1.8s ease-out infinite}',
      '.fid-s.prox .ic svg{opacity:.9}',
      '.fid-pill{margin:18px auto 0;width:fit-content;max-width:100%;text-align:center;border:1px solid rgba(255,212,0,.5);border-radius:10px;padding:9px 16px;font:500 12px/1.4 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#ddd;background:rgba(0,0,0,.35)}',
      '.fid-pill b{color:var(--y)}',
      '.fid-sp{position:absolute;border-radius:50%;background:var(--y);box-shadow:0 0 10px var(--y);pointer-events:none;animation:fidTw 1.8s ease-in-out infinite}',
      '.fid-f{display:flex;gap:8px;flex-wrap:wrap}',
      '.fid-f input{flex:1;min-width:200px}',
      '.fid-f .btn{margin:0}',
      '.fid-m{margin:10px 0 0;font:600 15px/1.4 Inter,sans-serif}',
      '.fid-m.err{color:#ff8c8c}',
      '@keyframes fidBar{to{transform:translateX(-56.57px)}}',
      '@keyframes fidShine{0%,55%{transform:translateX(-130%)}100%{transform:translateX(130%)}}',
      '@keyframes fidFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
      '@keyframes fidStamp{0%{transform:scale(2.5) rotate(-28deg);opacity:0}60%{transform:scale(.9) rotate(4deg);opacity:1}100%{transform:none;opacity:1}}',
      '@keyframes fidPulse{0%{box-shadow:0 0 0 0 rgba(255,212,0,.6)}70%,100%{box-shadow:0 0 0 13px rgba(255,212,0,0)}}',
      '@keyframes fidGlow{0%,100%{box-shadow:0 0 0 rgba(255,212,0,0)}50%{box-shadow:0 0 15px rgba(255,212,0,.5)}}',
      '@keyframes fidTw{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1)}}',
      '@media (prefers-reduced-motion:reduce){.fid-bar,.fid-card::after,.fid-logo,.fid-s,.fid-sp{animation:none!important}.fid-s.ok{opacity:1}}'
    ].join("");
    document.head.appendChild(s);
  }

  function sello(i,estado){
    var c=el("div","fid-s"),esp=(i===5||i===10);
    c.style.setProperty("--i",i);
    if(esp)c.classList.add("premio");
    var lleno=estado&&(estado.completa||i<=estado.sellos);
    if(lleno)c.classList.add("ok");
    else if(estado&&!estado.completa&&i===estado.proximo)c.classList.add("prox");
    c.appendChild(el("span","n",i));
    if(esp)c.appendChild(el("span","lb",i===5?"50% OFF":"GRATIS"));
    else c.appendChild(tijera());
    return c;
  }

  function destellos(card){
    for(var k=0;k<12;k++){
      var d=el("span","fid-sp"),t=3+Math.random()*5;
      d.style.cssText="left:"+(4+Math.random()*92)+"%;top:"+(8+Math.random()*84)+"%;width:"+t+"px;height:"+t+"px;animation-delay:"+(Math.random()*1.8).toFixed(2)+"s";
      card.appendChild(d);
    }
  }

  function pintar(card,e){
    card.querySelectorAll(".fid-g,.fid-pill,.fid-c,.fid-sp").forEach(function(n){n.remove()});
    var completa=!!(e&&e.total>0&&e.sellos===0);
    var st=e?{sellos:e.sellos,proximo:e.proximo,completa:completa}:null;
    var g=el("div","fid-g");g.setAttribute("role","img");
    g.setAttribute("aria-label",e?(completa?"Tarjeta completa, 10 de 10 sellos":"Llevás "+e.sellos+" de 10 sellos"):"Tarjeta de fidelidad de 10 cortes");
    for(var i=1;i<=10;i++)g.appendChild(sello(i,st));
    card.appendChild(g);
    var cnt=el("div","fid-c",e?(completa?10:e.sellos):0);cnt.appendChild(el("small",null," /10"));card.appendChild(cnt);
    var pill=el("div","fid-pill");
    if(!e){pill.textContent="Ingresá tu WhatsApp para ver tus sellos"}
    else if(completa){pill.appendChild(el("b",null,"¡Tarjeta completa! "));pill.appendChild(document.createTextNode("Con tu próximo corte empieza una nueva"));destellos(card)}
    else if(e.premio==="50"){pill.appendChild(document.createTextNode("Tu próximo corte: "));pill.appendChild(el("b",null,"50% de descuento"))}
    else if(e.premio==="gratis"){pill.appendChild(document.createTextNode("Tu próximo corte: "));pill.appendChild(el("b",null,"¡gratis!"));destellos(card)}
    else{pill.appendChild(document.createTextNode("Tu próximo corte es el "));pill.appendChild(el("b",null,"N°"+e.proximo))}
    card.appendChild(pill);
  }

  function armar(sec){
    sec.replaceChildren();
    sec.appendChild(el("h2",null,"Tarjeta de fidelidad"));
    var p=el("p","fid-p");
    p.innerHTML="Cada corte suma un sello. El corte <b>N°5 sale con 50% de descuento</b> y el <b>N°10 es gratis</b>. Pedile al barbero que te selle la tarjeta en cada visita.";
    sec.appendChild(p);

    var card=el("div","fid-card");
    card.appendChild(el("div","fid-bar"));
    var logo=el("img","fid-logo");logo.alt=C.nombre||"Studio 98";logo.src="assets/logo.png";
    logo.onerror=function(){logo.replaceWith(el("div","fid-logo-t",C.nombre||"Studio 98"))};
    card.appendChild(logo);
    card.appendChild(el("div","fid-t","Tarjeta de fidelidad"));
    pintar(card,null);
    sec.appendChild(card);

    var f=el("form","fid-f");f.setAttribute("autocomplete","off");
    var i=el("input");i.type="tel";i.inputMode="tel";i.placeholder="Tu WhatsApp (el de tus turnos)";i.maxLength=20;i.setAttribute("aria-label","Tu WhatsApp");
    var b=el("button","btn","Ver mi tarjeta");b.type="submit";
    f.append(i,b);sec.appendChild(f);
    var res=el("div");sec.appendChild(res);
    var sb=window.supabase.createClient(C.supabase.url,C.supabase.key,{auth:{persistSession:false,autoRefreshToken:false}});
    async function consultar(){
      var n=i.value.replace(/\D/g,"");
      res.replaceChildren();
      if(n.length<8){res.appendChild(el("p","fid-m err","Escribí tu número de WhatsApp con código de área."));return}
      b.disabled=true;
      var x=await sb.rpc("estado_tarjeta",{p_barberia:C.barberiaId,p_tel:i.value});
      b.disabled=false;
      if(x.error||!x.data){res.appendChild(el("p","fid-m err","No pudimos consultar tu tarjeta. Probá de nuevo en un rato."));return}
      guardar("fid_tel",n);pintar(card,x.data);
    }
    f.addEventListener("submit",function(e){e.preventDefault();consultar()});
    var g=guardar("fid_tel");if(g){i.value=g;consultar()}
  }

  function iniciar(){
    var sec=$("fid-sec");
    if(!sec||!window.supabase||!C.supabase||!C.barberiaId)return;
    css();armar(sec);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
})();
