import { create } from 'zustand';
import api from '../services/api';

const useCartStore = create((set, get) => ({
    cart: { items: [] },
    loading: false,
    fetchCart: async () => {
        set({ loading: true });
        try {
            const response = await api.get('/cart');
            set({ cart: response.data, loading: false });
        } catch (error) {
            set({ loading: false });
        }
    },
    addToCart: async (productId, quantity = 1) => {
        try {
            const response = await api.post('/cart/add', null, { params: { productId, quantity } });
            set({ cart: response.data });
        } catch (error) {
            console.error(error);
        }
    },
    removeFromCart: async (itemId) => {
        try {
            const response = await api.delete(`/cart/remove/${itemId}`);
            set({ cart: response.data });
        } catch (error) {
            console.error(error);
        }
    },
    clearCart: () => set({ cart: { items: [] } })
}));

export default useCartStore;
