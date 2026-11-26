import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

const claveProducto = (producto) => producto.firestoreId || producto.id;

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([]);

  const addToCart = (producto) => {
    const clave = claveProducto(producto);

    setCarrito((actual) => {
      const existente = actual.find((item) => claveProducto(item) === clave);

      if (existente) {
        return actual.map((item) =>
          claveProducto(item) === clave && item.cantidad < item.stock
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...actual, { ...producto, cantidad: 1 }];
    });
  };

  const removeFromCart = (clave) => {
    setCarrito((actual) => actual.filter((item) => claveProducto(item) !== clave));
  };

  const clearCart = () => setCarrito([]);

  const cantidadTotal = carrito.reduce((total, item) => total + item.cantidad, 0);
  const precioTotal = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  );

  return (
    <CartContext.Provider value={{
      carrito,
      addToCart,
      removeFromCart,
      clearCart,
      cantidadTotal,
      precioTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
