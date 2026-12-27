import PageHero from '@/components/ui/PageHero';
import ContactSection from '@/components/contact/ContactSection';
import OfficesSection from '@/components/contact/OfficesSection';
import { PAGE_IMAGES } from '@/lib/data';

export const metadata = {
  title: 'تماس با ما',
  description:
    'تماس با املاک شاهین؛ تلفن دفتر مرکزی، واتساپ، ایمیل، نشانی و ساعات کاری. فرم درخواست مشاوره‌ی رایگان را تکمیل کنید.',
  openGraph: {
    title: 'تماس با ما | املاک شاهین',
    description: 'برای مشاوره‌ی رایگان ملکی با کارشناسان شاهین تماس بگیرید.',
    type: 'website'
  }
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={PAGE_IMAGES.contact}
        title="تماس با املاک شاهین"
        description="سؤالی درباره‌ی خرید، فروش یا اجاره‌ی ملک دارید؟ فرم زیر را تکمیل کنید یا مستقیم با ما تماس بگیرید؛ مشاوره‌ی اولیه رایگان است."
        breadcrumb={[
          { label: 'خانه', href: '/' },
          { label: 'تماس با ما' }
        ]}
      />
      <ContactSection />
      <OfficesSection />
    </>
  );
}
