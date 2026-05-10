import { useState, useEffect, useMemo } from 'react';
import { formatPrice } from '../../utils/formatters';
import productService from '../../services/productService';
import toast from 'react-hot-toast';

const ProductManage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', stockQuantity: '', categoryId: '', imageBase64: '', unitType: 'ADET' });

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        try { const [prodRes, catRes] = await Promise.all([productService.getAllProducts(), productService.getCategories()]); setProducts(prodRes.data); setCategories(catRes.data); if (catRes.data.length > 0 && !newProduct.categoryId) setNewProduct(prev => ({ ...prev, categoryId: catRes.data[0].id })); }
        catch (error) { toast.error('Veriler yüklenirken hata.'); }
        finally { setLoading(false); }
    };

    const filteredProducts = useMemo(() => { if (!searchTerm.trim()) return products; const q = searchTerm.toLowerCase(); return products.filter(p => p.name.toLowerCase().includes(q) || p.id.toString().includes(q)); }, [products, searchTerm]);

    const handleImageUpload = (e) => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => { setNewProduct({ ...newProduct, imageBase64: reader.result.replace('data:', '').replace(/^.+,/, '') }); }; reader.readAsDataURL(file); } };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        if (!newProduct.name.trim()) return toast.error("Ürün adı boş olamaz.");
        try { const payload = { name: newProduct.name, description: newProduct.description, price: parseFloat(newProduct.price), stockQuantity: parseFloat(newProduct.stockQuantity), categoryId: parseInt(newProduct.categoryId), imageBase64: newProduct.imageBase64, unitType: newProduct.unitType }; const response = await productService.createProduct(payload); setProducts([response.data, ...products]); setIsModalOpen(false); toast.success("Ürün eklendi."); setNewProduct({ name: '', description: '', price: '', stockQuantity: '', categoryId: categories[0]?.id || '', imageBase64: '', unitType: 'ADET' }); }
        catch (error) { toast.error(error.response?.data?.message || "Ürün eklenirken hata."); }
    };

    const updateProductStock = async (id, val) => { if (val < 0) return; setProducts(products.map(p => p.id === id ? { ...p, stockQuantity: parseInt(val) || 0 } : p)); };
    const updateProductPrice = async (id, val) => { if (val < 0) return; setProducts(products.map(p => p.id === id ? { ...p, price: parseFloat(val) || 0 } : p)); };
    const saveStockPrice = async (product) => { try { await productService.updateStockPrice(product.id, { stockQuantity: product.stockQuantity, price: product.price }); } catch { toast.error("Güncelleme kaydedilemedi."); fetchData(); } };
    const handleDelete = async (id) => { if (window.confirm('Silmek istediğinize emin misiniz?')) { try { await productService.deleteProduct(id); setProducts(products.filter(p => p.id !== id)); toast.success("Ürün silindi."); } catch (error) { toast.error(error.response?.data?.message || "Hata."); } } };

    if (loading) return <div className="max-w-7xl mx-auto flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div><h1 className="text-3xl font-bold text-black">Ürün Yönetimi</h1><p className="text-gray-500 mt-1">Ürünleri görüntüle, düzenle ve yönet.</p></div>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center px-5 py-2.5 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition shadow-sm">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Yeni Ürün Ekle
                </button>
            </div>

            <div className="bg-white p-4 rounded-t-2xl border-b border-gray-100 flex gap-4 shadow-sm">
                <div className="relative flex-1"><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Ürün ID veya adı ile ara..." className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow" /><svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></div>
            </div>

            <div className="bg-white rounded-b-2xl shadow-sm border border-t-0 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full whitespace-nowrap">
                        <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase"><tr><th className="px-6 py-4 w-16">Görsel</th><th className="px-6 py-4">Ürün Adı & ID</th><th className="px-6 py-4">Kategori</th><th className="px-6 py-4">Fiyat (₺)</th><th className="px-6 py-4">Stok</th><th className="px-6 py-4 text-right">İşlemler</th></tr></thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4"><img src={product.imageBase64 ? `data:image/jpeg;base64,${product.imageBase64}` : (product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&q=80')} alt={product.name} className="w-12 h-12 rounded-lg object-cover bg-gray-100" /></td>
                                    <td className="px-6 py-4"><p className="font-bold text-black max-w-[200px] truncate">{product.name}</p><p className="text-xs text-gray-400 font-mono">#{product.id}</p></td>
                                    <td className="px-6 py-4 text-gray-500 font-medium">{product.categoryName}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center text-green-600 font-bold border border-gray-200 rounded-lg bg-gray-50 focus-within:ring-2 focus-within:ring-green-400 w-32 overflow-hidden transition-all">
                                            <span className="pl-3 text-gray-400">₺</span>
                                            <input type="number" min="0" step="0.01" value={product.price} onChange={(e) => updateProductPrice(product.id, e.target.value)} onBlur={() => saveStockPrice(product)} className="w-full bg-transparent border-none py-1.5 focus:ring-0 text-green-700 outline-none font-bold text-center" />
                                            <span className="pr-3 text-xs text-gray-400">/ {product.unitType === 'KG' ? 'kg' : 'ad'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4"><input type="number" min="0" value={product.stockQuantity} onChange={(e) => updateProductStock(product.id, e.target.value)} onBlur={() => saveStockPrice(product)} className={`w-24 border border-gray-200 rounded-lg py-1.5 px-3 font-semibold outline-none focus:ring-2 transition-all ${product.stockQuantity > 0 ? 'bg-green-50 text-green-700 focus:ring-green-300' : 'bg-red-50 text-red-700 focus:ring-red-300'}`} /></td>
                                    <td className="px-6 py-4 text-right"><button onClick={() => handleDelete(product.id)} className="text-gray-400 hover:text-red-600 bg-gray-50 hover:bg-red-50 p-2 rounded-lg transition-colors" title="Sil"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button></td>
                                </tr>
                            ))}
                            {filteredProducts.length === 0 && <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">Ürün bulunamadı.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-8 relative z-[70] max-h-[90vh] overflow-y-auto">
                        <h3 className="text-2xl font-bold text-black mb-6">Yeni Ürün Ekle</h3>
                        <form className="space-y-4" onSubmit={handleAddProduct}>
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">Ürün Adı</label><input type="text" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500" required /></div>
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label><textarea rows="3" value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"></textarea></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Fiyat (₺)</label><input type="number" min="0" step="0.01" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500" required /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Stok</label><input type="number" min="0" value={newProduct.stockQuantity} onChange={e => setNewProduct({ ...newProduct, stockQuantity: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500" required /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label><select value={newProduct.categoryId} onChange={e => setNewProduct({ ...newProduct, categoryId: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500">{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Birim</label><select value={newProduct.unitType} onChange={e => setNewProduct({ ...newProduct, unitType: e.target.value })} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"><option value="ADET">Adet</option><option value="KG">KG</option></select></div>
                            </div>
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">Görsel</label><input type="file" accept="image/*" onChange={handleImageUpload} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-green-500" /></div>
                            <div className="flex space-x-3 mt-8 pt-4 border-t border-gray-100">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition">İptal</button>
                                <button type="submit" className="flex-1 px-4 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 shadow-md transition">Kaydet</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductManage;
