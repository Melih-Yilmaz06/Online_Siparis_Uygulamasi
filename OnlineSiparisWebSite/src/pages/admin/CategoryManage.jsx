import { useState, useEffect } from 'react';
import productService from '../../services/productService';
import toast from 'react-hot-toast';

const CategoryManage = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCatName, setNewCatName] = useState('');

    useEffect(() => { fetchCategories(); }, []);

    const fetchCategories = async () => { try { const res = await productService.getCategories(); setCategories(res.data); } catch { toast.error('Kategoriler yüklenemedi.'); } finally { setLoading(false); } };

    const handleAddCategory = async () => {
        if (!newCatName.trim()) return;
        try { const res = await productService.createCategory({ name: newCatName.trim() }); setCategories([...categories, res.data]); setIsModalOpen(false); setNewCatName(''); toast.success('Kategori eklendi.'); }
        catch (error) { toast.error(error.response?.data?.message || 'Hata.'); }
    };

    const handleDelete = async (id) => { if (!window.confirm('Silmek istediğinize emin misiniz?')) return; try { await productService.deleteCategory(id); setCategories(categories.filter(c => c.id !== id)); toast.success('Kategori silindi.'); } catch (error) { toast.error(error.response?.data?.message || 'Hata.'); } };

    if (loading) return <div className="max-w-5xl mx-auto flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div><h1 className="text-3xl font-bold text-black">Kategori Yönetimi</h1><p className="text-gray-500 mt-1">Ürün kategorilerini yönetin.</p></div>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center px-5 py-2.5 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition"><svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Yeni Kategori Ekle</button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full whitespace-nowrap">
                    <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase"><tr><th className="px-6 py-4">ID</th><th className="px-6 py-4 w-full">Kategori Adı</th><th className="px-6 py-4 text-right">İşlemler</th></tr></thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {categories.map((c) => (
                            <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-400">#{c.id}</td>
                                <td className="px-6 py-4 font-bold text-black">{c.name}</td>
                                <td className="px-6 py-4 text-right"><button onClick={() => handleDelete(c.id)} className="text-gray-400 hover:text-red-600 bg-gray-50 hover:bg-red-50 px-3 py-1.5 rounded-lg font-semibold text-xs transition-colors">Sil</button></td>
                            </tr>
                        ))}
                        {categories.length === 0 && <tr><td colSpan="3" className="px-6 py-8 text-center text-gray-500">Hiç kategori yok.</td></tr>}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 relative z-[70]">
                        <h3 className="text-2xl font-bold text-black mb-6">Yeni Kategori Ekle</h3>
                        <div className="mb-6"><label className="block text-sm font-medium text-gray-700 mb-2">Kategori Adı</label><input type="text" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Örn: Meyve" autoFocus /></div>
                        <div className="flex space-x-3"><button onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition">İptal</button><button onClick={handleAddCategory} className="flex-1 px-4 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition">Kaydet</button></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryManage;
