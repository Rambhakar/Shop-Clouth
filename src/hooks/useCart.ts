
import { useCartContext } from "../context/CartContext";

export const useCart = () => {
   const cart = useCartContext();

   return {
      cartItems: cart.cartItems,
      cartCount: cart.cartCount,

      subtotal: cart.subtotal,
      shipping: cart.shipping,
      total: cart.total,

      addToCart: cart.addToCart,
      removeFromCart: cart.removeFromCart,

      increaseQuantity: cart.increaseQuantity,
      decreaseQuantity: cart.decreaseQuantity,

      clearCart: cart.clearCart,

      isCartEmpty: cart.cartItems.length === 0,
   };
};
