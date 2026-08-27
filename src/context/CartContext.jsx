import { createContext, useState } from "react";

// ==========================================
// CREAR CONTEXTO DEL CARRITO
// ==========================================

export const CartContext = createContext();


// ==========================================
// CART PROVIDER
// ==========================================

export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);


  // ==========================================
  // AGREGAR PRODUCTO
  // ==========================================

  const addItem = (product, quantity = 1) => {

    setCart((currentCart) => {

      const productExists = currentCart.find(
        (item) => item.id === product.id
      );

      // Si el producto ya existe
      if (productExists) {

        return currentCart.map((item) => {

          if (item.id === product.id) {

            return {
              ...item,
              quantity: item.quantity + quantity
            };

          }

          return item;

        });

      }

      // Si es un producto nuevo
      return [
        ...currentCart,
        {
          ...product,
          quantity: quantity
        }
      ];

    });

  };


  // ==========================================
  // ELIMINAR PRODUCTO
  // ==========================================

  const removeItem = (productId) => {

    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== productId
      )
    );

  };


  // ==========================================
  // VACIAR CARRITO
  // ==========================================

  const clearCart = () => {

    setCart([]);

  };


  // ==========================================
  // CANTIDAD TOTAL
  // ==========================================

  const totalQuantity = () => {

    return cart.reduce(
      (total, item) => total + item.quantity,
      0
    );

  };


  // ==========================================
  // PRECIO TOTAL
  // ==========================================

  const totalPrice = () => {

    return cart.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );

  };


  // ==========================================
  // SABER SI UN PRODUCTO ESTÁ EN EL CARRITO
  // ==========================================

  const isInCart = (productId) => {

    return cart.some(
      (item) => item.id === productId
    );

  };


  // ==========================================
  // OBTENER CANTIDAD DE UN PRODUCTO
  // ==========================================

  const getItemQuantity = (productId) => {

    const product = cart.find(
      (item) => item.id === productId
    );

    return product ? product.quantity : 0;

  };


  // ==========================================
  // VALORES DEL CONTEXTO
  // ==========================================

  const value = {
    cart,
    addItem,
    removeItem,
    clearCart,
    totalQuantity,
    totalPrice,
    isInCart,
    getItemQuantity
  };


  // ==========================================
  // PROVIDER
  // ==========================================

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );

}