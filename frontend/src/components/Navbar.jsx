import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import useCartStore from '../store/useCartStore';

const Navbar = () => {
    const { user, isAdmin, logout } = useAuthStore();
    const { cart } = useCartStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const totalItems = cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

    return (
        <nav className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-xl font-bold text-indigo-600">
                            E-Shop
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                {isAdmin && (
                                    <Link to="/admin" className="text-gray-700 hover:text-indigo-600">
                                        Dashboard
                                    </Link>
                                )}
                                <Link to="/orders" className="text-gray-700 hover:text-indigo-600">
                                    Orders
                                </Link>
                                <Link to="/cart" className="text-gray-700 hover:text-indigo-600 font-medium">
                                    Cart ({totalItems})
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm cursor-pointer"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-700 hover:text-indigo-600">
                                    Login
                                </Link>
                                <Link to="/register" className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
