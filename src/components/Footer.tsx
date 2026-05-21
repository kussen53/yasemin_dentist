import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary text-neutral pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-neutral/10 pb-12">
          <div className="space-y-4">
            <Link href="/" className="flex flex-col mb-6">
              <span className="font-heading font-bold text-2xl text-neutral leading-none">
                Dr. Yasemin Ulusan Soyman
              </span>
              <span className="text-neutral/60 mt-1">Diş Kliniği</span>
            </Link>
            <p className="text-neutral/70 text-sm">
              Maltepe'de, size özel ve nazik yaklaşımla, sağlıklı gülüşler tasarlıyoruz. Modern teknoloji ve deneyimle yanınızdayız.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-neutral">Hızlı Bağlantılar</h4>
            <ul className="space-y-3">
              <li><Link href="#services" className="text-neutral/70 hover:text-highlight transition-colors">Hizmetlerimiz</Link></li>
              <li><Link href="#about" className="text-neutral/70 hover:text-highlight transition-colors">Hakkımızda</Link></li>
              <li><Link href="#process" className="text-neutral/70 hover:text-highlight transition-colors">Tedavi Süreci</Link></li>
              <li><Link href="#contact" className="text-neutral/70 hover:text-highlight transition-colors">İletişim</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-neutral">İletişim</h4>
            <address className="not-italic text-neutral/70 space-y-3 text-sm">
              <p>Cevizli, Tugay Yolu Cd. Piazza Konut No : 69 B</p>
              <p>34846 Maltepe/İstanbul</p>
              <p className="pt-2">
                <a href="tel:+902163706279" className="hover:text-highlight transition-colors">(0216) 370 62 79</a>
              </p>
              <p>
                <a href="mailto:info@yaseminulusansoyman.com" className="hover:text-highlight transition-colors">info@yaseminulusansoyman.com</a>
              </p>
            </address>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-neutral">Çalışma Saatleri</h4>
            <ul className="space-y-2 text-sm text-neutral/70">
              <li className="flex justify-between"><span>Pzt - Cts:</span> <span>10:30 - 17:00</span></li>
              <li className="flex justify-between"><span>Pazar:</span> <span>Kapalı</span></li>
            </ul>
            <div className="flex gap-4 mt-8">
              <a href="#" className="w-10 h-10 rounded-full bg-neutral/10 flex items-center justify-center hover:bg-highlight hover:text-secondary transition-all" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-neutral/10 flex items-center justify-center hover:bg-highlight hover:text-secondary transition-all" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-neutral/10 flex items-center justify-center hover:bg-highlight hover:text-secondary transition-all" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-neutral/50">
          <p>&copy; {new Date().getFullYear()} Dr. Yasemin Ulusan Soyman. Tüm hakları saklıdır.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-neutral transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-neutral transition-colors">Kullanım Koşulları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
