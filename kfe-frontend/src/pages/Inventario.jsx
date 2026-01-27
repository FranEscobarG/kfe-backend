import { useState, useEffect } from 'react';
import api from '../api/axios';
import Navbar from '../components/organism/NavBar';
import '../assets/styles/Inventario.css';

const Inventario = () => {
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '', 
        description: '', 
        price: '', 
        stock: '', 
        category_id: '3', 
        image: null
    });

    const [user, setUser] = useState(null);
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []); 

    // Definición de categorías fijas según tu requerimiento
    const categorias = [
        { id: 1, name: 'Desayunos' },
        { id: 2, name: 'Comidas' },
        { id: 3, name: 'Bebidas Frias y Refrescos' },
        { id: 4, name: 'Bollería y Repostería' },
        { id: 5, name: 'Cafés' },
        { id: 6, name: 'Tes e infuciones' },
        { id: 7, name: 'De Temporada' }
    ];

    const fetchProducts = async () => {
        const res = await api.get('/products');
        setProducts(res.data);
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleOpenModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setFormData({ 
                name: product.name,
                description: product.description,
                price: product.price,
                stock: product.stock,
                category_id: product.category_id,
                image: null 
            });
        } else {
            setEditingProduct(null);
            setFormData({ name: '', description: '', price: '', stock: '', category_id: '3', image: null });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        // Append de todos los campos al FormData
        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('stock', formData.stock);
        data.append('category_id', formData.category_id);
        
        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (editingProduct) {
                await api.put(`/products/${editingProduct.id}`, data);
            } else {
                await api.post('/products', data);
            }
            setIsModalOpen(false);
            fetchProducts();
        } catch (error) {
            alert("Error al guardar el producto");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Seguro que deseas eliminar este producto?")) {
            await api.delete(`/products/${id}`);
            fetchProducts();
        }
    };

    return (
        <div className="venta-container">
            <Navbar />
            <div className="inventario-container">
                <div className="header-actions">
                    <h2>Gestión de Inventario</h2>
                    <button className="btn-add" onClick={() => handleOpenModal()}>+ Nuevo Producto</button>
                </div>

                <table className="prod-table">
                    <thead>
                        <tr>
                            <th>Imagen</th>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id}>
                                <td>
                                    <img src={`http://localhost:3000${p.image_url}`} className="img-mini" alt={p.name} />
                                </td>
                                <td>
                                    <strong>{p.name}</strong>
                                    <p style={{fontSize: '0.8rem', color: '#666', margin: 0}}>{p.description}</p>
                                </td>
                                <td>{p.category_name}</td>
                                <td>${p.price}</td>
                                <td>
                                    <span className="badge-stock" style={{backgroundColor: p.stock < 5 ? '#fee2e2' : '#dcfce7'}}>
                                        {p.stock} pz
                                    </span>
                                </td>
                                {user?.role === "admin" && (
                                    <td>
                                        <button onClick={() => handleOpenModal(p)} style={{marginRight: '10px', color: 'blue', border: 'none', background: 'none', cursor: 'pointer'}}>Editar</button>
                                        <button onClick={() => handleDelete(p.id)} style={{color: 'red', border: 'none', background: 'none', cursor: 'pointer'}}>Eliminar</button>
                                    </td>
                                )}
                                
                            </tr>
                        ))}
                    </tbody>
                </table>

                {isModalOpen && (
                    <div className="modal-overlay">
                        <form className="modal-content" onSubmit={handleSubmit}>
                            <h3>{editingProduct ? 'Editar Producto' : 'Agregar Producto'}</h3>
                            
                            <div className="form-group">
                                <label>Nombre</label>
                                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                            </div>

                            <div className="form-group">
                                <label>Categoría</label>
                                <select 
                                    value={formData.category_id} 
                                    onChange={e => setFormData({...formData, category_id: e.target.value})}
                                    required
                                >
                                    {categorias.map(cat => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Descripción</label>
                                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                            </div>

                            <div style={{display: 'flex', gap: '10px'}}>
                                <div className="form-group">
                                    <label>Precio</label>
                                    <input type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
                                </div>
                                <div className="form-group">
                                    <label>Stock</label>
                                    <input type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Imagen del producto</label>
                                <input type="file" onChange={e => setFormData({...formData, image: e.target.files[0]})} />
                            </div>

                            <div style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
                                <button type="submit" className="btn-add" style={{flex: 1}}>Guardar</button>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{flex: 1, border: '1px solid #ccc', borderRadius: '6px'}}>Cancelar</button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Inventario;