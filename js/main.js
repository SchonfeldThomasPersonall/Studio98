(function(){
  var C=window.CONFIG, $=function(i){return document.getElementById(i)};
  var money=function(n){return "$"+Number(n).toLocaleString("es-AR")};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  var set=function(i,f){var e=$(i);if(e)f(e)};
  document.title=C.nombre+" · "+C.lema;
  set("lema",function(e){e.textContent=C.lema});
  set("logo-img",function(img){img.onerror=function(){img.remove()};img.src="assets/logo.png";img.alt=C.nombre});
  set("ig",function(e){e.href="https://instagram.com/"+C.instagram});
  set("ig2",function(e){e.href="https://instagram.com/"+C.instagram;e.textContent="@"+C.instagram});
  set("turnos",function(box){C.contactos.forEach(function(p){var a=el("a","btn","Turno con "+p.nombre);a.target="_blank";a.rel="noopener";a.href="https://wa.me/"+p.whatsapp+"?text="+encodeURIComponent("Hola "+p.nombre+", quiero reservar un turno en "+C.nombre);box.appendChild(a)})});
  set("serv",function(box){C.servicios.forEach(function(s){var d=el("div","box");d.append(el("span",null,s.nombre),el("b","num",money(s.precio)));box.appendChild(d)})});
  set("promo",function(b){var p=C.promo;if(!p){b.remove();return}b.append(el("div","tag",p.titulo),el("p",null,p.horario),el("div","num",money(p.precio)),el("p",null,p.nota))});
  set("regalo",function(e){e.textContent=C.regalo||""});
  set("gal",function(g){var f=C.fotos.length?C.fotos:[1,2,3,4,5,6];f.forEach(function(x){var e;if(typeof x==="string"){e=el("img");e.src=x;e.alt="Corte en "+C.nombre;e.loading="lazy"}else e=el("div",null,"Foto "+x);g.appendChild(e)})});
  set("dir",function(e){e.textContent=C.direccion});
  set("mapa",function(e){e.href=C.mapa});
  set("hor",function(e){e.textContent=C.horarios.join(" · ")});
  set("year",function(e){e.textContent=new Date().getFullYear()+" "+C.nombre});
  set("ig3",function(e){e.href="https://instagram.com/"+C.instagram});
  set("nos-txt",function(e){e.textContent=(C.nosotros||{}).texto||""});
  set("nos-stats",function(b){var n=C.nosotros||{};if(!n.desde){b.remove();return}var f=new Date(n.desde+"T12:00:00"),a=Math.floor((Date.now()-f)/31557600000),d=el("div","c");d.append(el("h3",null,a>0?a+"+ años":"Recién abrimos"),el("p",null,"Inauguramos el "+f.toLocaleDateString("es-AR",{day:"numeric",month:"long",year:"numeric"})));b.appendChild(d)});
  set("nos-eq",function(b){((C.nosotros||{}).equipo||[]).forEach(function(p){var d=el("div","c");d.append(el("h3",null,p.nombre),el("p",null,p.rol));b.appendChild(d)})});
  var vz=$("visor");if(vz){vz.onclick=function(){vz.classList.add("hide")};document.querySelectorAll("#gal img").forEach(function(i){i.onclick=function(){var k=i.cloneNode();vz.replaceChildren(k);vz.classList.remove("hide")}})}
})();
