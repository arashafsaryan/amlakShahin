import PageHero from '@/components/ui/PageHero';
import ContactSection from '@/components/contact/ContactSection';
import OfficesSection from '@/components/contact/OfficesSection';
import Faq from '@/components/home/Faq';
import CtaBand from '@/components/home/CtaBand';
import { PAGE_IMAGES } from '@/lib/data';

export const metadata = {
  title: 'تماس با ما',
  description:
    'تماس با املاک شاهین؛ تلفن دفتر مرکزی، واتساپ، ایمیل، نشانی و ساعات کاری. فرم درخواست مشاوره‌ی رایگان را تکمیل کنید.',
  openGraph: {
    title: 'تماس با ما | املاک شاهین',
    description: 'برای مشاوره‌ی رایگان ملکی با شاهین تماس بگیرید.',
    type: 'website'
  }
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={PAGE_IMAGES.contact}
        eyebrow="با من در تماس باش"
        title="تماس با املاک شاهین"
        description="سوالی درباره‌ی خرید، فروش یا اجاره‌ی ملک دارید؟ فرم زیر را تکمیل کنید یا مستقیم با شاهین تماس بگیرید؛ مشاوره‌ی اولیه رایگان است."
        breadcrumb={[
          { label: 'خانه', href: '/' },
          { label: 'تماس با ما' }
        ]}
      />
      <ContactSection />
      <OfficesSection />
      <Faq
        eyebrow="پرسش‌های پرتکرار"
        title="قبل از تماس، شاید جوابت این‌جا باشد"
        subtitle="چند مورد از سوال‌هایی که بیشتر پرسیده می‌شود؛ اگر جواب سوالت نبود، فرم را پر کن یا زنگ بزن."
      />
      <CtaBand />
    </>
  );
}
