(function(){
  /* Administración de servicios y productos (solo rol admin) */
  var $=function(i){return document.getElementById(i)};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  var money=function(n){return n==null?"Consultar":"$"+Number(n).toLocaleString("es-AR")};
  var SB=null,BID=null,listo=false;

  var TABLAS=[
    {t:"servicios",titulo:"Servicios",nuevo:"Agregar servicio",dup:"Ya existe un servicio con ese nombre en esa categoría.",
     campos:[
      {k:"categoria",l:"Categoría (ej: Corte y barba, Colorimetría)",tipo:"text",req:1,max:40,lista:1},
      {k:"nombre",l:"Nombre del servicio",tipo:"text",req:1,max:60},
      {k:"descripcion",l:"Descripción (opcional)",tipo:"text",max:200},
      {k:"precio",l:"Precio en pesos (dejalo vacío para mostrar 'Consultar')",tipo:"num"},
      {k:"desde",l:"Mostrar el precio como 'desde'",tipo:"check",def:false},
      {k:"orden",l:"Orden (el número más chico aparece primero)",tipo:"int",def:100},
      {k:"activo",l:"Visible en la página",tipo:"check",def:true}],
     cols:["categoria","nombre","precio"],toggles:[]},
    {t:"productos",titulo:"Productos",nuevo:"Agregar producto",dup:"Ya existe un producto con ese nombre.",
     campos:[
      {k:"nombre",l:"Nombre del producto",tipo:"text",req:1,max:60},
      {k:"descripcion",l:"Descripción (opcional)",tipo:"text",max:200},
      {k:"precio",l:"Precio en pesos (vacío = sin precio)",tipo:"num"},
      {k:"foto",l:"Foto: ruta del archivo en el sitio (ej: assets/productos/cera.jpg)",tipo:"text",max:200},
      {k:"disponible",l:"Hay stock",tipo:"check",def:true},
      {k:"orden",l:"Orden (el número más chico aparece primero)",tipo:"int",def:100},
      {k:"activo",l:"Visible en la página",tipo:"check",def:true}],
     cols:["nombre","precio"],toggles:[["disponible","Hay stock","Sin stock"]]}
  ];

  function btn(txt,cls,fn){var b=el("button","chip"+(cls?" "+cls:""),txt);b.type="button";b.onclick=fn;return b}

  function armar(T,host){
    var rows=[],edit=null;
    var card=el("div","card");card.appendChild(el("h3","sec-t",T.titulo));
    var sc=el("div","scroll"),tb=el("table"),th=el("thead"),trh=el("tr");
    T.cols.concat(["Estado",""]).forEach(function(c){trh.appendChild(el("th",null,c==="categoria"?"Categoría":c==="nombre"?"Nombre":c==="precio"?"Precio":c))});
    th.appendChild(trh);var body=el("tbody");tb.append(th,body);sc.appendChild(tb);card.appendChild(sc);
    var nuevo=btn(T.nuevo,"",function(){abrir(null)});nuevo.style.marginTop="10px";card.appendChild(nuevo);
    var form=el("form");form.className="hide";form.style.marginTop="14px";
    var titulo=el("h3","sec-t","");form.appendChild(titulo);
    var inputs={};
    T.campos.forEach(function(f){
      var id="cat-"+T.t+"-"+f.k;
      var lab=el("label",null,f.l);lab.htmlFor=id;
      var i=el("input");i.id=id;
      if(f.tipo==="check"){i.type="checkbox";i.style.width="auto";lab.style.display="flex";lab.style.gap="8px";lab.style.alignItems="center";lab.style.margin="10px 0";lab.prepend(i);form.appendChild(lab)}
      else{
        if(f.tipo==="num"||f.tipo==="int"){i.type="number";i.min=0;i.step=1;i.inputMode="numeric"}
        if(f.max)i.maxLength=f.max;
        if(f.lista)i.setAttribute("list",id+"-l");
        form.append(lab,i);
        if(f.lista){var dl=el("datalist");dl.id=id+"-l";form.appendChild(dl)}
      }
      inputs[f.k]=i;
    });
    var guardar=el("button","btn","Guardar");guardar.type="submit";
    var cancelar=el("button","btn ghost","Cancelar");cancelar.type="button";
    cancelar.onclick=function(){form.classList.add("hide");edit=null};
    var msg=el("p","msg","");
    form.append(guardar,cancelar,msg);card.appendChild(form);host.appendChild(card);

    function abrir(r){
      edit=r;form.classList.remove("hide");titulo.textContent=(r?"Editar":"Nuevo")+" · "+T.titulo.toLowerCase();msg.textContent="";
      T.campos.forEach(function(f){
        var i=inputs[f.k],v=r?r[f.k]:f.def;
        if(f.tipo==="check")i.checked=!!v;else i.value=v==null?"":v;
      });
      form.scrollIntoView({behavior:"smooth",block:"nearest"});
    }
    function listas(){
      T.campos.forEach(function(f){
        if(!f.lista)return;
        var dl=$("cat-"+T.t+"-"+f.k+"-l");dl.replaceChildren();
        var vistos={};rows.forEach(function(r){if(r[f.k]&&!vistos[r[f.k]]){vistos[r[f.k]]=1;var o=el("option");o.value=r[f.k];dl.appendChild(o)}});
      });
    }
    function pintar(){
      body.replaceChildren();
      rows.forEach(function(r){
        var tr=el("tr");
        T.cols.forEach(function(c){tr.appendChild(el("td",null,c==="precio"?money(r.precio)+(r.desde?" (desde)":""):r[c]))});
        var est=[r.activo?"Visible":"Oculto"];
        T.toggles.forEach(function(g){est.push(r[g[0]]?g[1]:g[2])});
        tr.appendChild(el("td",null,est.join(" · ")));
        var acc=el("td");var box=el("div");box.style.cssText="display:flex;gap:6px;flex-wrap:wrap";
        box.appendChild(btn("Editar","",function(){abrir(r)}));
        T.toggles.forEach(function(g){box.appendChild(btn(r[g[0]]?g[2]:g[1],"",function(){cambiar(r,g[0],!r[g[0]])}))});
        box.appendChild(btn(r.activo?"Ocultar":"Mostrar","",function(){cambiar(r,"activo",!r.activo)}));
        box.appendChild(btn("Borrar","danger",function(){borrar(r)}));
        acc.appendChild(box);tr.appendChild(acc);body.appendChild(tr);
      });
      listas();
    }
    async function cargar(){
      var q=await SB.from(T.t).select("*").eq("barberia_id",BID).order("orden").order("nombre");
      if(q.error){msg.textContent="No se pudo cargar la lista.";return}
      rows=q.data;pintar();
    }
    async function cambiar(r,k,v){
      var u={};u[k]=v;
      var q=await SB.from(T.t).update(u).eq("id",r.id);
      if(q.error){alert("No se pudo actualizar.");return}
      cargar();
    }
    async function borrar(r){
      if(!confirm("¿Borrar \""+r.nombre+"\"? Si solo querés que deje de verse, usá Ocultar."))return;
      var q=await SB.from(T.t).delete().eq("id",r.id);
      if(q.error){alert("No se pudo borrar.");return}
      cargar();
    }
    form.addEventListener("submit",async function(e){
      e.preventDefault();
      var v={};
      for(var n=0;n<T.campos.length;n++){
        var f=T.campos[n],i=inputs[f.k];
        if(f.tipo==="check")v[f.k]=i.checked;
        else if(f.tipo==="num"){var s=i.value.trim();if(s===""){v[f.k]=null}else{var x=Math.round(Number(s));if(!(x>=0)){msg.textContent="Revisá el precio.";return}v[f.k]=x}}
        else if(f.tipo==="int"){var y=Math.round(Number(i.value));v[f.k]=isFinite(y)&&i.value!==""?y:100}
        else{var t=i.value.trim();if(f.req&&!t){msg.textContent="Completá: "+f.l.split(" (")[0]+".";return}v[f.k]=t||null}
      }
      guardar.disabled=true;msg.textContent="Guardando…";
      var q;
      if(edit)q=await SB.from(T.t).update(v).eq("id",edit.id);
      else{v.barberia_id=BID;q=await SB.from(T.t).insert(v)}
      guardar.disabled=false;
      if(q.error){msg.textContent=q.error.code==="23505"?T.dup:"No se pudo guardar. Probá de nuevo.";return}
      form.classList.add("hide");edit=null;msg.textContent="";cargar();
    });
    cargar();
  }

  async function iniciar(uid){
    var host=$("cat-admin");if(!host)return;
    var p=await SB.from("perfiles").select("barberia_id,rol").eq("id",uid).single();
    if(p.error||!p.data||p.data.rol!=="admin")return;
    BID=p.data.barberia_id;
    host.replaceChildren();
    TABLAS.forEach(function(T){armar(T,host)});
  }
  function arrancar(){
    if(!window.SB){setTimeout(arrancar,300);return}
    SB=window.SB;
    function probar(ses){if(ses&&!listo){listo=true;setTimeout(function(){iniciar(ses.user.id)},0)}}
    SB.auth.onAuthStateChange(function(ev,ses){probar(ses)});
    SB.auth.getSession().then(function(r){probar(r.data&&r.data.session)});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",arrancar);else arrancar();
})();
