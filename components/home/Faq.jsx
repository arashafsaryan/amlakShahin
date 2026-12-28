import { ChevronLeft, MessageCircle, Phone } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import { CONTACT, FAQ } from '@/lib/data';
import { telLink, toFa, waLink } from '@/lib/format';
import styles from './Faq.module.css';

export default function Faq({
  eyebrow = 'پرسش‌های پرتکرار',
  title = 'هر سوالی داری، همین‌جا جوابش را بگیر',
  subtitle = 'چند مورد از سوال‌هایی که بیشتر از من پرسیده می‌شود؛ اگر جواب سوالت نبود، مستقیم بپرس.',
  titleId = 'faq-title'
}) {
  return (
    <section className={`section ${styles.faq}`} aria-labelledby={titleId}>
      <div className="container">
        <Reveal>
          <SectionHead eyebrow={eyebrow} title={title} subtitle={subtitle} titleId={titleId} />
        </Reveal>

        <div className={styles.layout}>
          <Reveal className={styles.list}>
            {FAQ.map((item, index) => (
              <details key={item.q} className={styles.item} name="faq" open={index === 0}>
                <summary className={styles.summary}>
                  <span className={styles.q}>
                    <span className={styles.qNum}>{toFa(index + 1)}</span>
                    {item.q}
                  </span>
                  <span className={styles.chev} aria-hidden="true">
                    <ChevronLeft size={17} />
                  </span>
                </summary>
                <p className={styles.a}>{item.a}</p>
              </details>
            ))}
          </Reveal>

          <Reveal delay={0.1} className={styles.asideWrap}>
            <aside className={styles.helper}>
              <Bubbles tone="dark" count={3} className={styles.helperBubbles} />
              <span className={styles.helperTag}>هنوز سوال داری؟</span>
              <h3>مستقیم از خودم بپرس</h3>
              <p>
                اگر جواب سوالت را این‌جا پیدا نکردی، یک پیام واتساپ یا تماس کافی است؛ در
                سریع‌ترین زمان ممکن پاسخ می‌دهم.
              </p>
              <div className={styles.helperActions}>
                <a href={telLink(CONTACT.mobile)} className="btn btn-primary btn-block">
                  <Phone size={17} aria-hidden="true" />
                  تماس با شاهین
                </a>
                <a
                  href={waLink(CONTACT.mobile, 'سلام شاهین، یک سوال درباره‌ی املاک دارم.')}
                  className="btn btn-ghost btn-block"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  گفتگو در واتساپ
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
