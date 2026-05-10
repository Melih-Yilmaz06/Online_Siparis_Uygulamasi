import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) { toast.error('Lütfen tüm alanları doldurun'); return; }
        try { setIsSubmitting(true); await login(email, password); toast.success('Başarıyla giriş yaptınız!'); navigate('/'); }
        catch (error) { toast.error(error.response?.data?.message || 'Giriş başarısız oldu.'); }
        finally { setIsSubmitting(false); }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                <div className="text-center mb-10">
                    <Link to="/" className="text-4xl font-extrabold text-black tracking-tight block mb-4">
                        Atalay<span className="text-green-600">Manav</span>Market
                    </Link>
                    <h2 className="text-2xl font-bold text-black">Tekrar Hoş Geldiniz</h2>
                    <p className="mt-2 text-sm text-gray-500">Fırsatları kaçırmamak için hemen giriş yapın.</p>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">E-posta Adresiniz</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-colors" placeholder="ornek@mail.com" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Şifreniz</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-colors" placeholder="••••••••" required />
                        <div className="flex justify-end mt-2"><a href="#" className="text-sm text-green-600 hover:text-green-500">Şifremi Unuttum</a></div>
                    </div>
                    <button type="submit" disabled={isSubmitting} className={`w-full flex justify-center py-3.5 px-4 rounded-xl text-white font-bold text-lg transition-all shadow-md ${isSubmitting ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 hover:shadow-lg'}`}>
                        {isSubmitting ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                    </button>
                </form>
                <div className="mt-8 text-center border-t border-gray-100 pt-6">
                    <p className="text-sm text-gray-600">Hesabınız yok mu?{' '}<Link to="/register" className="font-bold text-green-600 hover:text-green-700">Hemen Kayıt Ol</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
