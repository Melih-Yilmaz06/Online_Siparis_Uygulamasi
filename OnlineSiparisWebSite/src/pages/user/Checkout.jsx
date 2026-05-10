import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatters';
import orderService from '../../services/orderService';
import toast from 'react-hot-toast';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import citiesData from '../../data/cities.json';

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('KAPIDA_NAKIT');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { cartItems, cartTotal, getOrderPayload, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => { if (cartItems.length === 0) { navigate('/'); toast.error('Sepetiniz boş!'); } }, [cartItems, navigate]);

    const deliveryFee = cartTotal > 200 ? 0 : 29.90;
    const grandTotal = cartTotal + deliveryFee;

    const validationSchema = Yup.object().shape({
        firstName: Yup.string().min(2, 'En az 2 karakter').matches(/^[A-Za-zğüşıöçĞÜŞİÖÇ\s]+$/, 'Sadece harf').required('Zorunlu'),
        lastName: Yup.string().min(2, 'En az 2 karakter').matches(/^[A-Za-zğüşıöçĞÜŞİÖÇ\s]+$/, 'Sadece harf').required('Zorunlu'),
        phone: Yup.string().required('Zorunlu'),
        city: Yup.string().required('Zorunlu'),
        district: Yup.string().required('Zorunlu'),
        fullAddress: Yup.string().min(10, 'Daha detaylı yazın').required('Zorunlu')
    });

    const formik = useFormik({
        initialValues: { firstName: '', lastName: '', phone: '', city: '', district: '', fullAddress: '' },
        validationSchema,
        onSubmit: async (values) => {
            try {
                setIsSubmitting(true);
                const orderPayload = { ...getOrderPayload(paymentMethod), totalAmount: grandTotal, shippingAddress: `${values.firstName} ${values.lastName} - ${values.city}, ${values.district}, ${values.fullAddress} - Tel: ${values.phone}` };
                await orderService.createOrder(orderPayload);
                toast.success('🎉 Siparişiniz alındı!'); clearCart(); navigate('/my-orders');
            } catch (error) { toast.error(error.response?.data?.message || 'Hata oluştu'); }
            finally { setIsSubmitting(false); }
        }
    });

    if (cartItems.length === 0) return null;

    const inputCls = (field) => `w-full bg-gray-50 border ${formik.touched[field] && formik.errors[field] ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 text-black`;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto py-8">
                <h1 className="text-3xl font-extrabold text-black mb-8 flex items-center">
                    <svg className="w-8 h-8 mr-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Siparişi Tamamla
                </h1>
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-2/3 space-y-6">
                        {/* Adres */}
                        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
                            <h2 className="text-xl font-bold text-black mb-6 border-b border-gray-100 pb-4">1. Teslimat Adresi</h2>
                            <form className="space-y-4" onSubmit={formik.handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Ad</label><input type="text" {...formik.getFieldProps('firstName')} className={inputCls('firstName')} placeholder="Adınız" />{formik.touched.firstName && formik.errors.firstName && <p className="text-red-500 text-xs mt-1 font-semibold">{formik.errors.firstName}</p>}</div>
                                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Soyad</label><input type="text" {...formik.getFieldProps('lastName')} className={inputCls('lastName')} placeholder="Soyadınız" />{formik.touched.lastName && formik.errors.lastName && <p className="text-red-500 text-xs mt-1 font-semibold">{formik.errors.lastName}</p>}</div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div><label className="block text-sm font-medium text-gray-700 mb-1">İl</label><select name="city" value={formik.values.city} onChange={(e) => { formik.setFieldValue('city', e.target.value); formik.setFieldValue('district', ''); formik.setFieldTouched('city', true); }} onBlur={formik.handleBlur} className={inputCls('city')}><option value="">İl Seçiniz</option>{Object.keys(citiesData).map(city => <option key={city} value={city}>{city}</option>)}</select>{formik.touched.city && formik.errors.city && <p className="text-red-500 text-xs mt-1 font-semibold">{formik.errors.city}</p>}</div>
                                    <div><label className="block text-sm font-medium text-gray-700 mb-1">İlçe</label><select name="district" value={formik.values.district} onChange={formik.handleChange} onBlur={formik.handleBlur} disabled={!formik.values.city} className={`${inputCls('district')} disabled:opacity-50`}><option value="">İlçe Seçiniz</option>{formik.values.city && citiesData[formik.values.city]?.map(d => <option key={d} value={d}>{d}</option>)}</select>{formik.touched.district && formik.errors.district && <p className="text-red-500 text-xs mt-1 font-semibold">{formik.errors.district}</p>}</div>
                                </div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Açık Adres</label><textarea {...formik.getFieldProps('fullAddress')} rows="3" className={inputCls('fullAddress')} placeholder="Mahalle, Sokak, Bina No..."></textarea>{formik.touched.fullAddress && formik.errors.fullAddress && <p className="text-red-500 text-xs mt-1 font-semibold">{formik.errors.fullAddress}</p>}</div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label><div className={`w-full bg-gray-50 border ${formik.touched.phone && formik.errors.phone ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-green-500 bg-white`}><PhoneInput international defaultCountry="TR" value={formik.values.phone} onChange={(val) => formik.setFieldValue('phone', val)} onBlur={() => formik.setFieldTouched('phone', true)} className="outline-none w-full bg-transparent border-none" /></div>{formik.touched.phone && formik.errors.phone && <p className="text-red-500 text-xs mt-1 font-semibold">{formik.errors.phone}</p>}</div>
                            </form>
                        </div>
                        {/* Ödeme */}
                        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
                            <h2 className="text-xl font-bold text-black mb-6 border-b border-gray-100 pb-4">2. Ödeme Yöntemi</h2>
                            <div className="space-y-4">
                                <label className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-colors ${paymentMethod === 'KAPIDA_NAKIT' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <input type="radio" value="KAPIDA_NAKIT" checked={paymentMethod === 'KAPIDA_NAKIT'} onChange={() => setPaymentMethod('KAPIDA_NAKIT')} className="h-5 w-5 text-green-600 focus:ring-green-500" />
                                    <div className="ml-4 flex items-center"><div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mr-3"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg></div><div><p className="font-bold text-black">Kapıda Nakit Ödeme</p><p className="text-sm text-gray-500">Para üstü sorunu yok.</p></div></div>
                                </label>
                                <label className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-colors ${paymentMethod === 'KAPIDA_POS' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <input type="radio" value="KAPIDA_POS" checked={paymentMethod === 'KAPIDA_POS'} onChange={() => setPaymentMethod('KAPIDA_POS')} className="h-5 w-5 text-green-600 focus:ring-green-500" />
                                    <div className="ml-4 flex items-center"><div className="w-10 h-10 bg-gray-100 text-gray-600 rounded-lg flex items-center justify-center mr-3"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg></div><div><p className="font-bold text-black">Kapıda Kart</p><p className="text-sm text-gray-500">Temassız POS ile güvenli ödeme.</p></div></div>
                                </label>
                            </div>
                        </div>
                    </div>
                    {/* Özet */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm sticky top-28">
                            <h2 className="text-xl font-bold text-black mb-6 border-b border-gray-100 pb-4">3. Sipariş Özeti</h2>
                            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                                {cartItems.map(item => (
                                    <div key={item.product.id} className="flex justify-between items-center text-sm border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                                        <div className="flex items-center flex-1 pr-4">
                                            <img src={item.product.imageBase64 ? `data:image/jpeg;base64,${item.product.imageBase64}` : (item.product.imageUrl || 'https://via.placeholder.com/150')} alt={item.product.name} className="w-10 h-10 object-contain rounded-lg border border-gray-100 mr-3" />
                                            <span className="font-bold text-green-600 mr-2">{item.quantity}x</span>
                                            <span className="text-gray-700 truncate font-semibold">{item.product.name}</span>
                                        </div>
                                        <span className="font-bold text-black">{formatPrice(item.product.price * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-100 pt-4 space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600"><span>Ara Toplam</span><span className="font-medium">{formatPrice(cartTotal)}</span></div>
                                <div className="flex justify-between text-gray-600"><span>Teslimat</span>{deliveryFee === 0 ? <span className="font-bold text-green-500">Ücretsiz</span> : <span className="font-medium">{formatPrice(deliveryFee)}</span>}</div>
                            </div>
                            <div className="border-t border-gray-200 pt-6 mb-8">
                                <div className="flex justify-between items-end"><span className="text-lg font-bold text-black">Ödenecek</span><span className="text-3xl font-extrabold text-green-600">{formatPrice(grandTotal)}</span></div>
                                {deliveryFee > 0 && <p className="text-xs text-center text-gray-500 mt-2">{formatPrice(200 - cartTotal)} TL daha ekleyin, kargo ücretsiz!</p>}
                            </div>
                            <button onClick={formik.submitForm} disabled={isSubmitting} className={`w-full flex items-center justify-center py-4 px-4 rounded-xl text-white font-bold text-lg transition-all shadow-lg ${isSubmitting ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 hover:shadow-xl'}`}>
                                {isSubmitting ? 'İletiliyor...' : 'Siparişi Onayla'}
                                {!isSubmitting && <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
