import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  BadgeCheck,
  Bath,
  BedDouble,
  Car,
  Check,
  FileText,
  ListChecks,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Share2,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import MapPlaceholder from '@/components/ui/MapPlaceholder';
import SectionHead from '@/components/ui/SectionHead';
import PropertyGrid from '@/components/ui/PropertyGrid';
import Reveal from '@/components/ui/Reveal';
import Gallery from '@/components/properties/Gallery';
import ShareRow from '@/components/properties/ShareRow';
import { PROPERTIES, SHAHIN } from '@/lib/data';
import { faNum, formatPrice, telLink, toFa, waLink } from '@/lib/format';
import {
  badgeClass,
  getPropertyBadges,
  getSimilarProperties,
  photo,
  priceCaption
} from '@/lib/presentation';
import styles from './page.module.css';

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const property = PROPERTIES.find((item) => item.slug === slug);

  if (!property) {
    return { title: 'ملک پیدا نشد' };
  }

  return {
    title: property.title,
    description: property.description,
    openGraph: {
      title: `${property.title} | املاک شاهین`,
      description: property.description,
      type: 'website'
    }
  };
}

export default async function PropertyDetailPage({ params }) {
  const { slug } = await params;
  const property = PROPERTIES.find((item) => item.slug === slug);

  if (!property) notFound();

  const badges = getPropertyBadges(property);
  const similar = getSimilarProperties(PROPERTIES, property, 3);
  const waText = `سلام شاهین، درباره‌ی «${property.title}» در ${property.hood}، ${property.city} سؤال دارم.`;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${property.lat},${property.lng}`;

  const metaItems = [
    {
      label: 'اتاق خواب',
      value: property.rooms > 0 ? toFa(property.rooms) : 'ندارد',
      Icon: BedDouble
    },
    { label: 'متراژ', value: `${faNum(property.area)} متر`, Icon: Ruler },
    {
      label: 'سرویس بهداشتی',
      value: property.baths > 0 ? toFa(property.baths) : 'ندارد',
      Icon: Bath
    },
    {
      label: 'پارکینگ',
      value: property.parking > 0 ? toFa(property.parking) : 'ندارد',
      Icon: Car
    }
  ];

  const specs = [
    ['نوع ملک', property.type],
    ['نوع معامله', property.tx],
    ['شهر', property.city],
    ['منطقه', property.region],
    ['محله', property.hood],
    ['متراژ', `${faNum(property.area)} متر مربع`],
    ['اتاق خواب', property.rooms > 0 ? toFa(property.rooms) : 'ندارد'],
    ['سرویس بهداشتی', property.baths > 0 ? toFa(property.baths) : 'ندارد'],
    ['پارکینگ', property.parking > 0 ? toFa(property.parking) : 'ندارد'],
    ['سال ساخت', property.year > 0 ? toFa(property.year) : '—'],
    [
      'طبقه',
      property.floor > 0 ? `${toFa(property.floor)} از ${toFa(property.floors)}` : '—'
    ]
  ];

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumb
        items={[
          { label: 'خانه', href: '/' },
          { label: 'املاک', href: '/properties' },
          { label: property.title }
        ]}
      />

      <div className={styles.detailLayout}>
        <div className={styles.detailMain}>
          <Gallery images={property.images} title={property.title} />

          <section className={styles.detailHead} aria-labelledby="property-title">
            <div className={styles.detailInfo}>
              <div className={styles.detailBadges}>
                {badges.map((badge) => (
                  <span key={badge.label} className={badgeClass(badge.tone)}>
                    {badge.label}
                  </span>
                ))}
              </div>
              <h1 id="property-title" className={styles.detailTitle}>
                {property.title}
              </h1>
              <p className={styles.detailLoc}>
                <MapPin size={15} aria-hidden="true" />
                <span>{property.address}</span>
              </p>
            </div>

            <div className={styles.detailPrice}>
              <span className={styles.dpLabel}>{priceCaption(property.tx)}</span>
              <strong>{formatPrice(property.price)}</strong>
              <span className={styles.dpSub}>
                {property.tx === 'اجاره' ? 'رهن و اجاره با شرایط توافقی' : 'قیمت قابل مذاکره'}
              </span>
            </div>
          </section>

          <div className={styles.metaGrid}>
            {metaItems.map(({ label, value, Icon }) => (
              <div key={label} className={styles.metaItem}>
                <span className={styles.k}>
                  <Icon size={14} aria-hidden="true" />
                  {label}
                </span>
                <span className={styles.v}>{value}</span>
              </div>
            ))}
          </div>

          <section className={styles.panel} aria-labelledby="desc-title">
            <h2 id="desc-title" className={styles.panelTitle}>
              <FileText size={18} aria-hidden="true" />
              توضیحات ملک
            </h2>
            <p className={styles.prose}>{property.description}</p>
            <p className={styles.prose}>
              برای هماهنگی بازدید یا دریافت اطلاعات بیشتر درباره‌ی این ملک، مستقیم با شاهین
              تماس بگیرید. در تمام مراحل بازدید، مذاکره و تنظیم قرارداد همراه شما هستم.
            </p>
          </section>

          <section className={styles.panel} aria-labelledby="features-title">
            <h2 id="features-title" className={styles.panelTitle}>
              <Sparkles size={18} aria-hidden="true" />
              امکانات و ویژگی‌ها
            </h2>
            <div className={styles.chips}>
              {property.features.map((feature) => (
                <span key={feature} className="chip">
                  <Check size={15} aria-hidden="true" />
                  {feature}
                </span>
              ))}
            </div>
          </section>

          <section className={styles.panel} aria-labelledby="specs-title">
            <h2 id="specs-title" className={styles.panelTitle}>
              <ListChecks size={18} aria-hidden="true" />
              مشخصات کامل
            </h2>
            <dl className={styles.specList}>
              {specs.map(([label, value]) => (
                <div key={label} className={styles.specRow}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className={styles.detailSide} aria-label="اطلاعات مشاور و موقعیت ملک">
          <section
            className={`${styles.panel} ${styles.agentCard}`}
            aria-labelledby="agent-title"
          >
            <span className={styles.agentFrame}>
              <Image
                src={photo(SHAHIN.img)}
                alt={`${SHAHIN.name}، ${SHAHIN.role}`}
                width={84}
                height={84}
                sizes="84px"
              />
            </span>
            <h2 id="agent-title" className={styles.agentName}>
              {SHAHIN.name}
            </h2>
            <p className={styles.agentRole}>{SHAHIN.role}</p>

            <ul className={styles.agentTrust}>
              <li>
                <BadgeCheck size={14} aria-hidden="true" />
                پاسخگویی مستقیم
              </li>
              <li>
                <ShieldCheck size={14} aria-hidden="true" />
                قرارداد امن
              </li>
            </ul>

            <div className={styles.agentActions}>
              <a href={telLink(SHAHIN.phone)} className="btn btn-primary btn-block">
                <Phone size={18} aria-hidden="true" />
                تماس با شاهین
              </a>
              <a
                href={waLink(SHAHIN.phone, waText)}
                className="btn btn-ghost btn-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" />
                گفتگو در واتساپ
              </a>
            </div>
            <p className={styles.agentNote}>
              پاسخگویی در ساعات کاری؛ برای هماهنگی بازدید حضوری تماس بگیرید.
            </p>
          </section>

          <section className={styles.panel} aria-labelledby="share-title">
            <h2 id="share-title" className={styles.panelTitle}>
              <Share2 size={18} aria-hidden="true" />
              اشتراک‌گذاری این ملک
            </h2>
            <ShareRow title={property.title} />
          </section>

          <MapPlaceholder
            title={`${property.hood}، ${property.city}`}
            subtitle={`${property.address} — موقعیت تقریبی روی نقشه`}
            mapsHref={mapsHref}
          />
        </aside>
      </div>

      {similar.length > 0 && (
        <section className={styles.similar} aria-labelledby="similar-title">
          <Reveal>
            <SectionHead
              eyebrow="پیشنهاد مشابه"
              title="املاک مشابه"
              subtitle="گزینه‌های نزدیک به این ملک از نظر نوع، شهر و نوع معامله."
              moreHref="/properties"
              moreLabel="مشاهده همه املاک"
              titleId="similar-title"
            />
          </Reveal>
          <PropertyGrid properties={similar} reveal />
        </section>
      )}
    </div>
  );
}
