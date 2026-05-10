import { createContext, useContext, useState, useEffect, useCallback } from 'react';

/**
 * Cart Context — Sepet state yönetimi (tamamen Frontend'de).
 *
 * Backend'de sepet tablosu YOKTUR. Tüm sepet verileri bu context'te
 * ve localStorage'da tutulur. Sipariş verilirken (checkout) sepet
 * backend'in beklediği OrderCreateRequest formatına çevrilir.
 *
 * Sağladığı değerler:
 * - cartItems: Sepetteki ürünler [{product, quantity}]
 * - cartCount: Toplam ürün adedi
 * - cartTotal: Toplam tutar
 * - addToCart(product, quantity): Ürün ekleme/artırma
 * - removeFromCart(productId): Ürün silme
 * - updateQuantity(productId, quantity): Adet güncelleme
 * - clearCart(): Sepeti tamamen boşaltma
 * - getOrderPayload(paymentMethod): Backend'e gönderilecek sipariş verisi
 */
const CartContext = createContext(null);

const CART_STORAGE_KEY = 'cart_items';

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    // localStorage'dan başlangıç verisi yükle
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = localStorage.getItem(CART_STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // cartItems her değiştiğinde localStorage'a kaydet
    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    /**
     * Sepetteki toplam ürün adedi.
     */
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    /**
     * Sepet toplam tutarı (TL).
     */
    const cartTotal = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    /**
     * Sepete ürün ekler. Ürün zaten varsa adetini artırır.
     * Stok miktarını aşamaz.
     */
    const addToCart = useCallback((product, quantity = 1) => {
        setCartItems((prev) => {
            const existingIndex = prev.findIndex(
                (item) => item.product.id === product.id
            );

            if (existingIndex >= 0) {
                // Ürün zaten sepette — adet artır (stok sınırı kontrol)
                const updated = [...prev];
                const newQuantity = updated[existingIndex].quantity + quantity;
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    quantity: Math.min(newQuantity, product.stockQuantity),
                };
                return updated;
            }

            // Yeni ürün ekle
            return [...prev, { product, quantity: Math.min(quantity, product.stockQuantity) }];
        });
    }, []);

    /**
     * Sepetten ürün çıkarır.
     */
    const removeFromCart = useCallback((productId) => {
        setCartItems((prev) =>
            prev.filter((item) => item.product.id !== productId)
        );
    }, []);

    /**
     * Sepetteki ürünün adetini günceller.
     * 0 veya altına düşerse ürünü siler.
     */
    const updateQuantity = useCallback((productId, quantity) => {
        if (quantity <= 0) {
            setCartItems((prev) =>
                prev.filter((item) => item.product.id !== productId)
            );
            return;
        }

        setCartItems((prev) =>
            prev.map((item) => {
                if (item.product.id === productId) {
                    return {
                        ...item,
                        quantity: Math.min(quantity, item.product.stockQuantity),
                    };
                }
                return item;
            })
        );
    }, []);

    /**
     * Sepeti tamamen boşaltır.
     */
    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    /**
     * Backend'e gönderilecek sipariş verisini hazırlar.
     * OrderCreateRequest DTO formatına uygun çıktı üretir.
     *
     * @param {string} paymentMethod - "KAPIDA_NAKIT" veya "KAPIDA_POS"
     * @returns {Object} - { paymentMethod, items: [{ productId, quantity }] }
     */
    const getOrderPayload = useCallback(
        (paymentMethod) => ({
            paymentMethod,
            items: cartItems.map((item) => ({
                productId: item.product.id,
                quantity: item.quantity,
            })),
        }),
        [cartItems]
    );

    const value = {
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getOrderPayload,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
