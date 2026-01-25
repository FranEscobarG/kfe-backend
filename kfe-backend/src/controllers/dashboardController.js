const db = require('../config/db');

// Obtener los productos más vendidos en un rango de fechas
exports.getSalesByRange = async (req, res) => {
    const { startDate, endDate } = req.query; // Formato: AÑO-MES-DIA
    try {
        const [rows] = await db.query(`
            SELECT p.name, SUM(sd.quantity) as total_sold, SUM(sd.quantity * sd.unit_price) as revenue
            FROM sale_details sd
            JOIN sales s ON sd.sale_id = s.id
            JOIN products p ON sd.product_id = p.id
            WHERE s.sale_date BETWEEN ? AND ?
            GROUP BY p.id
            ORDER BY total_sold DESC`, 
            [`${startDate} 00:00:00`, `${endDate} 23:59:59`]
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener los 3 productos más vendidos
exports.getTop3Products = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.name, SUM(sd.quantity) as total_sold
            FROM sale_details sd
            JOIN products p ON sd.product_id = p.id
            GROUP BY p.id
            ORDER BY total_sold DESC
            LIMIT 3`
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obetner ventas por productos (para gráficar en el front)
exports.getSalesStatsByProduct = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.name, COUNT(sd.id) as times_ordered, SUM(sd.quantity) as units_sold
            FROM products p
            LEFT JOIN sale_details sd ON p.id = sd.product_id
            GROUP BY p.id
            ORDER BY units_sold DESC`
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Listar ventas con detalles
exports.getAllSalesWithDetails = async (req, res) => {
    try {
        const [sales] = await db.query('SELECT * FROM sales ORDER BY sale_date DESC');
        
        // Para cada venta se busca sus productos detallados
        const salesWithDetails = await Promise.all(sales.map(async (sale) => {
            const [details] = await db.query(`
                SELECT sd.*, p.name 
                FROM sale_details sd 
                JOIN products p ON sd.product_id = p.id 
                WHERE sd.sale_id = ?`, [sale.id]);
            return { ...sale, items: details };
        }));

        res.json(salesWithDetails);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Corte de caja (ventas del día actual)
exports.getDailyClosing = async (req, res) => {
    try {
        const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' });
        const [rows] = await db.query(`
            SELECT s.*, SUM(s.total_amount) as grand_total
            FROM sales s
            WHERE DATE(s.sale_date) = ?
            GROUP BY s.id`, [today]
        );
        
        const totalAmount = rows.reduce((acc, curr) => acc + parseFloat(curr.total_amount), 0);
        
        res.json({
            date: today,
            total_sales_count: rows.length,
            total_revenue: totalAmount,
            sales: rows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};