import { describe, it, expect, beforeEach } from 'vitest';
import cartReducer, { addToCart, removeFromCart, clearCart } from './cartSlice';

describe('cartSlice & authSlice storage resilience', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('recovers safely when localStorage contains malformed user JSON', async () => {
    localStorage.setItem('user', '{broken-json');
    const authModule = await import('./authSlice');
    const state = authModule.default(undefined, { type: '@@INIT' });
    expect(state.user).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
  });

  it('clears tampered localStorage user when session verification fails', async () => {
    localStorage.setItem('user', JSON.stringify({ _id: '1', name: 'Fake', email: 'a@b.com', role: 'admin' }));
    const authModule = await import('./authSlice');
    const state = authModule.default(
      { user: { _id: '1', name: 'Fake', email: 'a@b.com', role: 'admin' }, isAuthModalOpen: false },
      { type: authModule.fetchCurrentUser.rejected.type }
    );
    expect(state.user).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
  });

  it('preserves custom boxProducts and subscriptionTier in cart items', () => {
    let state = cartReducer(undefined, { type: '@@INIT' });
    state = cartReducer(
      state,
      addToCart({
        id: 'unified-box-1',
        name: 'Heritage Crate [DM]',
        price: 1200,
        image: '/box.png',
        boxProducts: [{ product: '507f1f77bcf86cd799439011', quantity: 2, name: 'Dark Bar' }],
      })
    );
    state = cartReducer(
      state,
      addToCart({
        id: 'sub-silver',
        name: 'Silver Box (Monthly)',
        price: 5000,
        image: '/sub.png',
        subscriptionTier: 'silver',
      })
    );

    expect(state.items).toHaveLength(2);
    expect(state.items[0].boxProducts?.[0].product).toBe('507f1f77bcf86cd799439011');
    expect(state.items[1].subscriptionTier).toBe('silver');
    expect(state.totalPrice).toBe(6200);

    state = cartReducer(state, removeFromCart('unified-box-1'));
    expect(state.totalPrice).toBe(5000);

    state = cartReducer(state, clearCart());
    expect(state.items).toHaveLength(0);
  });
});
