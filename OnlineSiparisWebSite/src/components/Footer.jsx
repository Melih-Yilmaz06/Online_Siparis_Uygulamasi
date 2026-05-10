const Footer = () => {
    return (
        <footer className="bg-black mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    <div className="col-span-1 md:col-span-1">
                        <h2 className="text-2xl font-extrabold text-white tracking-tight mb-4">
                            Atalay<span className="text-green-500">Manav</span>Market
                        </h2>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            En taze meyve, sebze ve temel ihtiyaçlarınız dakikalar içinde kapınızda. Kurumsal ve hızlı teslimat güvencesiyle.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Kurumsal</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">Hakkımızda</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">İnsan Kaynakları</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">İletişim</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Yardım</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">Sıkça Sorulan Sorular</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">İade ve İptal Koşulları</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">Kişisel Verilerin Korunması</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">İletişim</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center text-sm text-gray-400">
                                <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                0 506 027 01 32
                            </li>
                            <li className="flex items-center text-sm text-gray-400">
                                <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                gocerenis103@gmail.com
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500">&copy; 2026 AtalayManavMarket A.Ş. Tüm hakları saklıdır.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="https://www.instagram.com/atalay_mnv_sbz_myv?igsh=MTFmYnBzbmY2Z3phZQ==" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-green-400 cursor-pointer transition-colors">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
