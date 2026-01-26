import { TableRow } from "../molecules/Tablerow";

const SalesSummary = ({ cart, onUpdateQty, onRemove }) => (
    <div className="sales-summary-container">
        <table className="sales-table">
            <thead>
                <tr>
                    <th>Producto</th>
                    <th style={{textAlign: 'center'}}>Precio</th>
                    <th style={{textAlign: 'center'}}>Cantidad</th>
                    <th style={{textAlign: 'center'}}>Total</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {cart.length === 0 ? (
                    <tr>
                        <td colSpan="5" style={{padding: '2rem', textAlign: 'center', color: '#999'}}>
                            El carrito está vacío
                        </td>
                    </tr>
                ) : (
                    cart.map(item => (
                        <TableRow 
                            key={item.id} 
                            item={item} 
                            onUpdateQty={onUpdateQty} 
                            onRemove={onRemove} 
                        />
                    ))
                )}
            </tbody>
        </table>
    </div>
);

export default SalesSummary;