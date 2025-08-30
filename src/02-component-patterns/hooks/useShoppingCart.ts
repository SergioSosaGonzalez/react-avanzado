import { useState } from 'react';
import type { ProductInCard } from '../interfaces/IProducts';
import type { Product } from '../interfaces/IProducts';

export const useShoppingCart = () => {
  const [shoppingCart, setShoppingCart] = useState<{
    [key: string]: ProductInCard;
  }>({});

  const onProductCountChange = ({
    product,
    count,
  }: {
    product: Product;
    count: number;
  }) => {
    setShoppingCart((oldShoppingCard) => {
      const productInCart: ProductInCard = oldShoppingCard[product.id] || {
        ...product,
        count: 0,
      };
      const { count: countInCart } = productInCart;
      if (Math.max(countInCart + count, 0) > 0) {
        productInCart.count += count;
        return { ...oldShoppingCard, [product.id]: productInCart };
      }
      // Borrar producto
      const auxShoppingCard = { ...oldShoppingCard };
      delete auxShoppingCard[product.id];
      return auxShoppingCard;
    });
  };

  return { shoppingCart, onProductCountChange };
};
