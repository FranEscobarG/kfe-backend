const db = require('../config/db');
const fs = require('fs');
const path = require('path');

// Listar todos los productos (Para el POS y el Inventario)
exports.getProducts = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createProduct = async (req, res) => {
    const { name, description, price, stock, category_id } = req.body;
    
    // Si se subió una imagen, guardamos la ruta, si no, null o una imagen por defecto
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        const [result] = await db.query(
            'INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES (?, ?, ?, ?, ?, ?)',
            [name, description, price, stock, image_url, category_id]
        );
        res.status(201).json({ 
            message: "Producto creado correctamente", 
            productId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, stock, category_id } = req.body;

    try {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        console.log("Respuesta producto: " + rows);
        const currentProduct = rows[0];

        // Para actualizar la imagen en caso de que se mande una
        let image_url = currentProduct.image_url;
        if (req.file) {
            if (currentProduct.image_url) {
                const oldPath = path.join(__dirname, '..', currentProduct.image_url);
                fs.unlink(oldPath, (err) => {
                    if (err) console.error('Error al eliminar imagen anterior:', err);
                });
            }
            image_url = `/uploads/${req.file.filename}`;
        }

        await db.query(
            'UPDATE products SET name=?, description=?, price=?, stock=?, image_url=?, category_id=? WHERE id=?',
            [name, description, price, stock, image_url, category_id, id]
        );

        res.json({ message: 'Producto actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }

        const product = rows[0];

        // Eliminamos el registro
        await db.query('DELETE FROM products WHERE id = ?', [id]);

        // Eliminamos la imagen si existía
        if (product.image_url) {
            const imagePath = path.join(__dirname, '..', product.image_url);
            fs.unlink(imagePath, (err) => {
                if (err) console.error('Error al eliminar imagen:', err);
            });
        }

        res.json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
