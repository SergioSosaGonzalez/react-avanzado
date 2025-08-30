import React, { useEffect, useRef } from 'react';
import type { onChangeArgs, Product } from '../interfaces/IProducts';

interface UseProductArgs {
  product: Product;
  onChange?: (args: onChangeArgs) => void;
  value?: number;
}

export const useProduct = ({
  product,
  onChange,
  value = 0,
}: UseProductArgs) => {
  const [count, setCount] = React.useState(value);
  const isControlled = useRef(!!onChange);
  const increaseBy = (value: number) => {
    if (isControlled.current) {
      console.log(value);
      return onChange?.({ count: value, product });
    }

    const newValue = Math.max(count + value, 0);
    setCount(newValue);
    onChange?.({
      product,
      count: newValue,
    });
  };

  useEffect(() => {
    setCount(value);
  }, [value]);
  return { count, increaseBy };
};
