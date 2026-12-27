import PageHeader from '@/components/ui/PageHeader';
import PropertiesExplorer from '@/components/properties/PropertiesExplorer';
import { PROPERTIES } from '@/lib/data';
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
      <PageHeader
        breadcrumb={[
          { label: 'خانه', href: '/' },
          { label: 'املاک' }
        ]}
        eyebrow="املاک شاهین"
        title="جستجوی املاک"
        subtitle={`${toFa(PROPERTIES.length)} ملک فعال در شهرهای مختلف؛ با فیلترهای هوشمند، ملک مناسب خود را سریع‌تر پیدا کنید.`}
      />
      <PropertiesExplorer
        key={JSON.stringify(initialFilters)}
        initialFilters={initialFilters}
      />
    </>
  );
}
