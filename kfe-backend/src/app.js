const express = require('express')
const cors = require('cors')
require('dotenv').config();
const path = require('path');

const userRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const saleRoutes = require('./routes/sale.routes')
const dashboardRoutes = require('./routes/dashboard.routes')

const app = express();

app.use(cors());
app.use(express.json());

// Para mandar imagenes
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas 
app.use('/api/auth', userRoutes);
app.use('/api/products', productRoutes)
app.use('/api/sales', saleRoutes)
app.use('/api/dashboard', dashboardRoutes)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});