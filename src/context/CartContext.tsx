
import {
   createContext,
   useCallback,
   useContext,
   useMemo,
   useState,
   type ReactNode,
} from "react";

import type { Product } from "../data/products";
import type { CartItem } from "../types";

interface CartContextType {
   cartItems: CartItem[];
   cartCount: number;
   subtotal: number;
   shipping: number;
   total: number;

   addToCart: (
      product: Product,
      size: string,
      color: string
   ) => void;

   removeFromCart: (
      productId: number,
      size: string,
      color: string
   ) => void;

   increaseQuantity: (
      productId: number,
      size: string,
      color: string
   ) => void;

   decreaseQuantity: (
      productId: number,
      size: string,
      color: string
   ) => void;

   clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(
   undefined
);

interface CartProviderProps {
   children: ReactNode;
}

export const CartProvider = ({
   children,
}: CartProviderProps) => {
   const [cartItems, setCartItems] = useState<CartItem[]>([]);

   const addToCart = useCallback(
      (product: Product, size: string, color: string) => {
         setCartItems((previousItems) => {
            const existingItem = previousItems.find(
               (item) =>
                  item.product.id === product.id &&
                  item.selectedSize === size &&
                  item.selectedColor === color
            );

            if (existingItem) {
               if (existingItem.quantity >= product.stock) {
                  return previousItems;
               }

               return previousItems.map((item) =>
                  item.product.id === product.id &&
                     item.selectedSize === size &&
                     item.selectedColor === color
                     ? { ...item, quantity: item.quantity + 1 }
                     : item
               );
            }

            if (product.stock < 1) {
               return previousItems;
            }

            return [
               ...previousItems,
               {
                  product,
                  quantity: 1,
                  selectedSize: size,
                  selectedColor: color,
               },
            ];
         });
      },
      []
   );

   const removeFromCart = useCallback(
      (productId: number, size: string, color: string) => {
         setCartItems((previousItems) =>
            previousItems.filter(
               (item) =>
                  !(
                     item.product.id === productId &&
                     item.selectedSize === size &&
                     item.selectedColor === color
                  )
            )
         );
      },
      []
   );

   const increaseQuantity = useCallback(
      (productId: number, size: string, color: string) => {
         setCartItems((previousItems) =>
            previousItems.map((item) => {
               if (
                  item.product.id === productId &&
                  item.selectedSize === size &&
                  item.selectedColor === color
               ) {
                  if (item.quantity >= item.product.stock) {
                     return item;
                  }

                  return {
                     ...item,
                     quantity: item.quantity + 1,
                  };
               }

               return item;
            })
         );
      },
      []
   );

   const decreaseQuantity = useCallback(
      (productId: number, size: string, color: string) => {
         setCartItems((previousItems) =>
            previousItems
               .map((item) => {
                  if (
                     item.product.id === productId &&
                     item.selectedSize === size &&
                     item.selectedColor === color
                  ) {
                     return {
                        ...item,
                        quantity: item.quantity - 1,
                     };
                  }

                  return item;
               })
               .filter((item) => item.quantity > 0)
         );
      },
      []
   );

   const clearCart = useCallback(() => {
      setCartItems([]);
   }, []);

   const cartCount = useMemo(
      () =>
         cartItems.reduce(
            (total, item) => total + item.quantity,
            0
         ),
      [cartItems]
   );

   const subtotal = useMemo(
      () =>
         cartItems.reduce(
            (total, item) =>
               total + item.product.price * item.quantity,
            0
         ),
      [cartItems]
   );

   const shipping = useMemo(() => {
      if (cartItems.length === 0 || subtotal >= 1999) {
         return 0;
      }

      return 99;
   }, [cartItems.length, subtotal]);

   const total = subtotal + shipping;

   const value: CartContextType = {
      cartItems,
      cartCount,
      subtotal,
      shipping,
      total,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
   };

   return (
      <CartContext.Provider value={value}>
         {children}
      </CartContext.Provider>
   );
};

export const useCartContext = () => {
   const context = useContext(CartContext);

   if (!context) {
      throw new Error(
         "useCartContext must be used inside CartProvider"
      );
   }

   return context;
};


