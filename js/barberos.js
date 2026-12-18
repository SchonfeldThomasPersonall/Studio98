(function(){
  var C=window.CONFIG,$=function(i){return document.getElementById(i)};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  var money=function(n){return "$"+Number(n||0).toLocaleString("es-AR")};
  var fdate=function(d,full){return new Date(d).toLocaleString("es-AR",full?{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}:{day:"2-digit",month:"2-digit",year:"2-digit"})};
  var sb=window.supabase.createClient(C.supabase.url,C.supabase.key);
  var yo=null,regs=[],clis=[],equipo={};
  function msg(id,t,ok){var e=$(id);e.textContent=t;e.style.color=ok?"var(--y)":"#ff7b7b"}
  function wa(t){var d=String(t||"").replace(/\D/g,"");if(!d)return null;if(d.length===10)d="549"+d;return "https://wa.me/"+d}
  function fill(tb,rows,cols){tb.replaceChildren();if(!rows.length){var r=el("tr"),c=el("td","",""+"Sin datos todavía.");c.colSpan=cols;r.appendChild(c);tb.appendChild(r);return}rows.forEach(function(cells){var r=el("tr");cells.forEach(function(x){var c=el("td");if(x instanceof Node)c.appendChild(x);else c.textContent=x;r.appendChild(c)});tb.appendChild(r)})}

  // opciones
  var SERV=C.servicios.map(function(s){return{n:s.nombre,p:s.precio}});
  if(C.promo)SERV.push({n:"Promo "+C.promo.titulo.toLowerCase(),p:C.promo.precio});
  var BEB=[{n:"Ninguna",p:0}].concat(C.bebidas.map(function(b){return{n:b.nombre,p:b.precio}}));
  function opts(sel,arr){arr.forEach(function(o,i){var e=el("option",null,o.n+(o.p?" · "+money(o.p):""));e.value=i;sel.appendChild(e)})}
  opts($("f-serv"),SERV);opts($("f-beb"),BEB);
  function calc(){$("f-total").value=SERV[$("f-serv").value].p+BEB[$("f-beb").value].p*(parseInt($("f-cant").value)||0)}
  ["f-serv","f-beb","f-cant"].forEach(function(i){$(i).addEventListener("input",calc)});calc();

  // pestañas
  document.querySelectorAll(".tabs button").forEach(function(b){b.addEventListener("click",function(){
    document.querySelectorAll(".tabs button").forEach(function(x){x.classList.toggle("on",x===b)});
    ["reg","his","cli","man","mus","fid"].forEach(function(t){$("t-"+t).classList.toggle("hide",t!==b.dataset.t)})})});

  // sesión
  function pantalla(sesion){$("login").classList.toggle("hide",sesion);$("app").classList.toggle("hide",!sesion)}
  async function iniciar(){
    var s=await sb.auth.getSession();
    if(!s.data.session){pantalla(false);return}
    var p=await sb.from("perfiles").select("id,barberia_id,nombre,rol").eq("id",s.data.session.user.id).maybeSingle();
    if(p.error||!p.data){await sb.auth.signOut();pantalla(false);msg("lmsg","Tu usuario todavía no está asociado a una barbería. Avisale al administrador.");return}
    yo=p.data;pantalla(true);$("hola").textContent="Hola, "+yo.nombre+" · "+yo.rol; manana(); musica(); fidelidad();
    cargar();
  }
  $("login").addEventListener("submit",async function(e){e.preventDefault();msg("lmsg","Entrando…",true);
    var r=await sb.auth.signInWithPassword({email:$("em").value.trim(),password:$("pw").value});
    if(r.error){msg("lmsg","Email o contraseña incorrectos.");return}
    $("pw").value="";msg("lmsg","");iniciar()});
  $("salir").addEventListener("click",async function(){await sb.auth.signOut();yo=null;pantalla(false)});

  // datos
  async function cargar(){
    var r=await Promise.all([
      sb.from("registros").select("id,fecha,servicio,bebida,total,barbero_id,cliente_id,clientes(nombre,telefono)").order("fecha",{ascending:false}).limit(300),
      sb.from("clientes").select("id,nombre,telefono").order("nombre"),
      sb.from("perfiles").select("id,nombre")]);
    if(r[0].error||r[1].error){msg("fmsg","No se pudieron cargar los datos.");return}
    regs=r[0].data;clis=r[1].data;equipo={};(r[2].data||[]).forEach(function(p){equipo[p.id]=p.nombre});
    render();
  }
  function render(){
    var hoy=new Date().toDateString(),h=regs.filter(function(x){return new Date(x.fecha).toDateString()===hoy});
    $("s-hoy").textContent=h.length;$("s-caja").textContent=money(h.reduce(function(a,x){return a+x.total},0));$("s-cli").textContent=clis.length;
    $("dl").replaceChildren();clis.forEach(function(c){var o=el("option");o.value=c.nombre;$("dl").appendChild(o)});
    fill($("b-his"),regs.slice(0,60).map(function(x){return[fdate(x.fecha,1),x.clientes?x.clientes.nombre:"-",x.servicio,x.bebida||"-",money(x.total),equipo[x.barbero_id]||"-"]}),6);
    var v={};regs.forEach(function(x){if(!x.cliente_id)return;var k=v[x.cliente_id]||(v[x.cliente_id]={n:0,u:x.fecha});v[x.cliente_id].n++});
    fill($("b-cli"),clis.map(function(c){var l=wa(c.telefono),a=null;if(l){a=el("a",null,c.telefono);a.href=l;a.target="_blank";a.rel="noopener"}var s=v[c.id];return[c.nombre,s?s.n:0,s?fdate(s.u):"-",a||"-"]}),4);
  }
  $("f-nom").addEventListener("change",function(){var n=$("f-nom").value.trim().toLowerCase();var c=clis.find(function(x){return x.nombre.toLowerCase()===n});if(c&&c.telefono)$("f-tel").value=c.telefono});

  // guardar
  $("f").addEventListener("submit",async function(e){
    e.preventDefault();var btn=e.submitter;btn.disabled=true;msg("fmsg","Guardando…",true);
    try{
      var nom=$("f-nom").value.trim(),tel=$("f-tel").value.trim(),cid=null;
      var ex=clis.find(function(x){return x.nombre.toLowerCase()===nom.toLowerCase()&&(x.telefono||"")===tel})||(tel&&clis.find(function(x){return x.telefono===tel}));
      if(ex)cid=ex.id;
      else{var ci=await sb.from("clientes").insert({barberia_id:yo.barberia_id,nombre:nom,telefono:tel||null}).select("id").single();if(ci.error)throw ci.error;cid=ci.data.id}
      var cant=parseInt($("f-cant").value)||0,b=BEB[$("f-beb").value];
      var rg=await sb.from("registros").insert({barberia_id:yo.barberia_id,barbero_id:yo.id,cliente_id:cid,servicio:SERV[$("f-serv").value].n,bebida:cant&&b.p?cant+" x "+b.n:null,cantidad_bebida:cant,total:parseInt($("f-total").value)||0,nota:$("f-nota").value.trim()||null});
      if(rg.error)throw rg.error;
      $("f").reset();calc();msg("fmsg","Registro guardado.",true);await cargar();
    }catch(err){msg("fmsg","No se pudo guardar. Revisá los datos e intentá de nuevo.")}
    btn.disabled=false;
  });
    async function manana(){
    var TZ="America/Argentina/Cordoba";
    var hoy=new Date().toLocaleDateString("en-CA",{timeZone:TZ});
    var d=new Date(hoy+"T12:00:00-03:00");d.setDate(d.getDate()+1);
    var ini=new Date(d.toLocaleDateString("en-CA",{timeZone:TZ})+"T00:00:00-03:00"),fin=new Date(ini.getTime()+864e5);
    var dia=ini.toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long",timeZone:TZ});
    var r=await sb.from("turnos").select("id,inicio,cliente_nombre,cliente_telefono,recordado_en,agenda_barberos(nombre)").eq("estado","confirmado").gte("inicio",ini.toISOString()).lt("inicio",fin.toISOString()).order("inicio");
    if(r.error){fill($("b-man"),[],4);return}
    fill($("b-man"),r.data.map(function(t){
      var hora=new Date(t.inicio).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:TZ});
      var bar=t.agenda_barberos?t.agenda_barberos.nombre:"-";
      var b=el("button","chip",t.recordado_en?"Recordado ✓":"Recordar");b.type="button";
      b.onclick=function(){
        var l=wa(t.cliente_telefono);
        if(!l){alert("Este cliente no tiene un WhatsApp válido.");return}
        var txt="Hola "+t.cliente_nombre+"! Te escribimos de "+C.nombre+" para recordarte tu turno de mañana ("+dia+") a las "+hora+" con "+bar+". ¿Lo confirmás? Respondé SÍ para confirmar, o avisanos si necesitás cambiarlo.";
        window.open(l+"?text="+encodeURIComponent(txt),"_blank");
        sb.rpc("marcar_recordado",{p_turno:t.id}).then(function(){b.textContent="Recordado ✓"});
      };
      return[hora,t.cliente_nombre,bar,b]}),4);
  }
    async function musica(){
    var r=await sb.from("pedidos_musica").select("id,tema,nombre,creado").eq("estado","pendiente").order("creado");
    if(r.error){fill($("b-mus"),[],3);return}
    fill($("b-mus"),r.data.map(function(p){
      var box=el("div");box.style.display="flex";box.style.gap="6px";
      function marcar(est){return function(){sb.from("pedidos_musica").update({estado:est}).eq("id",p.id).then(function(x){if(x.error){alert("No se pudo actualizar.");return}musica()})}}
      var a=el("button","chip","Sonó ✓");a.type="button";a.onclick=marcar("sonado");
      var d=el("button","chip danger","Descartar");d.type="button";d.onclick=marcar("descartado");
      box.append(a,d);
      return[p.tema,p.nombre||"-",box]}),3);
  }
  iniciar();
})();
