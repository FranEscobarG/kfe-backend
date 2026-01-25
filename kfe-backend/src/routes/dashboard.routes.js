const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { verifyToken, isAdmin } = require('../middlewares/auth');

// Todas estas rutas requieren Token y ser Admin
router.use(verifyToken, isAdmin);

router.get('/range-stats', dashboardController.getSalesByRange); // prodcutos mas vendido (rango fechas)
router.get('/top-3', dashboardController.getTop3Products); // 3 mas productos vendidos
router.get('/product-stats', dashboardController.getSalesStatsByProduct); // graficar ventas por productos
router.get('/history', dashboardController.getAllSalesWithDetails); // listado de ventas
router.get('/daily-closing', dashboardController.getDailyClosing); // corte de caja

module.exports = router;