// index.js
// Creación de índices para optimizar las consultas en MongoDB

// Índice por ciudad en la colección usuarios
db.usuarios.createIndex({ ciudad: 1 });

// Índice por tipo de alerta
db.alertas.createIndex({ tipo: 1 });

// Índice compuesto: fecha (descendente) + tipo de alerta
db.alertas.createIndex({ fecha: -1, tipo: 1 });

// Índice por correo (para búsquedas rápidas de usuarios)
db.usuarios.createIndex({ correo: 1 }, { unique: true });

// Índice geoespacial por ubicación de alertas
db.alertas.createIndex({ ubicacion: "2dsphere" });

