import PageHero from '@/components/ui/PageHero';
import AboutStory from '@/components/about/AboutStory';
import StatsBand from '@/components/home/StatsBand';
import AboutValues from '@/components/about/AboutValues';
import AboutTimeline from '@/components/about/AboutTimeline';
import Faq from '@/components/home/Faq';
import CtaBand from '@/components/home/CtaBand';
import { PAGE_IMAGES } from '@/lib/data';

export const metadata = {
  title: 'درباره شاهین',
  description:
    'با شاهین، مشاور و کارشناس املاک آشنا شوید؛ بیش از ۱۲ سال تجربه در خرید، فروش و اجاره‌ی ملک و تعهد به معامله‌ای شفاف و امن.',
  openGraph: {
    title: 'درباره شاهین | املاک شاهین',
    description: 'بیش از یک دهه تجربه در بازار ملک، در کنار خانه‌ی شما.',
    type: 'website'
  }
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={PAGE_IMAGES.about}
        eyebrow="درباره شاهین"
        title="یک مشاور، تمام مسیر خانه‌ی شما"
        description="من شاهین هستم؛ باور دارم هر معامله‌ی ملکی باید با اعتماد، شفافیت و آرامش همراه باشد. از اولین تماس تا تحویل کلید یا انتقال سند، خودم کنار شما هستم."
        breadcrumb={[
          { label: 'خانه', href: '/' },
          { label: 'درباره شاهین' }
        ]}
      />
      <AboutStory />
      <StatsBand />
      <AboutValues />
      <AboutTimeline />
      <Faq
        eyebrow="سوال‌های رایج"
        title="سوالی درباره‌ی همکاری با من داری؟"
        subtitle="چند مورد از سوال‌هایی که بیشتر پرسیده می‌شود؛ اگر جواب سوالت این‌جا نبود، مستقیم بپرس."
      />
      <CtaBand />
    </>
  );
}
