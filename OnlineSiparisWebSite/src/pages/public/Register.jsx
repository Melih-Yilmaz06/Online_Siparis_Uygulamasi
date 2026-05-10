import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => { setFormData(prev => ({ ...prev, [e.target.name]: e.target.value })); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (Object.values(formData).some(v => !v)) { toast.error('Lütfen tüm alanları doldurun.'); return; }
        if (formData.password !== formData.confirmPassword) { toast.error('Şifreler eşleşmiyor!'); return; }
        try { setIsSubmitting(true); await register({ firstName: formData.firstName, lastName: formData.lastName, email: formData.email, password: formData.password }); toast.success('Kaydınız oluşturuldu! Hoş geldiniz.'); navigate('/'); }
        catch (error) { toast.error(error.response?.data?.message || 'Kayıt başarısız oldu.'); }
        finally { setIsSubmitting(false); }
    };

    const inputCls = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-colors";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                <div className="text-center mb-10">
                    <Link to="/" className="text-4xl font-extrabold text-black tracking-tight block mb-4">Atalay<span className="text-green-600">Manav</span>Market</Link>
                    <h2 className="text-2xl font-bold text-black">Yeni Hesap Oluştur</h2>
                    <p className="mt-2 text-sm text-gray-500">Hızlı alışveriş için bilgilerinizi eksiksiz doldurun.</p>
                </div>
                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Adınız</label><input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className={inputCls} placeholder="Örn: Ahmet" required /></div>
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Soyadınız</label><input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className={inputCls} placeholder="Örn: Yılmaz" required /></div>
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">E-posta</label><input type="email" name="email" value={formData.email} onChange={handleChange} className={inputCls} placeholder="ornek@mail.com" required /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Şifre</label><input type="password" name="password" value={formData.password} onChange={handleChange} className={inputCls} placeholder="En az 6 karakter" required /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Şifre (Tekrar)</label><input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className={inputCls} placeholder="Şifreyi doğrulayın" required /></div>
                    <button type="submit" disabled={isSubmitting} className={`w-full flex justify-center py-3.5 px-4 rounded-xl text-white font-bold text-lg transition-all shadow-md mt-4 ${isSubmitting ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 hover:shadow-lg'}`}>
                        {isSubmitting ? 'Kayıt Olunuyor...' : 'Avantajlar Dünyasına Katıl'}
                    </button>
                </form>
                <div className="mt-8 text-center border-t border-gray-100 pt-6">
                    <p className="text-sm text-gray-600">Zaten hesabınız var mı?{' '}<Link to="/login" className="font-bold text-green-600 hover:text-green-700">Giriş Yap</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
