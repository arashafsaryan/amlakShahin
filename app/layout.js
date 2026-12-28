import { Vazirmatn } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BottomNav from '@/components/layout/BottomNav';
import ToastProvider from '@/components/ui/ToastProvider';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700', '800', '900'],
  variable: '--font-vazirmatn',
  display: 'swap'
});

export const metadata = {
  title: {
    default: 'املاک شاهین | SHAHIN REAL ESTATE',
    template: '%s | املاک شاهین'
  },
  description:
    'املاک شاهین؛ خرید، فروش و اجاره آپارتمان، ویلا، خانه مستقل، زمین و واحد تجاری با جستجوی هوشمند و مشاوره تخصصی.',
  applicationName: 'املاک شاهین',
  keywords: [
    'املاک شاهین',
    'خرید ملک',
    'فروش ملک',
    'اجاره آپارتمان',
    'ویلا',
    'مشاور املاک',
    'خرید خانه'
  ],
  openGraph: {
    title: 'املاک شاهین | SHAHIN REAL ESTATE',
    description: 'جستجوی هوشمند املاک، مشاوره تخصصی و املاک ویژه و جدید.',
    type: 'website',
    locale: 'fa_IR',
    siteName: 'املاک شاهین'
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#3c83e9'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>
        <ToastProvider>
          <a className="skip-link" href="#main">
            پرش به محتوای اصلی
          </a>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <BottomNav />
        </ToastProvider>
      </body>
    </html>
  );
}
