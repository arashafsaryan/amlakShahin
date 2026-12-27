import PageHero from '@/components/ui/PageHero';
import AboutStory from '@/components/about/AboutStory';
import StatsBand from '@/components/home/StatsBand';
import AboutValues from '@/components/about/AboutValues';
import AboutTimeline from '@/components/about/AboutTimeline';
import Agents from '@/components/home/Agents';
import CtaBand from '@/components/home/CtaBand';
import { PAGE_IMAGES } from '@/lib/data';

export const metadata = {
  title: 'درباره ما',
  description:
    'با املاک شاهین آشنا شوید؛ بیش از ۱۲ سال تجربه در خرید، فروش و اجاره‌ی ملک، تیمی از مشاوران متخصص و تعهد به معامله‌ای شفاف و امن.',
  openGraph: {
    title: 'درباره ما | املاک شاهین',
    description: 'بیش از یک دهه تجربه در بازار ملک، در کنار خانه‌ی شما.',
    type: 'website'
  }
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={PAGE_IMAGES.about}
        title="درباره املاک شاهین"
        description="ما یک تیم از مشاوران متخصص املاک هستیم که باور داریم هر معامله‌ی ملکی باید با اعتماد، شفافیت و آرامش همراه باشد."
        breadcrumb={[
          { label: 'خانه', href: '/' },
          { label: 'درباره ما' }
        ]}
      />
      <AboutStory />
      <StatsBand />
      <AboutValues />
      <AboutTimeline />
      <Agents
        title="مشاوران شاهین را بشناسید"
        subtitle="هر ملک، مشاور اختصاصی خود را دارد؛ کسی که منطقه، قیمت‌ها و جزئیات ملک را به‌خوبی می‌شناسد."
        moreHref="/contact"
        moreLabel="تماس با ما"
        titleId="about-agents-title"
      />
      <CtaBand />
    </>
  );
}
