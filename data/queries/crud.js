// queries/aggregations.js
// Consultas con aggregation pipeline

// ===== Total de usuarios por ciudad =====
db.usuarios.aggregate([
  { $group: { _id: "$ciudad", totalUsuarios: { $sum: 1 } } },
  { $sort: { totalUsuarios: -1 } }
]);

// ===== Usuarios activos vs inactivos =====
db.usuarios.aggregate([
  { $group: { _id: "$activo", total: { $sum: 1 } } }
]);

// ===== Total de alertas por tipo =====
db.alertas.aggregate([
  { $group: { _id: "$tipo", totalAlertas: { $sum: 1 } } },
  { $sort: { totalAlertas: -1 } }
]);

// ===== Alertas por usuario (top 5) =====
db.alertas.aggregate([
  { $group: { _id: "$idUsuario", total: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 5 }
]);

// ===== Alertas en los últimos 7 días =====
db.alertas.aggregate([
  {
    $match: {
      fecha: {
        $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      }
    }
  },
  { $sort: { fecha: -1 } }
]);

// ===== Ejemplo: unir usuarios con sus alertas (lookup) =====
db.usuarios.aggregate([
  {
    $lookup: {
      from: "alertas",
      localField: "nombre",
      foreignField: "idUsuario",
      as: "mis_alertas"
    }
  },
  { $project: { nombre: 1, ciudad: 1, totalAlertas: { $size: "$mis_alertas" } } },
  { $sort: { totalAlertas: -1 } }
]);

// ===== Estadísticas: alertas atendidas vs no atendidas =====
db.alertas.aggregate([
  {
    $group: {
      _id: "$atendida",
      total: { $sum: 1 }
    }
  }
]);
