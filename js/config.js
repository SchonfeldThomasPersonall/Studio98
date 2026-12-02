// Datos de la barbería: es lo único que se cambia para cada cliente nuevo.
window.CONFIG = {
  nombre: "Studio 98",
  lema: "Barbería masculina",
  whatsapp: "5493517055953", // TODO: número real (con 549 + código de área)
  instagram: "studio98barberia",
  direccion: "Bv. Los Granaderos 2326, Córdoba",
  mapa: "https://www.google.com/maps/search/?api=1&query=Bulevar+Los+Granaderos+2326+C%C3%B3rdoba+Argentina",
  servicios: [
    { nombre: "Corte", precio: 20000 },
    { nombre: "Pelo y barba", precio: 24000 }
  ],
  promo: { titulo: "Martes a jueves", horario: "de 11 a 15 hs", precio: 15000, nota: "Precio promocional" },
  regalo: "Lata de gaseosa y lavado de cabeza de regalo",
  horarios: ["Mar a Sáb: de 11hs a 21hs"], // TODO
  fotos: ["assets/fto1.jpg", "assets/fto2.jpg", "assets/fto3.jpg"] // ej: ["assets/corte1.jpg", "assets/corte2.jpg"]
};
