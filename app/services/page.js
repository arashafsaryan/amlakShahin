import PageHero from '@/components/ui/PageHero';
import ServiceDetails from '@/components/services/ServiceDetails';
import ServiceSteps from '@/components/services/ServiceSteps';
import CtaBand from '@/components/home/CtaBand';
import { PAGE_IMAGES } from '@/lib/data';

export const metadata = {
  title: 'خدمات تخصصی',
  description:
    'خدمات املاک شاهین: خرید و فروش ملک، اجاره و رهن، مشاوره‌ی سرمایه‌گذاری، کارشناسی و ارزش‌گذاری، مدیریت املاک و مشاوره‌ی حقوقی.',
  openGraph: {
    title: 'خدمات تخصصی | املاک شاهین',
    description: 'از پیدا کردن ملک تا امضای قرارداد، در تمام مراحل کنار شما هستیم.',
    type: 'website'
  }
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={PAGE_IMAGES.services}
        title="خدمات تخصصی املاک شاهین"
        description="از پیدا کردن ملک مناسب و ارزش‌گذاری دقیق تا مذاکره، تنظیم قرارداد و انتقال سند؛ تجربه‌ای مطمئن و شفاف در تمام مراحل معامله."
        breadcrumb={[
          { label: 'خانه', href: '/' },
          { label: 'خدمات' }
        ]}
      />
      <ServiceDetails />
      <ServiceSteps />
      <CtaBand />
    </>
  );
}
