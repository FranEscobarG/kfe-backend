import { useState, useEffect } from 'react';
import Navbar from '../components/organism/NavBar';
import ProductGrid from '../components/organism/ProductGrid';
import SalesSummary from '../components/organism/SalesSummary';
import api from '../api/axios'; // La instancia que configuramos antes
import '../assets/styles/Venta.css'

function Venta() {
    const [products, setProducts] = useState([]); // Productos desde DB
    const [cart, setCart] = useState([]); // Listado de la venta actual

    // Cargar productos al iniciar
    useEffect(() => {
        const fetchProducts = async () => {
            const res = await api.get('/products');
            setProducts(res.data);
        };
        fetchProducts();
    }, []);

    // Agregar o incrementar cantidad
    const addToCart = (product) => {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            setCart(cart.map(item => 
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    // Editar cantidad directamente en el carrito
    const updateQuantity = (id, newQty) => {
        if (newQty <= 0) return removeItem(id);
        setCart(cart.map(item => item.id === id ? { ...item, quantity: parseInt(newQty) } : item));
    };

    const removeItem = (id) => setCart(cart.filter(item => item.id !== id));

    const totalToPay = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const handlePayment = async () => {
        if (cart.length === 0) return alert("Carrito vacío");
        try {
            const saleData = {
                total_amount: totalToPay,
                cash_received: totalToPay, // Podrías agregar un input para esto
                products: cart // Envía el array para la transacción en el backend
            };
            await api.post('/sales', saleData);
            alert("Venta realizada con éxito");
            setCart([]); // Limpiar carrito
        } catch (error) {
            alert("Error al procesar: " + error.response?.data?.message);
        }
    };

    return (
        <div className="venta-container">
            <Navbar />
            <main className="main-content">
                <section className="product-section">
                    <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem'}}>Cafeteria KFE</h2>
                    <ProductGrid products={products} onProductClick={addToCart} />
                </section>

                <section className="sales-panel">
                    <div>
                        <h2 style={{fontSize: '2rem', textAlign: 'center', letterSpacing: '2px'}}>VENTA</h2>
                        <SalesSummary 
                            cart={cart} 
                            onUpdateQty={updateQuantity} 
                            onRemove={removeItem} 
                        />
                    </div>

                    <div className="sales-footer">
                        <div className="total-row">
                            <span>Total a Pagar :</span>
                            <span>${totalToPay.toFixed(2)}</span>
                        </div>
                        <p>Fecha de compra: {new Date().toLocaleDateString()}</p>
                        
                        <div className="action-buttons">
                            <button onClick={handlePayment} className="btn-pagar">$ Pagar</button>
                            <button onClick={() => setCart([])} className="btn-cancelar">✘ Cancelar</button>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Venta;