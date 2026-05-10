import { useState, useEffect } from 'react';
import { formatPrice, formatDate, formatOrderStatus, getStatusColor } from '../../utils/formatters';
import orderService from '../../services/orderService';
import productService from '../../services/productService';

const Dashboard = () => {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try { const [ordRes, prodRes] = await Promise.all([orderService.getAllOrders(), productService.getAllProducts()]); setOrders(ordRes.data); setProducts(prodRes.data); }
            catch (error) { console.error('Dashboard hata:', error); }
            finally { setLoading(false); }
        };
        fetchData();
    }, []);

    const totalSales = orders.filter(o => o.status !== 'IPTAL' && o.status !== 'CANCELLED').reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const pendingOrders = orders.filter(o => o.status === 'ALINDI' || o.status === 'HAZIRLANIYOR').length;
    const activeProducts = products.filter(p => p.stockQuantity > 0).length;

    const stats = [
        { title: 'Toplam Satış', value: formatPrice(totalSales), icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-green-600', bg: 'bg-green-50' },
        { title: 'Bekleyen Siparişler', value: String(pendingOrders), icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-yellow-600', bg: 'bg-yellow-50' },
        { title: 'Aktif Ürünler', value: String(activeProducts), icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', color: 'text-black', bg: 'bg-gray-100' }
    ];

    if (loading) return <div className="max-w-7xl mx-auto flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-8"><h1 className="text-3xl font-bold text-black">Dashboard Özeti</h1><p className="text-gray-500 mt-1">Sitenizin anlık genel durumu</p></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex items-center">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center mr-4 ${stat.bg}`}>
                            <svg className={`w-7 h-7 ${stat.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} /></svg>
                        </div>
                        <div><p className="text-sm font-medium text-gray-400">{stat.title}</p><h3 className="text-2xl font-bold text-black mt-1">{stat.value}</h3></div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100"><h2 className="text-lg font-bold text-black">Son Siparişler</h2></div>
                <div className="overflow-x-auto">
                    <table className="w-full whitespace-nowrap">
                        <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            <tr><th className="px-6 py-4">Sipariş No</th><th className="px-6 py-4">Müşteri</th><th className="px-6 py-4">Tarih</th><th className="px-6 py-4">Tutar</th><th className="px-6 py-4">Durum</th></tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {orders.slice(0, 5).map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-black">#{order.id}</td>
                                    <td className="px-6 py-4 text-gray-700">{order.userFullName}</td>
                                    <td className="px-6 py-4 text-gray-500">{formatDate(order.orderDate)}</td>
                                    <td className="px-6 py-4 font-bold text-black">{formatPrice(order.totalAmount)}</td>
                                    <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>{formatOrderStatus(order.status)}</span></td>
                                </tr>
                            ))}
                            {orders.length === 0 && <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">Henüz sipariş yok.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
