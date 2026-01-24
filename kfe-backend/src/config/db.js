const mysql = require('mysql2');
require('dotenv').config();

// Cambiamos a createPool para manejar múltiples conexiones y transacciones
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 3607,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Verificamos la conexión inicial
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err);
    return;
  }
  console.log('✅ Pool de conexiones exitoso en el puerto 3607');
  connection.release(); // Liberamos la conexión de prueba
});

module.exports = pool.promise();