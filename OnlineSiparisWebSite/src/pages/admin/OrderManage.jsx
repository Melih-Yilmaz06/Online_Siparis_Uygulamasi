import { useState, useEffect, useMemo } from 'react';
import { formatPrice, formatDate, formatOrderStatus } from '../../utils/formatters';
import orderService from '../../services/orderService';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['ALINDI', 'HAZIRLANIYOR', 'YOLDA', 'TESLIM_EDILDI', 'IPTAL'];

const OrderManage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [addressModal, setAddressModal] = useState({ isOpen: false, address: '' });

    useEffect(() => { const fetch = async () => { try { const res = await orderService.getAllOrders(); setOrders(res.data); } catch { toast.error('Siparişler yüklenemedi.'); } finally { setLoading(false); } }; fetch(); }, []);

    const filteredOrders = useMemo(() => { if (!searchTerm.trim()) return orders; const q = searchTerm.toLowerCase(); return orders.filter(o => (o.userFullName || '').toLowerCase().includes(q) || o.id.toString().includes(q)); }, [orders, searchTerm]);

    const handleStatusChange = async (id, status) => { try { await orderService.updateOrderStatus(id, { status }); setOrders(orders.map(o => o.id === id ? { ...o, status } : o)); toast.success(`Sipariş #${id} güncellendi: ${formatOrderStatus(status)}`); } catch (error) { toast.error(error.response?.data?.message || 'Hata.'); } };

    if (loading) return <div className="max-w-7xl mx-auto flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-8"><h1 className="text-3xl font-bold text-black">Sipariş Yönetimi</h1><p className="text-gray-500 mt-1">Sipariş süreçlerini takip edin ve yönetin.</p></div>

            <div className="bg-white p-4 rounded-t-2xl border border-gray-200 border-b-0 flex gap-4 shadow-sm">
                <div className="relative flex-1 max-w-sm"><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Sipariş No veya Müşteri Adı..." className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow" /><svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></div>
            </div>

            <div className="bg-white rounded-b-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full whitespace-nowrap">
                        <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase"><tr><th className="px-6 py-4">Sipariş No</th><th className="px-6 py-4">Müşteri</th><th className="px-6 py-4">Tarih</th><th className="px-6 py-4">Tutar</th><th className="px-6 py-4">Durum</th><th className="px-6 py-4">Adres</th><th className="px-6 py-4 text-right">Aksiyonlar</th></tr></thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {filteredOrders.map((o) => (
                                <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-black">#{o.id}</td>
                                    <td className="px-6 py-4 text-gray-700 font-medium">{o.userFullName}</td>
                                    <td className="px-6 py-4 text-gray-500">{formatDate(o.orderDate)}</td>
                                    <td className="px-6 py-4 font-extrabold text-green-600">{formatPrice(o.totalAmount)}</td>
                                    <td className="px-6 py-4">
                                        <select value={o.status} onChange={(e) => handleStatusChange(o.id, e.target.value)} className={`text-xs font-bold px-3 py-1.5 rounded-lg border-2 appearance-none cursor-pointer outline-none transition-colors ${o.status === 'ALINDI' ? 'bg-blue-50 text-blue-800 border-blue-200 focus:border-blue-500' : o.status === 'HAZIRLANIYOR' ? 'bg-yellow-50 text-yellow-800 border-yellow-200 focus:border-yellow-500' : o.status === 'YOLDA' ? 'bg-purple-50 text-purple-800 border-purple-200 focus:border-purple-500' : o.status === 'TESLIM_EDILDI' ? 'bg-green-50 text-green-800 border-green-200 focus:border-green-500' : 'bg-gray-100 text-black border-gray-300 focus:border-gray-500'}`}>
                                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{formatOrderStatus(s)}</option>)}
                                        </select>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <span className="truncate max-w-[150px] inline-block text-gray-600" title={o.shippingAddress}>{o.shippingAddress || '-'}</span>
                                            <button onClick={() => setAddressModal({ isOpen: true, address: o.shippingAddress })} className="text-xs bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-green-700 px-2 py-1 rounded font-semibold transition">Detay</button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right"><button className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors" title="İptal Et" onClick={() => handleStatusChange(o.id, 'IPTAL')}><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></button></td>
                                </tr>
                            ))}
                            {filteredOrders.length === 0 && <tr><td colSpan="7" className="px-6 py-8 text-center text-gray-500">Sipariş bulunamadı.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {addressModal.isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setAddressModal({ isOpen: false, address: '' })}></div>
                    <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 relative z-[70]">
                        <h3 className="text-2xl font-bold text-black mb-4 flex items-center"><svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Teslimat Adresi</h3>
                        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl text-gray-700 leading-relaxed min-h-[100px]">{addressModal.address || "Adres bulunamadı."}</div>
                        <button onClick={() => setAddressModal({ isOpen: false, address: '' })} className="mt-6 w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition">Kapat</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderManage;
