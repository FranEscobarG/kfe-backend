import { useState, useEffect } from 'react';
import api from '../api/axios';
import Navbar from '../components/organism/NavBar';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import '../assets/styles/Dashboard.css';

const Dashboard = () => {
    const [rangeData, setRangeData] = useState([]);
    const [top3, setTop3] = useState([]);
    const [productStats, setProductStats] = useState([]);
    const [history, setHistory] = useState([]);
    
    // Fechas para el filtro (por defecto últimos 7 días)
    const [dates, setDates] = useState({
        start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        end: new Date().toISOString().split('T')[0]
    });

    const fetchData = async () => {
        try {
            // 1. Rango de fechas
            const resRange = await api.get(`/dashboard/range-stats?startDate=${dates.start}&endDate=${dates.end}`);
            setRangeData(resRange.data);

            // 2. Top 3
            const resTop = await api.get('/dashboard/top-3');
            setTop3(resTop.data);

            // 3. Datos para gráficar
            const resStats = await api.get('/dashboard/product-stats');
            setProductStats(resStats.data);

            // 4. Histórico completo
            const resHistory = await api.get('/dashboard/history');
            setHistory(resHistory.data);
        } catch (error) {
            console.error("Error cargando dashboard", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [dates]); // Se recarga si cambian las fechas

    return (
        <div className="venta-container">
            <Navbar />
            <div className="dashboard-container">
                <h1 style={{marginBottom: '20px'}}>Módulo Gerencial</h1>

                <div className="dashboard-grid">
                    <div className="dashboard-card">
                        <h3>Ventas por Rango</h3>
                        <div className="date-inputs">
                            <input type="date" value={dates.start} onChange={e => setDates({...dates, start: e.target.value})} />
                            <input type="date" value={dates.end} onChange={e => setDates({...dates, end: e.target.value})} />
                        </div>
                        <ul style={{listStyle: 'none', padding: 0}}>
                            {rangeData.map((p, i) => (
                                <li key={i} style={{padding: '8px 0', borderBottom: '1px solid #eee'}}>
                                    <strong>{p.name}</strong>: {p.total_sold} unds. (${p.revenue})
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="dashboard-card" style={{textAlign: 'center'}}>
                        <h3>🏆 Top 3 Productos</h3>
                        <div style={{marginTop: '20px'}}>
                            {top3.map((p, i) => (
                                <div key={i} style={{margin: '15px 0', padding: '10px', background: i === 0 ? '#fef3c7' : '#fff', borderRadius: '8px', border: '1px solid #ddd'}}>
                                    <span style={{fontSize: '1.2rem'}}>#{i+1} {p.name}</span>
                                    <p style={{margin: 0, color: '#666'}}>{p.total_sold} vendidos en total</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="dashboard-card chart">
                        <h3>Ventas por Producto</h3>
                        <div style={{ width: '100%', height: 350, minWidth: 0 }}> 
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart 
                                    data={productStats} 
                                    margin={{ top: 10, right: 20, left: 0 }} // Aumentamos bottom para los nombres
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis 
                                        dataKey="name" 
                                        interval={0} 
                                        angle={-90} 
                                        textAnchor="end" 
                                        height={80} 
                                        style={{ fontSize: '0.8rem', fontWeight: 'bold' }}
                                    />
                                    <YAxis />
                                    <Tooltip 
                                        cursor={{fill: '#f3f4f6'}}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    />
                                    <Bar dataKey="units_sold" fill="#ea580c" name="Unidades Vendidas" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* ABAJO: Histórico */}
                <div className="history-section">
                    <h3>Histórico de Ventas</h3>
                    <table className="history-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Fecha</th>
                                <th>Productos</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map(sale => (
                                <tr key={sale.id}>
                                    <td>#{sale.id}</td>
                                    <td>{new Date(sale.sale_date).toLocaleString()}</td>
                                    <td>
                                        {sale.items.map((item, idx) => (
                                            <span key={idx} className="item-badge">
                                                {item.quantity}x {item.name}
                                            </span>
                                        ))}
                                    </td>
                                    <td style={{fontWeight: 'bold'}}>${sale.total_amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;