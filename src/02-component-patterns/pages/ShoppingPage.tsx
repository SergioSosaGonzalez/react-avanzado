import { ProductCard } from '../components';
import '../styles/custom-styles.css';
import { products } from '../data/products';

const product = products[0];

export const ShoppingPage = () => {
  return (
    <div>
      <h1>ShoppingPage</h1>
      <hr />
      <ProductCard
        product={product}
        key={product.id}
        initialValues={{
          count: 4,
          maxCount: 10,
        }}>
        {({ reset, increaseBy, count, isMaxCountReached }) => (
          <>
            <ProductCard.Image />
            <ProductCard.Title />
            <ProductCard.Buttons />
            <button onClick={reset}>Reset</button>
            <button onClick={() => increaseBy(-2)}>-2</button>
            {!isMaxCountReached && (
              <>
                <button onClick={() => increaseBy(2)}>+2</button>
              </>
            )}
            <span>{count}</span>
          </>
        )}
      </ProductCard>
    </div>
  );
};
