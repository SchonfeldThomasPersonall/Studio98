// Datos de la barbería: es lo único que se cambia para cada cliente nuevo.
window.CONFIG = {
  barberiaId: "66256383-28b6-4dd9-8e6f-963985119393",
  nombre: "Studio 98",
  lema: "Barbería masculina",
  contactos: [ // WhatsApp para turnos (549 + código de área + número)
    { nombre: "Lautaro", whatsapp: "5493517055953" },
    { nombre: "Thomas", whatsapp: "5492966596849" }
  ],
  instagram: "studio98barberia",
  direccion: "Bv. Los Granaderos 2326, Córdoba",
  mapa: "https://www.google.com/maps/search/?api=1&query=Bulevar+Los+Granaderos+2326+C%C3%B3rdoba+Argentina",
  servicios: [
    { nombre: "Corte", precio: 20000 },
    { nombre: "Pelo y barba", precio: 24000 }
  ],
  promo: { titulo: "Martes a jueves", horario: "de 11 a 15 hs", precio: 15000, nota: "Precio promocional" },
  regalo: "Lata de gaseosa y lavado de cabeza de regalo",
  horarios: ["Martes a jueves: 11 a 14 y 16 a 21 hs", "Viernes y sábados: 11 a 21 hs", "Domingo y lunes: cerrado"],
  fotos: [], // ej: ["assets/corte1.jpg", "assets/corte2.jpg"]
      nosotros: {
    texto: "Studio 98 abrió sus puertas el 1 de noviembre de 2024 en Bulevar Los Granaderos, Córdoba. Somos una barbería masculina donde cuidamos cada detalle: cortes prolijos, buena atención y un ambiente cómodo para que te vayas conforme.",
    desde: "2024-11-01",
    equipo: [
      { nombre: "Lautaro Ramos", rol: "Dueño" },
      { nombre: "Thomas Schonfeld", rol: "Barbero" },
      { nombre: "Ivan Esteban", rol: "Barbero" }
    ]
  },
  bebidas: [ // TODO: precios de ejemplo, poner los reales
    { nombre: "Gaseosa", precio: 2000 },
    { nombre: "Agua", precio: 1500 }
  ],
  supabase: { // datos públicos del proyecto (la seguridad la dan las reglas RLS)
    url: "https://ofdrrpmhvpsgcikttgiz.supabase.co",
    key: "sb_publishable_diRKw76rE78UseMTjGQf8A_QT4kikFt"
  }
};
(function(){var s=document.createElement("script");s.src="js/camioneta.js";s.defer=true;document.head.appendChild(s)})();
(function(){var s=document.createElement("script");s.src="js/acceso.js";s.defer=true;document.head.appendChild(s)})();
