import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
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
        if (cart.length === 0) {
            return Swal.fire({
                icon: 'warning',
                title: 'Carrito vacío',
                text: 'Agrega productos antes de pagar',
                confirmButtonColor: '#2563eb'
            });
        }

        const { value: cashReceived } = await Swal.fire({
            title: 'Confirmar Pago',
            html: `
                <div style="text-align: left;">
                    <p style="font-size: 1.2rem; margin-bottom: 10px;">Total a pagar: <strong>$${totalToPay.toFixed(2)}</strong></p>
                    <label for="cash-input" style="display: block; margin-bottom: 5px;">Efectivo recibido:</label>
                    <input type="number" id="cash-input" class="swal2-input" placeholder="0.00" step="0.01" style="width: 80%; margin: 0 auto 10px auto;">
                </div>
            `,
            icon: 'info',
            iconHtml: '$',
            showCancelButton: true,
            confirmButtonText: 'Procesar Venta',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#10b981',
            cancelButtonColor: '#ef4444',
            preConfirm: () => {
                const input = document.getElementById('cash-input').value;
                const cash = parseFloat(input);
                
                if (!input || isNaN(cash) || cash < totalToPay) {
                    Swal.showValidationMessage(
                        `El efectivo debe ser mayor o igual a $${totalToPay.toFixed(2)}`
                    );
                    return false;
                }
                return cash;
            }
        });

        if (cashReceived) {
            try {
                const change = cashReceived - totalToPay;
                
                const saleData = {
                    total_amount: totalToPay,
                    cash_received: cashReceived, 
                    products: cart 
                };

                await api.post('/sales', saleData);

                // Mostramos el éxito y el cambio al cliente
                Swal.fire({
                    icon: 'success',
                    title: '¡Venta Exitosa!',
                    html: `
                        <p>Venta registrada correctamente.</p>
                        <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; margin-top: 10px;">
                            <span style="font-size: 1.1rem; color: #166534;">Cambio para el cliente:</span><br>
                            <strong style="font-size: 1.8rem; color: #15803d;">$${change.toFixed(2)}</strong>
                        </div>
                    `,
                    confirmButtonColor: '#2563eb'
                });

                setCart([]); // Limpio carrito
            } catch (error) {
                Swal.fire('Error', 'No se pudo procesar el pago', 'error');
            }
        }
    };

    const handleCancelSale = () => {
        Swal.fire({
            title: '¿Vaciar carrito?',
            text: "Se perderán los productos seleccionados",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Sí, vaciar',
            cancelButtonText: 'No, esperar'
        }).then((result) => {
            if (result.isConfirmed) {
                setCart([]);
            }
        });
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
                            <button onClick={handleCancelSale} className="btn-cancelar">✘ Cancelar</button>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Venta;