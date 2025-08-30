import { ProductCard } from '../components';
import '../styles/custom-styles.css';
import { products } from '../data/products';
import { useShoppingCart } from '../hooks/useShoppingCart';

export const ShoppingPage = () => {
  const { shoppingCart, onProductCountChange } = useShoppingCart();
  const shoppingCartItems = Object.values(shoppingCart);
  return (
    <div>
      <h1>ShoppingPage</h1>
      <hr />
      <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
        {products.map((product) => (
          <ProductCard
            product={product}
            key={product.id}
            onChange={onProductCountChange}
            value={shoppingCart[product.id]?.count || 0}>
            <ProductCard.Image />
            <ProductCard.Title />
            <ProductCard.Buttons />
          </ProductCard>
        ))}
      </div>
      <div className='shopping-cart'>
        {shoppingCartItems.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            className='bg-dark text-white'
            style={{ width: '100px' }}
            onChange={onProductCountChange}
            value={product.count}>
            <ProductCard.Image className='custom-image' />
            <ProductCard.Buttons
              className='custom-buttons'
              style={{ display: 'flex', justifyContent: 'center' }}
            />
          </ProductCard>
        ))}
      </div>
    </div>
  );
};
