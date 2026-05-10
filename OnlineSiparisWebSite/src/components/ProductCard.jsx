import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product, 1);
        toast.success(`${product.name} sepete eklendi!`);
    };

    return (
        <div className="group bg-white rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-gray-200 hover:border-green-400 flex flex-col h-full">

            {/* Görsel */}
            <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
                <img
                    src={product.imageBase64 ? `data:image/jpeg;base64,${product.imageBase64}` : (product.imageUrl || 'https://via.placeholder.com/200?text=Urun+Gorseli')}
                    alt={product.name}
                    className="object-contain w-full h-full p-4 transition-transform duration-300 group-hover:scale-105"
                />
                {product.stockQuantity < 5 && product.stockQuantity > 0 && (
                    <span className="absolute top-2 left-2 bg-red-50 text-red-600 text-xs font-bold px-2 py-1 rounded-lg">
                        Son {product.stockQuantity} ürün!
                    </span>
                )}
            </div>

            {/* İçerik */}
            <div className="flex flex-col flex-1">
                <span className="text-xs font-medium text-gray-400 mb-1">
                    {product.categoryName || 'Kategori'}
                </span>
                <h3 className="text-sm font-semibold text-black line-clamp-2 mb-2 flex-1">
                    {product.name}
                </h3>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <div className="flex flex-col">
                        <span className="text-lg font-extrabold text-green-600">
                            {formatPrice(product.price)} <span className="text-sm font-medium text-gray-400">/ {product.unitType === 'KG' ? 'kg' : 'adet'}</span>
                        </span>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        disabled={product.stockQuantity <= 0}
                        className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 ${product.stockQuantity > 0
                            ? 'bg-green-600 text-white hover:bg-green-700 hover:shadow-md hover:shadow-green-200 cursor-pointer'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                        title="Sepete Ekle"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
