import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Bath, BedDouble, Car, MapPin, Ruler } from 'lucide-react';
import { faNum, formatPrice, toFa } from '@/lib/format';
import {
  badgeClass,
  getPropertyBadges,
  photo,
  priceCaption
} from '@/lib/presentation';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property, view = 'grid' }) {
  const href = `/properties/${property.slug}`;
  const badges = getPropertyBadges(property);
  const isList = view === 'list';

  return (
    <article className={`${styles.pCard} ${isList ? styles.isList : ''}`}>
      <Link href={href} className={styles.pMedia} aria-label={`مشاهده‌ی ${property.title}`}>
        <Image
          src={photo(property.images[0])}
          alt={`${property.title} در ${property.hood}، ${property.city}`}
          fill
          sizes={isList ? '(max-width: 559px) 100vw, 38vw' : '(max-width: 620px) 100vw, (max-width: 1024px) 50vw, 33vw'}
          className={styles.pImg}
        />
        <span className={styles.pShade} aria-hidden="true" />
        <span className={styles.pBadges}>
          {badges.map((badge) => (
            <span key={badge.label} className={badgeClass(badge.tone)}>
              {badge.label}
            </span>
          ))}
        </span>
        <span className={styles.pChip}>{property.type}</span>
      </Link>

      <div className={styles.pBody}>
        <div>
          <Link href={href} className={styles.pTitle}>
            {property.title}
          </Link>
          <div className={styles.pLoc}>
            <MapPin size={13} aria-hidden="true" />
            <span>
              {property.hood}، {property.city}
            </span>
          </div>
        </div>

        <ul className={styles.pMeta}>
          {property.rooms > 0 && (
            <li>
              <BedDouble size={14} aria-hidden="true" />
              <span>{toFa(property.rooms)} خواب</span>
            </li>
          )}
          <li>
            <Ruler size={14} aria-hidden="true" />
            <span>{faNum(property.area)} متر</span>
          </li>
          {property.baths > 0 && (
            <li>
              <Bath size={14} aria-hidden="true" />
              <span>{toFa(property.baths)} سرویس</span>
            </li>
          )}
          {property.parking > 0 && (
            <li>
              <Car size={14} aria-hidden="true" />
              <span>{toFa(property.parking)} پارکینگ</span>
            </li>
          )}
        </ul>

        <div className={styles.pFoot}>
          <div className={styles.pPrice}>
            {formatPrice(property.price)}
            <small>{priceCaption(property.tx)}</small>
          </div>
          <Link href={href} className={`btn btn-primary btn-sm ${styles.pBtn}`}>
            جزئیات
            <ArrowLeft size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
