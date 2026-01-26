import { QuantityInput } from '../atoms/QuantityInput';

export const TableRow = ({ item, onUpdateQty, onRemove }) => (
    <tr style={{borderBottom: '1px solid #ddd'}}>
        <td style={{padding: '10px 5px'}}>{item.name}</td>
        <td style={{textAlign: 'center'}}>${item.price}</td>
        <td style={{textAlign: 'center'}}>
            <QuantityInput value={item.quantity} onChange={(val) => onUpdateQty(item.id, val)} />
        </td>
        <td style={{textAlign: 'center', fontWeight: 'bold'}}>
            ${(item.price * item.quantity).toFixed(2)}
        </td>
        <td style={{textAlign: 'right'}}>
            <button 
                onClick={() => onRemove(item.id)} 
                style={{color: 'red', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem'}}
            >
                ✘
            </button>
        </td>
    </tr>
);

// export const TableRow = ({ item, onUpdateQty, onRemove }) => (
//     <tr className="border-b text-sm">
//         <td className="py-2">{item.name}</td>
//         <td className="py-2 text-center">${item.price}</td>
//         <td className="py-2 text-center">
//             <QuantityInput value={item.quantity} onChange={(val) => onUpdateQty(item.id, val)} />
//         </td>
//         <td className="py-2 text-center font-bold">${(item.price * item.quantity).toFixed(2)}</td>
//         <td className="py-2 text-right">
//             <button onClick={() => onRemove(item.id)} className="text-red-500 hover:text-red-700">✘</button>
//         </td>
//     </tr>
// );