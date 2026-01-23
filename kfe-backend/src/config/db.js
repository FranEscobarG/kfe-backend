const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME, // Cambiado para que coincida con tu .env
  port: 3607 // Asegúrate de que tu MySQL realmente use este puerto
});

connection.connect((err) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err);
    return;
  }
  console.log('Conexión a la BD exitosa en el puerto 3607');
});

// Exportamos la versión con promesas para facilitar el trabajo futuro
module.exports = connection.promise();


/* 
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool.promise(); // Usamos promesas para async/await

*/