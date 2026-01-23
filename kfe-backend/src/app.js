const express = require('express')
const cors = require('cors')
require('dotenv').config();
const path = require('path');

const userRoutes = require('./routes/auth.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Para mandar imagenes
app.use('uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas 
app.use('/api/auth', userRoutes);
// app.use('/api/products', require('./routes/products.routes'));
// app.use('/api/sales', require('./routes/sales.routes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});