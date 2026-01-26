import { ProductCard } from '../molecules/ProductCard';

const ProductGrid = ({ products, onProductClick }) => (
    <div className="product-grid">
        {products.map(product => (
            <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={onProductClick} 
            />
        ))}
    </div>
);

export default ProductGrid;