export const QuantityInput = ({ value, onChange }) => (
    <input 
        type="number" 
        min="1"
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="qty-input"
    />
);