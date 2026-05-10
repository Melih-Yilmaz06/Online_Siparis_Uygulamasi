import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import orderService from '../../services/orderService';
import { formatPrice, formatDate, formatOrderStatus, getStatusColor, formatPaymentMethod } from '../../utils/formatters';
import toast from 'react-hot-toast';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try { const res = await orderService.getMyOrders(); setOrders(res.data); }
            catch { toast.error('Sipariş geçmişi alınamadı.'); }
            finally { setLoading(false); }
        };
        fetchOrders();
    }, []);

    if (loading) return <div className="min-h-screen flex justify-center py-20 bg-gray-50"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="flex sm:items-center justify-between flex-col sm:flex-row mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-black">Sipariş Geçmişim</h1>
                        <p className="text-gray-500 mt-1">Geçmiş siparişlerinizi buradan takip edebilirsiniz.</p>
                    </div>
                    <Link to="/" className="text-sm font-bold text-green-600 bg-green-50 px-4 py-2 rounded-xl hover:bg-green-100 transition-colors inline-block text-center">Alışverişe Dön</Link>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-sm">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-black mb-2">Henüz Siparişiniz Yok</h2>
                        <p className="text-gray-500 mb-8 max-w-sm mx-auto">Market alışverişlerinize şimdi başlayın.</p>
                        <Link to="/" className="inline-flex items-center px-8 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors">Alışverişe Başla</Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row">
                                <div className="bg-gray-50 p-6 md:w-1/3 border-b md:border-b-0 md:border-r border-gray-200">
                                    <div className="flex justify-between items-start mb-4"><span className="text-xs font-bold text-gray-400 tracking-wider">SİPARİŞ NO</span><span className="text-sm font-extrabold text-black border border-gray-200 px-2 py-1 rounded bg-white">#{order.id}</span></div>
                                    <div className="mb-4"><span className="block text-xs font-bold text-gray-400 tracking-wider mb-1">DURUM</span><span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>{formatOrderStatus(order.status)}</span></div>
                                    <div className="mb-4"><span className="block text-xs font-bold text-gray-400 tracking-wider mb-1">TARİH</span><span className="text-sm font-semibold text-black">{formatDate(order.orderDate)}</span></div>
                                    <div className="mb-4"><span className="block text-xs font-bold text-gray-400 tracking-wider mb-1">TUTAR</span><span className="text-xl font-extrabold text-green-600">{formatPrice(order.totalAmount)}</span></div>
                                    <div><span className="block text-xs font-bold text-gray-400 tracking-wider mb-1">ÖDEME</span><span className="text-sm font-semibold text-black">{formatPaymentMethod(order.paymentMethod)}</span></div>
                                </div>
                                <div className="p-6 md:w-2/3">
                                    <h3 className="text-sm font-bold text-black border-b border-gray-100 pb-3 mb-4">Sipariş İçeriği ({order.items?.length || 0} Çeşit)</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {order.items?.map((item) => (
                                            <div key={item.id} className="flex items-center">
                                                <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-400 text-xs">{item.quantity}x</div>
                                                <div className="ml-3 truncate"><p className="text-sm font-bold text-black truncate">{item.productName}</p><p className="text-xs text-gray-500 font-semibold">{formatPrice(item.unitPrice)} / adet</p></div>
                                            </div>
                                        ))}
                                    </div>
                                    {order.status === 'TESLIM_EDILDI' && (
                                        <div className="mt-6 pt-4 border-t border-gray-100 text-right">
                                            <button className="text-sm text-green-600 font-bold hover:underline flex items-center justify-end w-full">
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                                Aynı Siparişi Tekrarla
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;
