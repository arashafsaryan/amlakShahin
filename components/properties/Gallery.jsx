'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toFa } from '@/lib/format';
import { photo } from '@/lib/presentation';
import styles from './Gallery.module.css';

export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const count = images.length;

  function goTo(nextIndex) {
    if (count < 2) return;
    const normalized = ((nextIndex % count) + count) % count;
    if (normalized === index) return;
    setLoading(true);
    setIndex(normalized);
  }

  return (
    <div className={styles.gallery} role="group" aria-label="گالری تصاویر ملک">
      <div className={styles.gMain}>
        <Image
          key={index}
          src={photo(images[index])}
          alt={`تصویر ${toFa(index + 1)} از ${title}`}
          fill
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 760px"
          className={`${styles.gImg} ${loading ? styles.isLoading : ''}`}
          onLoad={() => setLoading(false)}
        />

        {count > 1 && (
          <>
            <button
              type="button"
              className={`${styles.gNav} ${styles.gPrev}`}
              onClick={() => goTo(index - 1)}
              aria-label="تصویر قبلی"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${styles.gNav} ${styles.gNext}`}
              onClick={() => goTo(index + 1)}
              aria-label="تصویر بعدی"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          </>
        )}

        <span className={styles.gCounter} aria-live="polite">
          تصویر {toFa(index + 1)} از {toFa(count)}
        </span>
      </div>

      {count > 1 && (
        <div className={styles.gThumbs}>
          {images.map((image, imageIndex) => (
            <button
              key={`${image}-${imageIndex}`}
              type="button"
              className={`${styles.gThumb} ${imageIndex === index ? styles.active : ''}`}
              onClick={() => goTo(imageIndex)}
              aria-label={`نمایش تصویر ${toFa(imageIndex + 1)}`}
              aria-pressed={imageIndex === index}
            >
              <Image src={photo(image)} alt="" fill sizes="90px" className={styles.thumbImg} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
