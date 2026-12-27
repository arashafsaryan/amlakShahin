import PropertyCard from './PropertyCard';
import Reveal from './Reveal';
import styles from './PropertyGrid.module.css';

export default function PropertyGrid({
  properties,
  reveal = false,
  delayStep = 0.06,
  view = 'grid'
}) {
  return (
    <div className={styles.cardsGrid}>
      {properties.map((property, index) =>
        reveal ? (
          <Reveal key={property.id} delay={index * delayStep} className={styles.cell}>
            <PropertyCard property={property} view={view} />
          </Reveal>
        ) : (
          <div key={property.id} className={styles.cell}>
            <PropertyCard property={property} view={view} />
          </div>
        )
      )}
    </div>
  );
}
