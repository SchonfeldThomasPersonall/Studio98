(function(){
  var C=window.CONFIG,$=function(i){return document.getElementById(i)};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  var TZ="America/Argentina/Cordoba";
  var sb=window.supabase.createClient(C.supabase.url,C.supabase.key);
  var slots=[],sel={dia:null,barbero:null,inicio:null};
  var fm=function(i,o){o.timeZone=TZ;return new Date(i).toLocaleString("es-AR",o)};
  var key=function(i){return new Date(i).toLocaleDateString("en-CA",{timeZone:TZ})};
  var corto=function(i){return fm(i,{weekday:"short",day:"numeric",month:"numeric"})};
  var largo=function(i){return fm(i,{weekday:"long",day:"numeric",month:"long"})};
  var hora=function(i){return fm(i,{hour:"2-digit",minute:"2-digit",hour12:false})};
  function show(id,v){$(id).classList.toggle("hide",!v)}
  function chip(box,t,on,fn){var b=el("button","chip"+(on?" on":""),t);b.type="button";b.onclick=fn;box.appendChild(b)}
  function msg(t,ok){var e=$("fmsg");e.textContent=t;e.style.color=ok?"var(--y)":"#ff7b7b"}
  (C.horarios||[]).forEach(function(h){$("hor-t").appendChild(el("div",null,h))});

  async function cargar(){
    var r=await sb.rpc("turnos_disponibles",{p_barberia:C.barberiaId});
    if(r.error||!r.data||!r.data.length){
      show("flujo",false);show("cargando",true);
      $("cargando").textContent=r.error?"No se pudieron cargar los horarios. Escribinos por WhatsApp.":"No hay horarios disponibles por ahora. Escribinos por WhatsApp.";
      return}
    slots=r.data;show("cargando",false);show("flujo",true);
    sel={dia:null,barbero:null,inicio:null};dias();
  }
  function dias(){
    var box=$("c-dias"),seen={};box.replaceChildren();
    slots.forEach(function(s){var k=key(s.inicio);if(seen[k])return;seen[k]=1;
      chip(box,corto(s.inicio),sel.dia===k,function(){sel={dia:k,barbero:null,inicio:null};dias()})});
    barberos();
  }
  function barberos(){
    show("k-bar",!!sel.dia);var box=$("c-bar"),seen={};box.replaceChildren();
    if(sel.dia)slots.filter(function(s){return key(s.inicio)===sel.dia}).forEach(function(s){
      if(seen[s.barbero_id])return;seen[s.barbero_id]=1;
      chip(box,s.barbero,sel.barbero===s.barbero_id,function(){sel.barbero=s.barbero_id;sel.inicio=null;barberos()})});
    horas();
  }
  function horas(){
    var ok=sel.dia&&sel.barbero;show("k-hor",!!ok);var box=$("c-hor");box.replaceChildren();
    if(ok)slots.filter(function(s){return key(s.inicio)===sel.dia&&s.barbero_id===sel.barbero}).forEach(function(s){
      chip(box,hora(s.inicio),sel.inicio===s.inicio,function(){sel.inicio=s.inicio;horas()})});
    datos();
  }
  function actual(){return slots.find(function(x){return x.inicio===sel.inicio&&x.barbero_id===sel.barbero})}
  function datos(){
    var s=sel.inicio&&actual();show("f",!!s);
    if(s)$("resumen").textContent=largo(s.inicio)+" a las "+hora(s.inicio)+" con "+s.barbero;
  }
  function confirmado(d,nombre,barbero){
    show("flujo",false);show("ok",true);msg("");
    var t=largo(d.inicio)+" a las "+hora(d.inicio);
    $("ok-txt").textContent=t+" con "+barbero+".";
    var c=C.contactos.find(function(x){return x.nombre===barbero})||C.contactos[0];
    $("ok-wa").href="https://wa.me/"+c.whatsapp+"?text="+encodeURIComponent("Hola "+barbero+", soy "+nombre+". Confirmo mi turno en "+C.nombre+" el "+t+".");
  }
  $("f").addEventListener("submit",async function(e){
    e.preventDefault();var btn=e.submitter,s=actual();if(!s)return;
    btn.disabled=true;msg("Reservando…",true);
    var nombre=$("nom").value.trim();
    var r=await sb.rpc("reservar_turno",{p_barberia:C.barberiaId,p_barbero:s.barbero_id,p_inicio:s.inicio,p_nombre:nombre,p_telefono:$("tel").value});
    btn.disabled=false;
    if(r.error){msg(r.error.message||"No se pudo reservar. Probá de nuevo.");if(/disponible/.test(r.error.message||""))cargar();return}
    confirmado(r.data,nombre,s.barbero);
  });
  cargar();
})();
