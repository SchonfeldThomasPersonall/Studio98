(function(){
  var C=window.CONFIG||{};
  if(C.camioneta===false)return;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

  var SVG=[
  '<svg viewBox="0 0 240 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
  '<defs>',
  '<linearGradient id="cb1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcbfc4"/><stop offset=".35" stop-color="#868991"/><stop offset=".7" stop-color="#62656b"/><stop offset="1" stop-color="#3d3f43"/></linearGradient>',
  '<linearGradient id="cb2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c4958"/><stop offset="1" stop-color="#0a0e13"/></linearGradient>',
  '<radialGradient id="cb3" cx=".38" cy=".33" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#d2d5da"/><stop offset="1" stop-color="#868990"/></radialGradient>',
  '<radialGradient id="cb4"><stop offset="0" stop-color="#ffd400" stop-opacity=".95"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient>',
  '<linearGradient id="cb5" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff2a0" stop-opacity=".7"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></linearGradient>',
  '<radialGradient id="cb6"><stop offset="0" stop-color="#ffd400" stop-opacity=".8"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient>',
  '<clipPath id="cbc1"><path d="M38 82 A20 20 0 0 1 78 82 L78 96 L38 96 Z"/></clipPath>',
  '<clipPath id="cbc2"><path d="M166 82 A20 20 0 0 1 206 82 L206 96 L166 96 Z"/></clipPath>',
  '</defs>',
  '<ellipse cx="120" cy="90" rx="126" ry="9" fill="url(#cb6)" opacity=".55"/>',
  '<ellipse cx="120" cy="90.5" rx="112" ry="2.6" fill="#000" opacity=".6"/>',
  '<g class="idle">',
  '<g class="humo"><circle cx="7" cy="83" r="3.2" fill="#d6d6d6" opacity="0"/><circle cx="7" cy="83" r="3.2" fill="#d6d6d6" opacity="0"/><circle cx="7" cy="83" r="3.2" fill="#d6d6d6" opacity="0"/></g>',
  '<g class="tilt">',
  '<path class="beam" d="M229 55 L304 36 L304 80 Z" fill="url(#cb5)"/>',
  '<rect x="6" y="72" width="8" height="10" rx="1.5" fill="#33353a"/>',
  '<path d="M10 82 L10 54 Q10 51 13 51 L98 51 L101 25 Q102 20 108 20 L152 20 Q157 20 160 24 L176 47 L222 52 Q229 53 230 58 L231 66 L231 82 Z" fill="url(#cb1)"/>',
  '<path d="M13 51 L98 51 L99 46 Q56 43 14 47 Z" fill="#2f3237"/>',
  '<path d="M16 47.4 Q56 44.6 97 46.6" stroke="#767a82" stroke-width=".8" fill="none"/>',
  '<path d="M108 26 L151 26 Q154 26 156 29 L168 46 L108 46 Z" fill="url(#cb2)"/>',
  '<path d="M112 27 L124 27 L114 45 L108 45 L108 33 Z" fill="#fff" opacity=".14"/>',
  '<path d="M108 26 L151 26 Q154 26 156 29 L168 46 L108 46 Z" fill="none" stroke="#25272a" stroke-width=".9"/>',
  '<path d="M148 26 L148 46" stroke="#8e9198" stroke-width="1.5"/>',
  '<path d="M110 21.4 L152 21.4" stroke="#fff" stroke-width="1" opacity=".55" stroke-linecap="round"/>',
  '<path d="M108 46 L108 80 M166 48 L165 80" stroke="#1f2124" stroke-width=".9" opacity=".45" fill="none"/>',
  '<rect x="150" y="53" width="9" height="2.4" rx="1.1" fill="#26282c"/>',
  '<path d="M14 62 L226 63" stroke="#eceef1" stroke-width=".9" opacity=".45" fill="none"/>',
  '<path d="M14 63.6 L226 64.6" stroke="#2c2e32" stroke-width=".9" opacity=".4" fill="none"/>',
  '<path d="M20 55 L170 56 L168 58 L22 57.5 Z" fill="#fff" opacity=".12"/>',
  '<path d="M167 44 L175 44 L174 49 L168 49 Z" fill="#202225"/>',
  '<rect x="10" y="78" width="221" height="4" fill="#2c2e31"/>',
  '<path d="M206 68 L231 68 L231 82 L204 82 Z" fill="#33353a"/>',
  '<path d="M208 69.2 L231 69.2" stroke="#7b7f86" stroke-width=".8"/>',
  '<circle cx="215" cy="70" r="5.2" fill="#d9d9d9"/><circle cx="215" cy="70" r="4" fill="#fff6c8"/><circle cx="215" cy="70" r="1.6" fill="#ffd400"/>',
  '<path d="M221 52 L229.5 54 L229.5 62 L221 60 Z" fill="#ffd96a"/>',
  '<rect x="222" y="62" width="7" height="2.5" rx="1" fill="#ff9d2a"/>',
  '<ellipse cx="229" cy="57" rx="14" ry="9" fill="url(#cb4)" opacity=".85"/>',
  '<rect x="10" y="54" width="3.2" height="9" rx="1" fill="#e5322d"/>',
  '<path d="M38 82 A20 20 0 0 1 78 82 Z M166 82 A20 20 0 0 1 206 82 Z" fill="#09090a"/>',
  '<path d="M38 82 A20 20 0 0 1 78 82 M166 82 A20 20 0 0 1 206 82" stroke="#2a2c30" stroke-width="1.2" fill="none"/>',
  '</g>',
  '<g clip-path="url(#cbc1)"><g class="cr" data-cx="58"><circle cx="58" cy="74" r="16" fill="#111113"/><circle cx="58" cy="74" r="15" fill="none" stroke="#2a2b2f" stroke-width="1"/><circle cx="58" cy="74" r="12.6" fill="url(#cb3)"/><circle cx="58" cy="74" r="12.6" fill="none" stroke="#5f6269" stroke-width=".8"/><circle cx="58" cy="74" r="9.2" fill="#4a4d54"/>',
  '<path d="M58 74 L58 65.5 M58 74 L66.1 71.4 M58 74 L63 80.9 M58 74 L53 80.9 M58 74 L49.9 71.4" stroke="#e3e5e8" stroke-width="3.2" stroke-linecap="round"/><circle cx="58" cy="74" r="3.4" fill="#cfd2d6"/><circle cx="58" cy="74" r="1.3" fill="#3b3e44"/></g></g>',
  '<g clip-path="url(#cbc2)"><g class="cr" data-cx="186"><circle cx="186" cy="74" r="16" fill="#111113"/><circle cx="186" cy="74" r="15" fill="none" stroke="#2a2b2f" stroke-width="1"/><circle cx="186" cy="74" r="12.6" fill="url(#cb3)"/><circle cx="186" cy="74" r="12.6" fill="none" stroke="#5f6269" stroke-width=".8"/><circle cx="186" cy="74" r="9.2" fill="#4a4d54"/>',
  '<path d="M186 74 L186 65.5 M186 74 L194.1 71.4 M186 74 L191 80.9 M186 74 L181 80.9 M186 74 L177.9 71.4" stroke="#e3e5e8" stroke-width="3.2" stroke-linecap="round"/><circle cx="186" cy="74" r="3.4" fill="#cfd2d6"/><circle cx="186" cy="74" r="1.3" fill="#3b3e44"/></g></g>',
  '</g></svg>'
  ].join("");
  function svg(p){return SVG.split("cb").join(p)}

  var CSS=[
  'body{padding-bottom:92px}',
  '#ruta{position:fixed;left:0;right:0;bottom:0;height:7px;z-index:4;pointer-events:none;background:#101010;border-top:1px solid #262626}',
  '#ruta::after{content:"";position:absolute;left:0;right:0;top:2px;height:2px;opacity:.55;background:repeating-linear-gradient(90deg,#ffd400 0 26px,transparent 26px 52px)}',
  '#cam{position:fixed;left:0;bottom:7px;z-index:5;pointer-events:none;will-change:transform}',
  '#cam svg{display:block;height:auto;overflow:visible}',
  '.tilt{transform-origin:120px 80px}',
  '@keyframes camidle{0%,100%{transform:translateY(0)}50%{transform:translateY(-.8px)}}',
  '.idle.on{animation:camidle .4s ease-in-out infinite}',
  '@keyframes camhumo{0%{opacity:0;transform:translate(0,0) scale(.4)}20%{opacity:.5}100%{opacity:0;transform:translate(-24px,-7px) scale(1.7)}}',
  '.mov .humo circle{animation:camhumo .9s ease-out infinite;transform-box:fill-box;transform-origin:center}',
  '.humo circle:nth-child(2){animation-delay:.3s}.humo circle:nth-child(3){animation-delay:.6s}',
  '.beam{opacity:.55}',
  '@keyframes cambeam{0%,100%{opacity:.55}50%{opacity:1}}',
  '#intro.stop .beam{animation:cambeam .8s ease-in-out 3}',
  '#intro{position:fixed;top:0;right:0;bottom:0;left:0;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden;opacity:0;transition:opacity .5s;cursor:pointer;background:radial-gradient(ellipse at 50% 62%,rgba(255,212,0,.16),rgba(0,0,0,.94) 68%)}',
  '#intro.on{opacity:1}',
  '#intro .ilogo{width:min(72vw,380px);height:auto;transform:scale(.6);opacity:0;transition:transform 1s cubic-bezier(.2,.9,.3,1.25),opacity .7s .2s}',
  '#intro.on .ilogo{transform:none;opacity:1}',
  '#intro .iscene{position:relative;width:100%;display:flex;justify-content:center}',
  '#intro .itruck svg{display:block;width:100%;height:auto;overflow:visible}',
  '#intro .cr{transform-box:fill-box;transform-origin:50% 50%}',
  '#intro .iroad{position:absolute;left:0;right:0;height:3px;opacity:.7;background:repeating-linear-gradient(90deg,#ffd400 0 34px,transparent 34px 68px)}',
  '#intro .ihola{font:italic 34px/1.1 Anton,Impact,sans-serif;color:#ffd400;text-align:center;padding:0 16px;opacity:0;transform:translateY(8px);transition:opacity .5s,transform .5s;text-shadow:0 0 18px rgba(255,212,0,.5)}',
  '#intro.stop .ihola{opacity:1;transform:none}',
  '#intro .iskip{position:absolute;bottom:18px;color:#8a8a8a;font:13px Inter,sans-serif}'
  ].join("");

  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}

  function intro(fin){
    var ov=document.createElement("div");ov.id="intro";
    var tw=Math.min(innerWidth*.92,680),th=tw*96/240,sc=tw/240;
    ov.innerHTML='<img class="ilogo" src="assets/logo.png" alt="">'+
      '<div class="iscene" style="height:'+th+'px"><div class="itruck" style="width:'+tw+'px">'+svg("ci")+'</div><div class="iroad" style="bottom:'+(th*.0625-1)+'px"></div></div>'+
      '<div class="ihola">¡Bienvenido a '+(C.nombre||"la barbería")+'!</div><div class="iskip">Tocá para entrar</div>';
    var img=ov.querySelector(".ilogo");img.onerror=function(){img.style.display="none"};
    document.body.appendChild(ov);
    document.documentElement.style.overflow="hidden";
    var tr=ov.querySelector(".itruck"),tg=tr.querySelector(".tilt"),rs=tr.querySelectorAll(".cr");
    var cerrado=false,tm=[];
    function T(f,ms){tm.push(setTimeout(f,ms))}
    function cerrar(){if(cerrado)return;cerrado=true;tm.forEach(clearTimeout);ov.remove();document.documentElement.style.overflow="";fin()}
    ov.addEventListener("click",cerrar);
    requestAnimationFrame(function(){ov.classList.add("on")});

    var start=innerWidth/2+tw/2+40,D=2600,E="cubic-bezier(.15,.8,.25,1)",R=16*sc;
    var rot=start/R*57.2958,i;
    tr.classList.add("mov");
    tr.animate([{transform:"translateX("+(-start)+"px)"},{transform:"translateX(0px)"}],{duration:D,easing:E,fill:"both"});
    for(i=0;i<rs.length;i++)rs[i].animate([{transform:"rotate(0deg)"},{transform:"rotate("+rot+"deg)"}],{duration:D,easing:E,fill:"both"});
    tg.animate([{transform:"rotate(-2.5deg)",offset:0},{transform:"rotate(-1deg)",offset:.3},{transform:"rotate(0deg)",offset:.65},{transform:"rotate(3.2deg)",offset:.9},{transform:"rotate(0deg)",offset:1}],{duration:D,easing:"linear",fill:"both"});

    T(function(){tr.classList.remove("mov");ov.classList.add("stop")},D);
    T(function(){
      var go=innerWidth/2+tw/2+120,E2="cubic-bezier(.6,0,.9,.5)";
      tr.classList.add("mov");
      tr.animate([{transform:"translateX(0px)"},{transform:"translateX("+go+"px)"}],{duration:1000,easing:E2,fill:"both"});
      for(var j=0;j<rs.length;j++)rs[j].animate([{transform:"rotate("+rot+"deg)"},{transform:"rotate("+(rot+go/R*57.2958)+"deg)"}],{duration:1000,easing:E2,fill:"both"});
      tg.animate([{transform:"rotate(0deg)"},{transform:"rotate(-3.5deg)"}],{duration:500,easing:"ease-out",fill:"both"});
    },D+2100);
    T(function(){ov.classList.remove("on")},D+2700);
    T(cerrar,D+3300);
  }

  function iniciar(){
    var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
    var ruta=document.createElement("div");ruta.id="ruta";
    var cam=document.createElement("div");cam.id="cam";
    cam.innerHTML=svg("cc");
    document.body.append(ruta,cam);
    var sv=cam.querySelector("svg"),idle=cam.querySelector(".idle"),tg=cam.querySelector(".tilt"),ruedas=cam.querySelectorAll(".cr");
    var w=0,sc=1,x=0,tx=0,v=0,tilt=0,ang=0,running=false,esperando=false,last=0;

    function medir(){w=innerWidth<600?120:170;sc=w/240;sv.style.width=w+"px"}
    function rango(){return Math.max(1,innerWidth-w-16)}
    function objetivo(){var h=document.documentElement.scrollHeight-innerHeight;var p=h>20?Math.min(1,Math.max(0,scrollY/h)):.5;return 8+p*rango()}
    function aplicar(){
      cam.style.transform="translate3d("+x+"px,0,0)";
      tg.style.transform="rotate("+tilt+"deg)";
      for(var i=0;i<ruedas.length;i++)ruedas[i].setAttribute("transform","rotate("+ang+" "+ruedas[i].getAttribute("data-cx")+" 74)");
    }
    function tick(t){
      var dt=Math.min(40,t-(last||t));last=t;
      var d=tx-x,max=26;
      var nv=Math.max(-max,Math.min(max,d*0.07))*(dt/16.67);
      var dv=nv-v;v=nv;x+=v;
      var objT=dv<0?-dv*6:-dv*.5;
      objT=Math.max(-3.5,Math.min(3.5,objT));
      tilt+=(objT-tilt)*.25;
      ang+=(v/sc)/16*57.2958;
      aplicar();
      if(Math.abs(d)<.4&&Math.abs(v)<.05&&Math.abs(tilt)<.05){
        x=tx;v=0;tilt=0;running=false;last=0;aplicar();
        cam.classList.remove("mov");idle.classList.add("on");
        return;
      }
      requestAnimationFrame(tick);
    }
    function kick(){
      if(esperando)return;
      if(reduce){x=tx;aplicar();return}
      if(!running){running=true;idle.classList.remove("on");cam.classList.add("mov");requestAnimationFrame(tick)}
    }
    function arrancar(desdeIzq){
      var f=parseFloat(ss("cam_f"));
      if(reduce){x=tx=objetivo();aplicar();return}
      x=(desdeIzq||isNaN(f))?-w-40:8+f*rango();
      tx=objetivo();aplicar();kick();
    }

    medir();
    var visto=ss("cam_v");
    ss("cam_v","1");
    if(!visto&&!reduce){
      esperando=true;cam.style.visibility="hidden";ruta.style.opacity="0";
      intro(function(){esperando=false;cam.style.visibility="";ruta.style.opacity="";arrancar(true)});
    }else arrancar(false);

    addEventListener("scroll",function(){tx=objetivo();kick()},{passive:true});
    addEventListener("resize",function(){medir();tx=objetivo();kick()});
    addEventListener("load",function(){tx=objetivo();kick()});
    addEventListener("pagehide",function(){ss("cam_f",String((x-8)/rango()))});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
})();
