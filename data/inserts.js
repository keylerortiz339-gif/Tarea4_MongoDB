// Inserts iniciales para MongoDB – Caso de uso ejemplo: Sistema de Alertas de Seguridad

db.usuarios.insertMany([
  {
    nombre: "Carlos Ortiz",
    correo: "carlos@mail.com",
    telefono: "3001112222",
    ciudad: "Santa Marta",
    activo: true,
    contactosEmergencia: [
      { nombre: "Mamá", telefono: "3000000000" },
      { nombre: "Hermano", telefono: "3011111111" }
    ]
  },
  {
    nombre: "Daniela Gómez",
    correo: "daniela@mail.com",
    telefono: "3015554444",
    ciudad: "Bogotá",
    activo: true,
    contactosEmergencia: [
      { nombre: "Papá", telefono: "3129999999" }
    ]
  }
]);

db.alertas.insertMany([
  {
    idUsuario: "Carlos Ortiz",
    ubicacion: { lat: 11.2408, lon: -74.199 },
    tipo: "Pánico",
    fecha: new Date(),
    atendida: false
  },
  {
    idUsuario: "Daniela Gómez",
    ubicacion: { lat: 4.711, lon: -74.072 },
    tipo: "Ubicación solicitada",
    fecha: new Date(),
    atendida: true
  }
]);
