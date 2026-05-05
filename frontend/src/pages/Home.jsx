import { useState, useEffect } from 'react';
import api from '../services/api';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [loading, setLoading] = useState(true);

    const addToCart = useCartStore((state) => state.addToCart);
    const { user } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
    }, [category]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = {};
            if (search) params.name = search;
            if (category) params.category = category;
            const res = await api.get('/products', { params });
            setProducts(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts();
    };

    const handleAddToCart = (productId) => {
        if (!user) {
            navigate('/login');
            return;
        }
        addToCart(productId, 1);
        alert('Added to cart!');
    };

    return (
        <div>
            <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
                <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-1/2">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="flex-1 border rounded-md px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                        Search
                    </button>
                </form>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border border-gray-300 rounded-md px-4 py-2 w-full md:w-auto"
                >
                    <option value="">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Books">Books</option>
                </select>
            </div>

            {loading ? (
                <div className="text-center py-10">Loading products...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                            {product.imageUrl ? (
                                <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
                            ) : (
                                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>
                            )}
                            <div className="p-4 flex flex-col flex-grow">
                                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                                <p className="text-sm text-gray-500 mt-1">{product.category}</p>
                                <div className="mt-2 text-xl font-bold text-gray-900">${product.price}</div>
                                <div className="mt-auto pt-4">
                                    <button
                                        onClick={() => handleAddToCart(product.id)}
                                        className="w-full bg-indigo-600 text-white px-4 py-2 rounded flex justify-center items-center hover:bg-indigo-700 disabled:opacity-50"
                                        disabled={product.stock <= 0}
                                    >
                                        {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {products.length === 0 && (
                        <div className="col-span-full text-center py-10 text-gray-500">No products found.</div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
