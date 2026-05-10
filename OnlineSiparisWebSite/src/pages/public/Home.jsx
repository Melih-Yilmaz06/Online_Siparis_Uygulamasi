import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import productService from '../../services/productService';

const Home = () => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search') || '';

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('Tümü');
    const [sortBy, setSortBy] = useState('DEFAULT');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([productService.getAvailableProducts(), productService.getCategories()]);
                setProducts(prodRes.data); setCategories(catRes.data);
            } catch (error) { console.error('Veri yüklenirken hata:', error); }
            finally { setLoading(false); }
        };
        fetchData();
    }, []);

    const processedProducts = useMemo(() => {
        let result = [...products];
        if (activeCategory !== 'Tümü') result = result.filter(p => p.categoryName === activeCategory);
        if (searchQuery.trim() !== '') {
            const lq = searchQuery.toLowerCase();
            result = result.filter(p => p.name.toLowerCase().includes(lq) || p.categoryName.toLowerCase().includes(lq));
        }
        if (sortBy === 'PRICE_ASC') result.sort((a, b) => a.price - b.price);
        else if (sortBy === 'PRICE_DESC') result.sort((a, b) => b.price - a.price);
        return result;
    }, [products, activeCategory, searchQuery, sortBy]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col bg-white">
                <Navbar />
                <div className="flex-grow flex justify-center items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

                {searchQuery.trim() !== '' && (
                    <div className="bg-green-50 text-green-800 p-4 rounded-xl mb-6 flex items-center border border-green-100">
                        <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <span><strong>"{searchQuery}"</strong> araması için <strong>{processedProducts.length}</strong> sonuç bulundu.</span>
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-8">
                    <aside className="w-full lg:w-1/4">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 sticky top-28">
                            <h2 className="text-lg font-bold text-black mb-6 flex items-center">
                                <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                                Kategoriler
                            </h2>
                            <ul className="space-y-1 mt-4">
                                <li>
                                    <button onClick={() => setActiveCategory('Tümü')} className={`w-full text-left px-4 py-3 rounded-xl transition-all font-medium ${activeCategory === 'Tümü' ? 'bg-green-50 text-green-700 border border-green-200' : 'text-gray-600 hover:bg-gray-50 hover:text-black'}`}>
                                        Tüm Ürünler
                                    </button>
                                </li>
                                {categories.map(category => (
                                    <li key={category.id}>
                                        <button onClick={() => setActiveCategory(category.name)} className={`w-full text-left px-4 py-3 rounded-xl transition-all font-medium ${activeCategory === category.name ? 'bg-green-50 text-green-700 border border-green-200' : 'text-gray-600 hover:bg-gray-50 hover:text-black'}`}>
                                            {category.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>

                    <section className="w-full lg:w-3/4">
                        <div className="mb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <h2 className="text-2xl font-bold text-black">
                                {activeCategory} <span className="text-gray-400 text-lg font-normal">({processedProducts.length} Ürün)</span>
                            </h2>
                            <div className="flex items-center space-x-2">
                                <label className="text-sm text-gray-500 font-medium">Sırala:</label>
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-white border border-gray-200 text-gray-700 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-green-500 font-medium cursor-pointer">
                                    <option value="DEFAULT">Önerilen</option>
                                    <option value="PRICE_ASC">Fiyata Göre Artan</option>
                                    <option value="PRICE_DESC">Fiyata Göre Azalan</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {processedProducts.map(product => <ProductCard key={product.id} product={product} />)}
                        </div>

                        {processedProducts.length === 0 && (
                            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300 mt-4 flex flex-col items-center">
                                <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <h3 className="text-xl font-bold text-gray-800 mb-1">Eşleşen ürün bulamadık.</h3>
                                <p className="text-gray-500 max-w-sm">Filtreleri veya arama kelimesini değiştirerek tekrar deneyin.</p>
                                <button onClick={() => { setActiveCategory('Tümü'); setSortBy('DEFAULT'); }} className="mt-4 text-green-600 font-semibold hover:underline">Filtreleri Temizle</button>
                            </div>
                        )}
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
