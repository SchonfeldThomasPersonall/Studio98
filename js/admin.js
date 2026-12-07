
(function(){
  var C=window.CONFIG,$=function(i){return document.getElementById(i)};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  var money=function(n){return "$"+Number(n||0).toLocaleString("es-AR")};
  var fdate=function(d){return new Date(d).toLocaleDateString("es-AR",{day:"2-digit",month:"2-digit",year:"2-digit"})};
  var sb=window.supabase.createClient(C.supabase.url,C.supabase.key);
  var yo=null,all=[],equipo={};
  function msg(t,ok){var e=$("lmsg");e.textContent=t;e.style.color=ok?"var(--y)":"#ff7b7b"}
  function wa(t){var d=String(t||"").replace(/\D/g,"");if(!d)return null;if(d.length===10)d="549"+d;return "https://wa.me/"+d}
  function fill(tb,rows,cols){tb.replaceChildren();if(!rows.length){var r=el("tr"),c=el("td",null,"Sin datos.");c.colSpan=cols;r.appendChild(c);tb.appendChild(r);return}rows.forEach(function(cells){var r=el("tr");cells.forEach(function(x){var c=el("td");if(x instanceof Node)c.appendChild(x);else c.textContent=x;r.appendChild(c)});tb.appendChild(r)})}
  function pantalla(s){$("login").classList.toggle("hide",s);$("app").classList.toggle("hide",!s)}

  async function iniciar(){
    var s=await sb.auth.getSession();
    if(!s.data.session){pantalla(false);return}
    var p=await sb.from("perfiles").select("id,barberia_id,nombre,rol").eq("id",s.data.session.user.id).maybeSingle();
    if(p.error||!p.data||p.data.rol!=="admin"){await sb.auth.signOut();pantalla(false);msg("Esta sección es solo para administradores.");return}
      yo=p.data;pantalla(true);$("hola").textContent="Hola, "+yo.nombre;cargar();turnos();
  }
  $("login").addEventListener("submit",async function(e){e.preventDefault();msg("Entrando…",true);
    var r=await sb.auth.signInWithPassword({email:$("em").value.trim(),password:$("pw").value});
    if(r.error){msg("Email o contraseña incorrectos.");return}$("pw").value="";msg("");iniciar()});
  $("salir").addEventListener("click",async function(){await sb.auth.signOut();yo=null;pantalla(false)});

  async function cargar(){
    var r=await Promise.all([
      sb.from("registros").select("id,fecha,servicio,bebida,cantidad_bebida,total,barbero_id,cliente_id,clientes(nombre,telefono)").order("fecha",{ascending:false}).limit(5000),
      sb.from("perfiles").select("id,nombre")]);
    if(r[0].error){alert("No se pudieron cargar los datos.");return}
    all=r[0].data;equipo={};(r[1].data||[]).forEach(function(p){equipo[p.id]=p.nombre});
    var sel=$("p-bar");sel.length=1;Object.keys(equipo).forEach(function(id){var o=el("option",null,equipo[id]);o.value=id;sel.appendChild(o)});
    render();
  }
  function desde(){var n=new Date(),p=$("p-per").value;
    if(p==="hoy")return new Date(n.getFullYear(),n.getMonth(),n.getDate());
    if(p==="7")return new Date(Date.now()-7*864e5);
    if(p==="mes")return new Date(n.getFullYear(),n.getMonth(),1);
    return new Date(0)}
  function filtrados(){var d=desde(),b=$("p-bar").value;return all.filter(function(x){return new Date(x.fecha)>=d&&(!b||x.barbero_id===b)})}
  function agrupar(list,key){var m={};list.forEach(function(x){var k=key(x),o=m[k]||(m[k]={k:k,n:0,t:0});o.n++;o.t+=x.total});return Object.keys(m).map(function(k){return m[k]}).sort(function(a,b){return b.t-a.t})}
  function render(){
    var f=filtrados(),caja=f.reduce(function(a,x){return a+x.total},0);
    $("s-n").textContent=f.length;$("s-caja").textContent=money(caja);$("s-prom").textContent=money(f.length?Math.round(caja/f.length):0);
    $("s-beb").textContent=f.reduce(function(a,x){return a+(x.cantidad_bebida||0)},0);
    fill($("b-bar"),agrupar(f,function(x){return equipo[x.barbero_id]||"-"}).map(function(o){return[o.k,o.n,money(o.t)]}),3);
    fill($("b-ser"),agrupar(f,function(x){return x.servicio}).map(function(o){return[o.k,o.n,money(o.t)]}),3);
    var cl=agrupar(f.filter(function(x){return x.cliente_id}),function(x){return x.clientes?x.clientes.nombre:"-"});
    fill($("b-top"),cl.slice(0,10).map(function(o){return[o.k,o.n,money(o.t)]}),3);
    var u={};all.forEach(function(x){if(!x.cliente_id||!x.clientes)return;if(!u[x.cliente_id])u[x.cliente_id]={n:x.clientes.nombre,t:x.clientes.telefono,f:x.fecha}});
    var lim=Date.now()-30*864e5;
    fill($("b-vol"),Object.keys(u).map(function(k){return u[k]}).filter(function(c){return new Date(c.f)<lim}).sort(function(a,b){return new Date(a.f)-new Date(b.f)}).slice(0,20).map(function(c){var l=wa(c.t),a=null;if(l){a=el("a","link",c.t);a.href=l;a.target="_blank";a.rel="noopener"}return[c.n,fdate(c.f),a||"-"]}),3);
  }
  ["p-per","p-bar"].forEach(function(i){$(i).addEventListener("change",render)});

  function cel(v){var s=String(v==null?"":v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
  $("csv").addEventListener("click",function(){
    var rows=[["Fecha","Cliente","Teléfono","Servicio","Bebida","Total","Barbero"]].concat(filtrados().map(function(x){return[new Date(x.fecha).toLocaleString("es-AR"),x.clientes?x.clientes.nombre:"",x.clientes?x.clientes.telefono:"",x.servicio,x.bebida,x.total,equipo[x.barbero_id]||""]}));
    var csv="\ufeff"+rows.map(function(r){return r.map(cel).join(";")}).join("\r\n");
    var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.download="studio98-registros.csv";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)});
    var TZ="America/Argentina/Cordoba";
  async function turnos(){
    var r=await sb.from("turnos").select("id,inicio,cliente_nombre,cliente_telefono,agenda_barberos(nombre)").eq("estado","confirmado").gte("inicio",new Date().toISOString()).order("inicio").limit(100);
    if(r.error){fill($("b-tur"),[],6);return}
    fill($("b-tur"),r.data.map(function(t){
      var l=wa(t.cliente_telefono),a=null;if(l){a=el("a","link",t.cliente_telefono);a.href=l;a.target="_blank";a.rel="noopener"}
      var b=el("button","chip","Cancelar");b.type="button";
      b.onclick=async function(){
        if(!confirm("¿Cancelar el turno de "+t.cliente_nombre+"?"))return;
        b.disabled=true;
        var u=await sb.from("turnos").update({estado:"cancelado"}).eq("id",t.id);
        if(u.error){alert("No se pudo cancelar.");b.disabled=false;return}
        turnos();
      };
      var d=new Date(t.inicio);
      return[d.toLocaleDateString("es-AR",{weekday:"short",day:"numeric",month:"numeric",timeZone:TZ}),d.toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:TZ}),t.agenda_barberos?t.agenda_barberos.nombre:"-",t.cliente_nombre,a||"-",b]}),6);
  }
  iniciar();
})();
