(function(){
  /* Tarjeta de fidelidad: el cliente consulta sus sellos con su WhatsApp */
  var C=window.CONFIG||{};
  var $=function(i){return document.getElementById(i)};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  function guardar(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

  function css(){
    var s=document.createElement("style");
    s.textContent=[
      '.fid-p{color:var(--mute);margin:0 0 16px;font:15px/1.45 Inter,sans-serif}',
      '.fid-p b{color:var(--y)}',
      '.fid-f{display:flex;gap:8px;flex-wrap:wrap}',
      '.fid-f input{flex:1;min-width:200px}',
      '.fid-f .btn{margin:0}',
      '.fid-g{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:18px 0 8px}',
      '.fid-s{aspect-ratio:1;border-radius:50%;border:2px dashed #3a3a3a;display:grid;place-items:center;font:italic 15px Anton,Impact,sans-serif;color:#5a5a5a;text-align:center;line-height:1}',
      '.fid-s.premio{border-color:var(--y);color:var(--y)}',
      '.fid-s.ok{background:var(--y);border:2px solid var(--y);color:#000;font-size:22px}',
      '.fid-m{margin:10px 0 0;font:600 15px/1.4 Inter,sans-serif}',
      '.fid-m.err{color:#ff8c8c}'
    ].join("");
    document.head.appendChild(s);
  }

  function pintar(res,e){
    res.replaceChildren();
    var g=el("div","fid-g");
    for(var i=1;i<=10;i++){
      var c=el("div","fid-s");
      if(i<=e.sellos){c.classList.add("ok");c.textContent="✓"}
      else if(i===5){c.classList.add("premio");c.textContent="50%"}
      else if(i===10){c.classList.add("premio");c.textContent="GRATIS"}
      else c.textContent=i;
      g.appendChild(c);
    }
    res.appendChild(g);
    var t;
    if(e.total>0&&e.sellos===0)t="¡Completaste la tarjeta! Empieza una nueva. Tu próximo sello es el N°1.";
    else{
      t="Llevás "+e.sellos+" de 10 sellos. ";
      if(e.premio==="50")t+="¡Tu próximo corte tiene 50% de descuento!";
      else if(e.premio==="gratis")t+="¡Tu próximo corte es GRATIS!";
      else t+="Tu próximo corte es el N°"+e.proximo+".";
    }
    res.appendChild(el("p","fid-m",t));
  }

  function armar(sec){
    sec.replaceChildren();
    sec.appendChild(el("h2",null,"Tarjeta de fidelidad"));
    var p=el("p","fid-p");
    p.innerHTML="Cada corte suma un sello. El corte <b>N°5 sale con 50% de descuento</b> y el <b>N°10 es gratis</b>. Pedile al barbero que te selle la tarjeta en cada visita.";
    sec.appendChild(p);
    var f=el("form","fid-f");f.setAttribute("autocomplete","off");
    var i=el("input");i.type="tel";i.inputMode="tel";i.placeholder="Tu WhatsApp (el de tus turnos)";i.maxLength=20;i.setAttribute("aria-label","Tu WhatsApp");
    var b=el("button","btn","Ver mi tarjeta");b.type="submit";
    f.append(i,b);sec.appendChild(f);
    var res=el("div");sec.appendChild(res);
    var sb=window.supabase.createClient(C.supabase.url,C.supabase.key,{auth:{persistSession:false,autoRefreshToken:false}});
    async function consultar(){
      var n=i.value.replace(/\D/g,"");
      if(n.length<8){res.replaceChildren();res.appendChild(el("p","fid-m err","Escribí tu número de WhatsApp con código de área."));return}
      b.disabled=true;
      var x=await sb.rpc("estado_tarjeta",{p_barberia:C.barberiaId,p_tel:i.value});
      b.disabled=false;
      if(x.error||!x.data){res.replaceChildren();res.appendChild(el("p","fid-m err","No pudimos consultar tu tarjeta. Probá de nuevo en un rato."));return}
      guardar("fid_tel",n);pintar(res,x.data);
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
