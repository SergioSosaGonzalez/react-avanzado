import styles from '../styles/styles.module.css';
import { useProduct } from '../hooks/useProduct';
import type { onChangeArgs, Product } from '../interfaces/IProducts';
import { ProductContext } from '../ProductContext';
import { ProductTitle } from './ProductTitle';
import { ProductImage } from './ProductImage';
import { ProductButtons } from './ProductButtons';
import type { ReactElement, CSSProperties } from 'react';

const { Provider } = ProductContext;
export interface Props {
  product: Product;
  children?: ReactElement | ReactElement[];
  className?: string;
  style?: CSSProperties;
  onChange?: (args: onChangeArgs) => void;
  value?: number;
}

export const ProductCard = ({
  product,
  children,
  className,
  style,
  onChange = () => {},
  value,
}: Props) => {
  const { increaseBy, count } = useProduct({
    product,
    onChange,
    value,
  });
  return (
    <Provider value={{ increaseBy, count, product }}>
      <div className={`${styles.productCard} ${className}`} style={style}>
        {children}
      </div>
    </Provider>
  );
};

ProductCard.Title = ProductTitle;
ProductCard.Image = ProductImage;
ProductCard.Buttons = ProductButtons;
