export const ProductCard = ({ product, onAdd }) => (
    <div className="product-card" onClick={() => onAdd(product)}>
        <div className="product-image-placeholder">
            {product.image_url ? (
                <img src={`http://localhost:3000${product.image_url}`} alt={product.name} style={{width:'auto', height:'100%', objectFit:'cover'}} />
            ) : (
                <span style={{fontSize:'3rem', color:'#999'}}>X</span>
            )}
        </div>
        <div className="product-info">
            <h4 style={{margin: '0 0 5px 0'}}>{product.name}</h4>
            <p style={{margin: 0, color: '#2563eb', fontWeight: 'bold'}}>Precio: ${product.price}</p>
        </div>
    </div>
);