import { useState, useEffect } from 'react';
import api from '../services/api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders/history');
                setOrders(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return <div className="text-center mt-10">Loading orders...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Your Orders</h2>
            {orders.length === 0 ? (
                <p className="text-gray-500 bg-white p-6 rounded-lg shadow">You have no orders yet.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex justify-between items-center border-b pb-4 mb-4">
                                <div>
                                    <span className="text-sm text-gray-500 block">Order ID: #{order.id}</span>
                                    <span className="text-sm text-gray-500 block">Date: {new Date(order.createdAt).toLocaleString()}</span>
                                </div>
                                <div className="text-right">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        {order.status}
                                    </span>
                                    <div className="mt-1 text-lg font-bold text-gray-900">${order.totalAmount}</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            {item.product?.imageUrl ? (
                                                <img src={item.product.imageUrl} alt="product" className="w-12 h-12 object-cover rounded" />
                                            ) : (
                                                <div className="w-12 h-12 bg-gray-200 rounded"></div>
                                            )}
                                            <span className="text-sm font-medium text-gray-900">
                                                {item.product?.name || 'Unknown Product'} (x{item.quantity})
                                            </span>
                                        </div>
                                        <span className="text-sm text-gray-500">${item.price}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
