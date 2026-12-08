(function(){
  var C=window.CONFIG||{};
  if(C.camioneta===false)return;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

  var SVG=[
  '<svg viewBox="0 0 240 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
  '<defs>',
  '<linearGradient id="cb1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3a6ab"/><stop offset=".5" stop-color="#707378"/><stop offset="1" stop-color="#45474b"/></linearGradient>',
  '<linearGradient id="cb2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34404e"/><stop offset="1" stop-color="#0e1218"/></linearGradient>',
  '<radialGradient id="cb3" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#cbced3"/><stop offset="1" stop-color="#8b8e94"/></radialGradient>',
  '<radialGradient id="cb4"><stop offset="0" stop-color="#ffd400" stop-opacity=".9"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient>',
  '<linearGradient id="cb5" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd400" stop-opacity=".55"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></linearGradient>',
  '</defs>',
  '<ellipse cx="120" cy="90" rx="112" ry="3" fill="#000" opacity=".55"/>',
  '<g class="idle"><g class="tilt">',
  '<path d="M229 55 L276 40 L276 74 Z" fill="url(#cb5)"/>',
  '<path d="M10 80 L10 52 L114 50 L118 30 Q121 25 134 25 L153 25 Q159 25 164 32 L178 46 L218 50 Q228 51 229 58 L230 80 Z" fill="url(#cb1)"/>',
  '<path d="M11 52 L113 50 L112 45 Q60 42 12 47 Z" fill="#2a2c30"/>',
  '<path d="M124 33 L151 33 Q155 33 158 36 L170 46 L124 46 Z" fill="url(#cb2)"/>',
  '<path d="M130 34 L138 34 L128 45 L124 45 L124 38 Z" fill="#fff" opacity=".13"/>',
  '<path d="M12 59 L226 60" stroke="#d0d3d7" stroke-width="1" opacity=".5" fill="none"/>',
  '<path d="M124 46 L124 78 M165 47 L165 78" stroke="#202225" stroke-width="1" opacity=".4" fill="none"/>',
  '<rect x="146" y="52" width="8" height="2.2" rx="1" fill="#2a2c30"/>',
  '<path d="M171 44 L178 44 L177 48 L172 48 Z" fill="#26282b"/>',
  '<rect x="10" y="76" width="220" height="4" fill="#323437"/>',
  '<path d="M206 66 L231 66 L231 80 L204 80 Z" fill="#3a3c40"/>',
  '<circle cx="212" cy="64" r="4.4" fill="#f2f2f2"/><circle cx="212" cy="64" r="2.7" fill="#ffe680"/>',
  '<path d="M222 51 L229 53 L229 60 L222 59 Z" fill="#ffd400"/>',
  '<ellipse cx="229" cy="56" rx="13" ry="8" fill="url(#cb4)" opacity=".75"/>',
  '<rect x="10" y="53" width="3" height="7" rx="1" fill="#e5322d"/>',
  '<path d="M39 80 A19 19 0 0 1 77 80 Z M167 80 A19 19 0 0 1 205 80 Z" fill="#0b0b0c"/>',
  '</g>',
  '<g class="cr" data-cx="58"><circle cx="58" cy="75" r="14" fill="#131314"/><circle cx="58" cy="75" r="10.5" fill="url(#cb3)"/><circle cx="58" cy="75" r="10.5" fill="none" stroke="#6d7076" stroke-width="1"/>',
  '<path d="M58 75 L58 66 M58 75 L66.6 72.2 M58 75 L63.3 82.3 M58 75 L52.7 82.3 M58 75 L49.4 72.2" stroke="#868990" stroke-width="2.2" stroke-linecap="round"/><circle cx="58" cy="75" r="2.2" fill="#454850"/></g>',
  '<g class="cr" data-cx="186"><circle cx="186" cy="75" r="14" fill="#131314"/><circle cx="186" cy="75" r="10.5" fill="url(#cb3)"/><circle cx="186" cy="75" r="10.5" fill="none" stroke="#6d7076" stroke-width="1"/>',
  '<path d="M186 75 L186 66 M186 75 L194.6 72.2 M186 75 L191.3 82.3 M186 75 L180.7 82.3 M186 75 L177.4 72.2" stroke="#868990" stroke-width="2.2" stroke-linecap="round"/><circle cx="186" cy="75" r="2.2" fill="#454850"/></g>',
  '</g></svg>'
  ].join("");

  var CSS=[
  'body{padding-bottom:72px}',
  '#ruta{position:fixed;left:0;right:0;bottom:0;height:7px;z-index:4;pointer-events:none;background:#101010;border-top:1px solid #262626}',
  '#ruta::after{content:"";position:absolute;left:0;right:0;top:2px;height:2px;opacity:.55;background:repeating-linear-gradient(90deg,#ffd400 0 26px,transparent 26px 52px)}',
  '#cam{position:fixed;left:0;bottom:7px;z-index:5;pointer-events:none;will-change:transform}',
  '#cam svg{display:block;height:auto;overflow:visible}',
  '#cam .tilt{transform-origin:120px 80px}',
  '@keyframes camidle{0%,100%{transform:translateY(0)}50%{transform:translateY(-.8px)}}',
  '#cam .idle.on{animation:camidle .4s ease-in-out infinite}',
  '#cam .bub{position:absolute;bottom:100%;left:50%;transform:translate(-50%,6px);opacity:0;transition:opacity .3s,transform .3s;background:#ffd400;color:#000;font:600 13px Inter,sans-serif;padding:7px 12px;border-radius:12px;white-space:nowrap;margin-bottom:6px}',
  '#cam .bub.on{opacity:1;transform:translate(-50%,0)}',
  '#cam .bub::after{content:"";position:absolute;top:100%;left:50%;margin-left:-6px;border:6px solid transparent;border-top-color:#ffd400}'
  ].join("");

  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}

  function iniciar(){
    var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
    var ruta=document.createElement("div");ruta.id="ruta";
    var cam=document.createElement("div");cam.id="cam";
    var bub=document.createElement("div");bub.className="bub";bub.textContent="¡Bienvenido a "+(C.nombre||"la barbería")+"!";
    cam.appendChild(bub);cam.insertAdjacentHTML("beforeend",SVG);
    document.body.append(ruta,cam);
    var svg=cam.querySelector("svg"),idle=cam.querySelector(".idle"),tg=cam.querySelector(".tilt"),ruedas=cam.querySelectorAll(".cr");
    var w=0,sc=1,x=0,tx=0,v=0,tilt=0,ang=0,running=false,welcome=false,last=0;

    function medir(){w=innerWidth<600?104:132;sc=w/240;svg.style.width=w+"px"}
    function rango(){return Math.max(1,innerWidth-w-16)}
    function objetivo(){var h=document.documentElement.scrollHeight-innerHeight;var p=h>20?Math.min(1,Math.max(0,scrollY/h)):.5;return 8+p*rango()}
    function aplicar(){
      cam.style.transform="translate3d("+x+"px,0,0)";
      tg.style.transform="rotate("+tilt+"deg)";
      for(var i=0;i<ruedas.length;i++)ruedas[i].setAttribute("transform","rotate("+ang+" "+ruedas[i].getAttribute("data-cx")+" 75)");
    }
    function bienvenida(){
      bub.classList.add("on");
      setTimeout(function(){bub.classList.remove("on");welcome=false;tx=objetivo();kick()},3200);
    }
    function tick(t){
      var dt=Math.min(40,t-(last||t));last=t;
      var d=tx-x,max=welcome?16:26;
      var nv=Math.max(-max,Math.min(max,d*0.07))*(dt/16.67);
      var dv=nv-v;v=nv;x+=v;
      var objT=dv<0?-dv*6:-dv*.5;
      objT=Math.max(-3.5,Math.min(3.5,objT));
      tilt+=(objT-tilt)*.25;
      ang+=(v/sc)/14*57.2958;
      aplicar();
      if(Math.abs(d)<.4&&Math.abs(v)<.05&&Math.abs(tilt)<.05){
        x=tx;v=0;tilt=0;running=false;last=0;aplicar();idle.classList.add("on");
        if(welcome&&!bub.classList.contains("on"))bienvenida();
        return;
      }
      requestAnimationFrame(tick);
    }
    function kick(){
      if(reduce){x=tx;aplicar();return}
      if(!running){running=true;idle.classList.remove("on");requestAnimationFrame(tick)}
    }

    medir();
    var visto=ss("cam_v"),f=parseFloat(ss("cam_f"));
    ss("cam_v","1");
    if(reduce){x=tx=objetivo();aplicar()}
    else if(!visto){welcome=true;x=-w-40;tx=(innerWidth-w)/2;aplicar();kick()}
    else{x=isNaN(f)?-w-40:8+f*rango();tx=objetivo();aplicar();kick()}

    addEventListener("scroll",function(){if(welcome)return;tx=objetivo();kick()},{passive:true});
    addEventListener("resize",function(){medir();if(!welcome)tx=objetivo();kick()});
    addEventListener("load",function(){if(!welcome){tx=objetivo();kick()}});
    addEventListener("pagehide",function(){ss("cam_f",String((x-8)/rango()))});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
})();
