import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  selectCartItems,
  selectCartItemCount,
  selectCartTotal,
} from './cartSlice';
import type { CartState, MenuItem, RootState } from '../types';

const mockMenuItem: MenuItem = {
  id: '1',
  meal: 'Test Pizza',
  price: 10.99,
  img: 'pizza.jpg',
  category: 'pizza',
};

const mockMenuItem2: MenuItem = {
  id: '2',
  meal: 'Test Burger',
  price: 8.99,
  img: 'burger.jpg',
  category: 'burgers',
};

describe('cartSlice', () => {
  describe('initial state', () => {
    it('should return the initial state', () => {
      const initialState = cartReducer(undefined, { type: 'unknown' });
      expect(initialState).toEqual({ items: [] });
    });
  });

  describe('addToCart', () => {
    it('should add a new item to empty cart', () => {
      const initialState: CartState = { items: [] };
      const action = addToCart({ item: mockMenuItem, quantity: 1 });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0]).toEqual({ ...mockMenuItem, quantity: 1 });
    });

    it('should add a new item with quantity greater than 1', () => {
      const initialState: CartState = { items: [] };
      const action = addToCart({ item: mockMenuItem, quantity: 3 });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(3);
    });

    it('should increase quantity when adding existing item', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 2 }],
      };
      const action = addToCart({ item: mockMenuItem, quantity: 3 });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(5);
    });

    it('should add different items separately', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 1 }],
      };
      const action = addToCart({ item: mockMenuItem2, quantity: 2 });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(2);
      expect(state.items[0].id).toBe('1');
      expect(state.items[1].id).toBe('2');
    });
  });
 
  describe('removeFromCart', () => {
    it('should remove an item from cart', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 2 }],
      };
      const action = removeFromCart('1');
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(0);
    });

    it('should only remove the specified item', () => {
      const initialState: CartState = {
        items: [
          { ...mockMenuItem, quantity: 1 },
          { ...mockMenuItem2, quantity: 2 },
        ],
      };
      const action = removeFromCart('1');
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0].id).toBe('2');
    });

    it('should do nothing when removing non-existent item', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 1 }],
      };
      const action = removeFromCart('999');
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(1);
    });
  });

  describe('updateQuantity', () => {
    it('should update item quantity', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 2 }],
      };
      const action = updateQuantity({ itemId: '1', quantity: 5 });
      const state = cartReducer(initialState, action);

      expect(state.items[0].quantity).toBe(5);
    });

    it('should remove item when quantity is set to 0', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 2 }],
      };
      const action = updateQuantity({ itemId: '1', quantity: 0 });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(0);
    });

    it('should remove item when quantity is negative', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 2 }],
      };
      const action = updateQuantity({ itemId: '1', quantity: -1 });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(0);
    });

    it('should do nothing when updating non-existent item', () => {
      const initialState: CartState = {
        items: [{ ...mockMenuItem, quantity: 2 }],
      };
      const action = updateQuantity({ itemId: '999', quantity: 5 });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(2);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      const initialState: CartState = {
        items: [
          { ...mockMenuItem, quantity: 1 },
          { ...mockMenuItem2, quantity: 2 },
        ],
      };
      const action = clearCart();
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(0);
    });

    it('should work on empty cart', () => {
      const initialState: CartState = { items: [] };
      const action = clearCart();
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(0);
    });
  });

  describe('selectors', () => {
    const mockItem1Quantity = 2;
    const mockItem2Quantity = 3;

    const mockRootState: RootState = {
      cart: {
        items: [
          { ...mockMenuItem, quantity: mockItem1Quantity },
          { ...mockMenuItem2, quantity: mockItem2Quantity },
        ],
      },
      menu: { items: [], loading: false, error: null, selectedCategory: 'all', visibleCount: 0 },
      auth: { user: null, loading: false, error: null },
    };
    const expectedTotalCount = mockItem1Quantity + mockItem2Quantity;
    const expectedTotalPrice = (mockMenuItem.price * mockItem1Quantity) + (mockMenuItem2.price * mockItem2Quantity);

    describe('selectCartItems', () => {
      it('should return all cart items', () => {
        const items = selectCartItems(mockRootState);
        expect(items).toHaveLength(2);
        expect(items[0].meal).toBe(mockMenuItem.meal);
        expect(items[1].meal).toBe(mockMenuItem2.meal);
      });

      it('should return empty array for empty cart', () => {
        const emptyState: RootState = {
          ...mockRootState,
          cart: { items: [] },
        };
        const items = selectCartItems(emptyState);
        expect(items).toHaveLength(0);
      });
    });

    describe('selectCartItemCount', () => {
      it('should return total quantity of all items', () => {
        const count = selectCartItemCount(mockRootState);
        expect(count).toBe(expectedTotalCount);
      });

      it('should return 0 for empty cart', () => {
        const emptyState: RootState = {
          ...mockRootState,
          cart: { items: [] },
        };
        const count = selectCartItemCount(emptyState);
        expect(count).toBe(0);
      });
    });

    describe('selectCartTotal', () => {
      it('should return total price of all items', () => {
        const total = selectCartTotal(mockRootState);
        expect(total).toBeCloseTo(expectedTotalPrice, 2);
      });

      it('should return 0 for empty cart', () => {
        const emptyState: RootState = {
          ...mockRootState,
          cart: { items: [] },
        };
        const total = selectCartTotal(emptyState);
        expect(total).toBe(0);
      });
    });
  });
});

