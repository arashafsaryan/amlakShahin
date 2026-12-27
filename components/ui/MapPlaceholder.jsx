import { ExternalLink, MapPin } from 'lucide-react';
import styles from './MapPlaceholder.module.css';

export default function MapPlaceholder({
  title,
  subtitle,
  mapsHref,
  linkLabel = 'مشاهده روی نقشه'
}) {
  return (
    <div className={styles.mapPh}>
      <div className={styles.mapPin}>
        <MapPin size={20} aria-hidden="true" />
      </div>
      <div className={styles.mapInfo}>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>
      {mapsHref && (
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-ghost btn-sm ${styles.mapLink}`}
        >
          <ExternalLink size={15} aria-hidden="true" />
          {linkLabel}
        </a>
      )}
    </div>
  );
}
