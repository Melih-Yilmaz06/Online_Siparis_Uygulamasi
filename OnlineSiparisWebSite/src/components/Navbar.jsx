import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';

const Navbar = () => {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const { cartCount, cartTotal } = useCart();
    const [isCartOpen, setIsCartOpen] = useState(false);

    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialSearch = searchParams.get('search') || '';
    const [searchTerm, setSearchTerm] = useState(initialSearch);

    useEffect(() => {
        setSearchTerm(searchParams.get('search') || '');
    }, [searchParams]);

    const handleSearchChange = (e) => {
        const val = e.target.value;
        setSearchTerm(val);
        if (val.trim() !== '') {
            if (window.location.pathname !== '/') {
                navigate(`/?search=${encodeURIComponent(val)}`);
            } else {
                setSearchParams({ search: val });
            }
        } else {
            if (window.location.pathname === '/') {
                setSearchParams({});
            }
        }
    };

    return (
        <nav className="bg-white sticky top-0 z-50 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-3xl font-extrabold text-black tracking-tight">
                            Atalay<span className="text-green-600">Manav</span>Market
                        </Link>
                    </div>

                    {/* Arama Çubuğu */}
                    <div className="hidden md:flex flex-1 max-w-2xl mx-10">
                        <div className="relative w-full">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                placeholder="Ürün, kategori veya marka ara..."
                                className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-full pl-5 pr-12 py-3 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-200"
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Sağ Taraf */}
                    <div className="flex items-center space-x-6">

                        <div className="flex items-center">
                            {!isAuthenticated ? (
                                <div className="flex items-center space-x-2 text-sm font-medium">
                                    <Link to="/login" className="text-gray-700 hover:text-green-600 transition-colors">Giriş Yap</Link>
                                    <span className="text-gray-300">|</span>
                                    <Link to="/register" className="text-gray-700 hover:text-green-600 transition-colors">Kayıt Ol</Link>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <div className="flex flex-col text-right">
                                        <span className="text-sm font-semibold text-gray-900">
                                            Merhaba, {user?.firstName}
                                        </span>
                                        <div className="flex justify-end space-x-2">
                                            <Link to="/my-orders" className="text-xs text-green-600 flex items-center hover:underline">Siparişlerim</Link>
                                            {isAdmin && (
                                                <>
                                                    <span className="text-xs text-gray-300">|</span>
                                                    <Link to="/admin" className="text-xs text-black font-bold hover:underline">Admin Paneli</Link>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <button onClick={logout} className="text-gray-400 hover:text-red-500 transition-colors" title="Çıkış Yap">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Sepet */}
                        <button onClick={() => setIsCartOpen(true)} className="group flex items-center p-2.5 bg-green-50 rounded-xl hover:bg-green-100 transition-colors relative cursor-pointer focus:outline-none">
                            <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <div className="ml-3 hidden md:block text-left">
                                <p className="text-xs text-gray-500 font-medium">Sepetim</p>
                                <p className="text-sm font-bold text-black">₺{cartTotal.toFixed(2)}</p>
                            </div>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 md:top-0 md:left-6 flex items-center justify-center h-5 w-5 bg-green-600 text-white text-xs font-bold rounded-full border-2 border-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                    </div>
                </div>
            </div>

            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </nav>
    );
};

export default Navbar;
