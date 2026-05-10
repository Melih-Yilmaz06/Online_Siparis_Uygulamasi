import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cartItems, cartTotal, removeFromCart, updateQuantity, clearCart, cartCount } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleCheckout = () => {
        onClose();
        if (isAuthenticated) { navigate('/checkout'); } else { navigate('/login'); }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl z-[70] flex flex-col">

                {/* Başlık */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                    <div className="flex items-center">
                        <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <h2 className="text-xl font-bold text-black">Sepetim</h2>
                        <span className="ml-3 bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{cartCount} Ürün</span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* İçerik */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center opacity-70">
                            <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="Boş Sepet" className="w-32 h-32 mb-6 grayscale opacity-50" />
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Sepetiniz Boş</h3>
                            <p className="text-gray-500 mb-6">Marketin taze ürünleriyle sepetinizi doldurun.</p>
                            <button onClick={onClose} className="bg-green-50 text-green-600 px-6 py-2.5 rounded-xl font-bold hover:bg-green-100 transition-colors">Ürünlere Göz At</button>
                        </div>
                    ) : (
                        <div className="flex flex-col space-y-4">
                            {cartItems.map((item) => (
                                <div key={item.product.id} className="flex gap-4 items-center bg-white border border-gray-100 p-3 rounded-2xl shadow-sm">
                                    <div className="w-16 h-16 bg-gray-50 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden p-1 border border-gray-100">
                                        <img src={item.product.imageBase64 ? `data:image/jpeg;base64,${item.product.imageBase64}` : (item.product.imageUrl || 'https://via.placeholder.com/150?text=Gorsel+Yok')} alt={item.product.name} className="w-full h-full object-contain" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between overflow-hidden">
                                        <h4 className="text-sm font-semibold text-black truncate">{item.product.name}</h4>
                                        <span className="text-green-600 font-extrabold text-sm">{formatPrice(item.product.price)}</span>
                                    </div>
                                    <div className="flex items-center justify-between w-24 bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                                        <button onClick={() => updateQuantity(item.product.id, parseFloat((item.quantity - (item.product.unitType === 'KG' ? 0.5 : 1)).toFixed(2)))} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                                        </button>
                                        <span className="text-sm font-bold text-black w-6 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.product.id, parseFloat((item.quantity + (item.product.unitType === 'KG' ? 0.5 : 1)).toFixed(2)))} disabled={item.quantity >= item.product.stockQuantity} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-green-50 hover:text-green-600 transition-colors disabled:opacity-50">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                            <button onClick={clearCart} className="text-xs font-semibold text-red-500 hover:text-red-600 self-end mt-2 flex items-center underline underline-offset-2">
                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                Sepeti Temizle
                            </button>
                        </div>
                    )}
                </div>

                {/* Alt CTA */}
                {cartItems.length > 0 && (
                    <div className="bg-gray-50 border-t border-gray-200 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-600 font-medium text-lg">Genel Toplam</span>
                            <span className="text-2xl font-extrabold text-black">{formatPrice(cartTotal)}</span>
                        </div>
                        <button onClick={handleCheckout} className="w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all">
                            <span>{isAuthenticated ? 'Siparişi Tamamla' : 'Giriş Yap ve Tamamla'}</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartDrawer;
