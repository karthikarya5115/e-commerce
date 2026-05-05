import { useEffect } from 'react';
import useCartStore from '../store/useCartStore';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cart, loading, fetchCart, removeFromCart, clearCart } = useCartStore();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    const handleCheckout = async () => {
        try {
            await api.post('/orders/checkout');
            clearCart();
            alert('Order placed successfully!');
            navigate('/orders');
        } catch (error) {
            alert('Checkout failed: ' + (error.response?.data || error.message));
        }
    };

    if (loading) return <div className="text-center mt-10">Loading cart...</div>;

    const total = cart.items ? cart.items.reduce((sum, item) => sum + (item.quantity * item.product.price), 0) : 0;

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Your Cart</h2>
            {!cart.items || cart.items.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
            ) : (
                <>
                    <div className="divide-y divide-gray-200">
                        {cart.items.map((item) => (
                            <div key={item.id} className="py-4 flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    {item.product.imageUrl ? (
                                        <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-16 object-cover rounded" />
                                    ) : (
                                        <div className="w-16 h-16 bg-gray-200 rounded"></div>
                                    )}
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900">{item.product.name}</h3>
                                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <span className="text-lg font-semibold">${item.product.price}</span>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-red-600 hover:text-red-800"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 border-t pt-6 flex justify-between items-center">
                        <span className="text-xl font-bold text-gray-900">Total: ${total.toFixed(2)}</span>
                        <button
                            onClick={handleCheckout}
                            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium"
                        >
                            Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
