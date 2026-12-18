(function(){
  /* Servicios y productos de la barbería, leídos desde Supabase */
  var C=window.CONFIG||{};
  var $=function(i){return document.getElementById(i)};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  var money=function(n){return "$"+Number(n).toLocaleString("es-AR")};

  function css(){
    var s=document.createElement("style");
    s.textContent=[
      '.cat-t{font:italic 24px Anton,Impact,sans-serif;color:var(--ink);margin:26px 0 12px;letter-spacing:.5px}',
      '.cat-t:first-child{margin-top:0}',
      '.box .sv-l{flex:1;min-width:0;padding-right:12px}',
      '.sv-d{margin:4px 0 0;font:14px/1.35 Inter,sans-serif;color:var(--mute)}',
      '.box .num{white-space:nowrap}',
      '.num small{font:14px Inter,sans-serif;color:var(--mute);margin-right:5px}',
      '.num.sm{font-size:22px}',
      '.prods{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(155px,1fr))}',
      '.prod{background:var(--panel);border:1px solid #262626;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}',
      '.prod img{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#0f0f0f}',
      '.prod .pb{padding:12px;display:flex;flex-direction:column;gap:6px;flex:1}',
      '.prod h4{margin:0;font:italic 19px/1.1 Anton,Impact,sans-serif}',
      '.prod .pd{margin:0;font:13px/1.35 Inter,sans-serif;color:var(--mute)}',
      '.prod .pp{font:italic 24px Anton,Impact,sans-serif;color:var(--y);margin-top:auto}',
      '.prod .pe{font:600 12px Inter,sans-serif;color:#6fd08c}',
      '.prod.off{opacity:.55}.prod.off .pe{color:#ff8c8c}',
      '.prod a.pw{display:block;text-align:center;background:var(--y);color:#000;text-decoration:none;font:600 14px Inter,sans-serif;padding:9px;border-radius:9px}'
    ].join("");
    document.head.appendChild(s);
  }

  function pintarServicios(rows){
    var box=$("serv");if(!box)return;
    box.replaceChildren();
    var cats=[],por={};
    rows.forEach(function(s){
      if(!por[s.categoria]){por[s.categoria]=[];cats.push(s.categoria)}
      por[s.categoria].push(s);
    });
    cats.forEach(function(c){
      box.appendChild(el("h3","cat-t",c));
      por[c].forEach(function(s){
        var d=el("div","box"),l=el("div","sv-l");
        l.appendChild(el("span",null,s.nombre));
        if(s.descripcion)l.appendChild(el("p","sv-d",s.descripcion));
        var p;
        if(s.precio==null)p=el("b","num sm","Consultar");
        else{p=el("b","num");if(s.desde)p.appendChild(el("small",null,"desde"));p.appendChild(document.createTextNode(money(s.precio)))}
        d.append(l,p);box.appendChild(d);
      });
    });
  }

  function pintarProductos(rows){
    var sec=$("prods-sec"),box=$("prods");if(!sec||!box||!rows.length)return;
    box.replaceChildren();
    var tel=C.contactos&&C.contactos[0]?C.contactos[0].whatsapp:null;
    rows.forEach(function(p){
      var c=el("div","prod"+(p.disponible?"":" off"));
      if(p.foto){var im=el("img");im.alt=p.nombre;im.loading="lazy";im.onerror=function(){im.remove()};im.src=p.foto;c.appendChild(im)}
      var b=el("div","pb");
      b.appendChild(el("h4",null,p.nombre));
      if(p.descripcion)b.appendChild(el("p","pd",p.descripcion));
      b.appendChild(el("span","pe",p.disponible?"Disponible":"Sin stock"));
      if(p.precio!=null)b.appendChild(el("div","pp",money(p.precio)));
      if(p.disponible&&tel){
        var a=el("a","pw","Consultar");a.target="_blank";a.rel="noopener";
        a.href="https://wa.me/"+tel+"?text="+encodeURIComponent("Hola! Quiero consultar por "+p.nombre+" en "+(C.nombre||"la barbería"));
        b.appendChild(a);
      }
      c.appendChild(b);box.appendChild(c);
    });
    sec.classList.remove("hide");
  }

  async function cargar(){
    if(!window.supabase||!C.supabase||!C.barberiaId)return;
    var sb=window.supabase.createClient(C.supabase.url,C.supabase.key,{auth:{persistSession:false,autoRefreshToken:false}});
    try{
      var a=await sb.from("servicios").select("categoria,nombre,descripcion,precio,desde").eq("barberia_id",C.barberiaId).eq("activo",true).order("orden").order("nombre");
      if(!a.error&&a.data&&a.data.length)pintarServicios(a.data);
      var b=await sb.from("productos").select("nombre,descripcion,precio,foto,disponible").eq("barberia_id",C.barberiaId).eq("activo",true).order("orden").order("nombre");
      if(!b.error&&b.data)pintarProductos(b.data);
    }catch(e){}
  }

  function iniciar(){css();cargar()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
})();
