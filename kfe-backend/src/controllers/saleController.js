const db = require('../config/db');

exports.createSale = async (req, res) => {
    const { total_amount, cash_received, products } = req.body;
    
    const connection = await db.getConnection(); // Para manejar la transacción manualmente

    try {
        await connection.beginTransaction();

        // Se crea la venta siempre y cuando se descuente todo del stock
        const [saleResult] = await connection.query(
            'INSERT INTO sales (total_amount, cash_received) VALUES (?, ?)',
            [total_amount, cash_received]
        );
        const saleId = saleResult.insertId;

        // Proceso cada producto para insertarlo en los detalles de la venta y restar stock
        for (const item of products) {
            await connection.query(
                'INSERT INTO sale_details (sale_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
                [saleId, item.id, item.quantity, item.price]
            );

            const [updateResult] = await connection.query( // resto el stock del producto siempre y cuando alcance
                'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',  
                [item.quantity, item.id, item.quantity]
            );

            if (updateResult.affectedRows === 0) {
                throw new Error(`Stock insuficiente para el producto ID: ${item.id}`);
            }
        }

        await connection.commit(); 
        
        res.status(201).json({ 
            message: "Venta procesada con éxito", 
            saleId,
            change: cash_received - total_amount 
        });

    } catch (error) {
        await connection.rollback(); // Si algo falla en la venta, se deshacen todos los inserts y updates
        res.status(500).json({ 
            message: "Error al procesar la venta", 
            error: error.message 
        });
    } finally {
        connection.release(); // Para liberar la conexión
    }
};