import PageHero from '@/components/ui/PageHero';
import PropertiesExplorer from '@/components/properties/PropertiesExplorer';
import { PAGE_IMAGES, PROPERTIES } from '@/lib/data';
import { filtersFromSearchParams } from '@/lib/filters';
import { toFa } from '@/lib/format';

export const metadata = {
  title: 'جستجوی املاک',
  description:
    'جستجوی هوشمند املاک شاهین؛ فیلتر املاک فروش و اجاره بر اساس شهر، منطقه، محله، نوع ملک، متراژ، تعداد خواب و قیمت.',
  openGraph: {
    title: 'جستجوی املاک | املاک شاهین',
    description: 'خرید، فروش و اجاره‌ی آپارتمان، ویلا، خانه‌ی مستقل، زمین و واحد تجاری.',
    type: 'website'
  }
};

export default async function PropertiesPage({ searchParams }) {
  const resolvedParams = (await searchParams) || {};
  const initialFilters = filtersFromSearchParams(resolvedParams);

  return (
    <>
      <PageHero
        image={PAGE_IMAGES.properties}
        eyebrow="املاک شاهین"
        title="ملک مناسب خود را هوشمندانه پیدا کنید"
        description={`${toFa(PROPERTIES.length)} ملک فعال در شهرهای مختلف؛ با فیلترهای هوشمند و جستجوی زنده، دقیقاً همان چیزی را پیدا کنید که دنبالش هستید.`}
        breadcrumb={[
          { label: 'خانه', href: '/' },
          { label: 'املاک' }
        ]}
      />
      <PropertiesExplorer
        key={JSON.stringify(initialFilters)}
        initialFilters={initialFilters}
      />
    </>
  );
}
