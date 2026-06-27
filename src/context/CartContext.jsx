import { createContext, useContext, useReducer, useCallback } from 'react';

const CartContext = createContext(null);

const ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_ITEM: {
      const existing = state.items.find((item) => item._id === action.payload._id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item._id === action.payload._id
              ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item._id !== action.payload),
      };

    case ACTIONS.UPDATE_QUANTITY: {
      const { itemId, quantity } = action.payload;
      if (quantity < 1) {
        return {
          ...state,
          items: state.items.filter((item) => item._id !== itemId),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item._id === itemId ? { ...item, quantity: Math.min(quantity, 10) } : item
        ),
      };
    }

    case ACTIONS.CLEAR_CART:
      return { ...state, items: [] };

    default:
      return state;
  }
};

const initialState = { items: [] };

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((menuItem) => {
    dispatch({ type: ACTIONS.ADD_ITEM, payload: menuItem });
  }, []);

  const removeItem = useCallback((itemId) => {
    dispatch({ type: ACTIONS.REMOVE_ITEM, payload: itemId });
  }, []);

  const updateQuantity = useCallback((itemId, quantity) => {
    dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { itemId, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  }, []);

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = parseFloat(
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );

  const isInCart = useCallback(
    (itemId) => state.items.some((item) => item._id === itemId),
    [state.items]
  );

  const getItemQuantity = useCallback(
    (itemId) => {
      const item = state.items.find((i) => i._id === itemId);
      return item ? item.quantity : 0;
    },
    [state.items]
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isInCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
