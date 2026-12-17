(function(){
  /* Acceso del equipo: doble toque sobre la Saveiro abre Barberos / Administración */
  var C=window.CONFIG||{};
  function css(){
    var s=document.createElement("style");
    s.textContent=[
      '#cam{touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}',
      '#cam .tilt{pointer-events:auto}',
      '#acc{position:fixed;top:0;right:0;bottom:0;left:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.82);opacity:0;transition:opacity .25s}',
      '#acc.on{opacity:1}',
      '#acc .accb{width:min(100%,340px);background:#151515;border:1px solid #2a2a2a;border-radius:16px;padding:22px;text-align:center;transform:translateY(10px);transition:transform .25s}',
      '#acc.on .accb{transform:none}',
      '#acc h3{margin:0 0 4px;font:22px/1.1 Anton,Impact,sans-serif;letter-spacing:.5px;color:#ffd400}',
      '#acc p{margin:0 0 16px;font:13px Inter,sans-serif;color:#9a9a9a}',
      '#acc a.accl{display:block;margin:10px 0 0;padding:14px;border-radius:10px;background:#ffd400;color:#000;text-decoration:none;font:600 16px Inter,sans-serif}',
      '#acc a.accl.alt{background:transparent;color:#ffd400;border:1.5px solid #ffd400}',
      '#acc button{margin-top:16px;background:none;border:0;color:#8a8a8a;font:14px Inter,sans-serif;cursor:pointer;padding:8px}'
    ].join("");
    document.head.appendChild(s);
  }
  function abrir(){
    if(document.getElementById("acc"))return;
    try{if(navigator.vibrate)navigator.vibrate(15)}catch(e){}
    var ov=document.createElement("div");ov.id="acc";
    ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Acceso del equipo");
    ov.innerHTML='<div class="accb"><h3>Acceso del equipo</h3><p>'+(C.nombre||"Barbería")+'</p>'+
      '<a class="accl" href="barberos.html">Barberos</a>'+
      '<a class="accl alt" href="admin.html">Administración</a>'+
      '<button type="button">Cerrar</button></div>';
    function cerrar(){ov.classList.remove("on");setTimeout(function(){ov.remove()},250);document.removeEventListener("keydown",tecla)}
    function tecla(e){if(e.key==="Escape")cerrar()}
    ov.addEventListener("click",function(e){if(e.target===ov||e.target.tagName==="BUTTON")cerrar()});
    document.addEventListener("keydown",tecla);
    document.body.appendChild(ov);
    requestAnimationFrame(function(){ov.classList.add("on")});
  }
  function ligar(){
    var cam=document.getElementById("cam");
    if(!cam)return false;
    var ultimo=0;
    cam.addEventListener("click",function(){
      var t=Date.now();
      if(t-ultimo<500){ultimo=0;abrir()}else ultimo=t;
    });
    return true;
  }
  function iniciar(){
    css();
    if(ligar())return;
    var n=0,iv=setInterval(function(){if(ligar()||++n>40)clearInterval(iv)},250);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
})();
