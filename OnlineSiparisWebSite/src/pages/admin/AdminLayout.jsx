import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminLayout = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">

            {/* Koyu Siyah Sidebar */}
            <aside className="w-64 bg-black text-white flex flex-col shadow-2xl z-20">
                <div className="h-20 flex items-center justify-center border-b border-gray-800">
                    <Link to="/admin" className="text-2xl font-extrabold tracking-tight text-white">
                        Atalay<span className="text-green-500">Admin</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                    <Link to="/admin" className={`flex items-center px-4 py-3 rounded-xl transition-colors ${isActive('/admin') ? 'bg-green-600 text-white' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}>
                        <svg className={`w-5 h-5 mr-3 ${isActive('/admin') ? 'text-white' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                        Dashboard
                    </Link>
                    <Link to="/admin/categories" className={`flex items-center px-4 py-3 rounded-xl transition-colors ${isActive('/admin/categories') ? 'bg-green-600 text-white' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}>
                        <svg className={`w-5 h-5 mr-3 ${isActive('/admin/categories') ? 'text-white' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        Kategori Yönetimi
                    </Link>
                    <Link to="/admin/products" className={`flex items-center px-4 py-3 rounded-xl transition-colors ${isActive('/admin/products') ? 'bg-green-600 text-white' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}>
                        <svg className={`w-5 h-5 mr-3 ${isActive('/admin/products') ? 'text-white' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                        Ürün Yönetimi
                    </Link>
                    <Link to="/admin/orders" className={`flex items-center px-4 py-3 rounded-xl transition-colors ${isActive('/admin/orders') ? 'bg-green-600 text-white' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}>
                        <svg className={`w-5 h-5 mr-3 ${isActive('/admin/orders') ? 'text-white' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                        Siparişler
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <Link to="/" className="flex items-center px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-gray-900 rounded-xl transition-colors">
                        <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Siteye Dön
                    </Link>
                </div>
            </aside>

            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <div className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
