import Image from 'next/image';
import { MessageCircle, Phone } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { AGENTS } from '@/lib/data';
import { telLink, waLink } from '@/lib/format';
import { photo } from '@/lib/presentation';
import styles from './Agents.module.css';

export default function Agents({
  title = 'تیم مشاوران ما',
  subtitle = 'کارشناسان متخصص املاک، آماده‌ی پاسخگویی و مشاوره‌ی رایگان به شما هستند.',
  moreHref = '/contact',
  moreLabel = 'تماس با ما',
  titleId = 'agents-title'
}) {
  return (
    <section className={`section ${styles.agents}`} aria-labelledby={titleId}>
      <div className="container">
        <Reveal>
          <SectionHead
            title={title}
            subtitle={subtitle}
            moreHref={moreHref}
            moreLabel={moreLabel}
            titleId={titleId}
          />
        </Reveal>

        <div className={styles.agentsGrid}>
          {AGENTS.map((agent, index) => (
            <Reveal key={agent.id} delay={index * 0.05} className={styles.agentCell}>
              <article className={styles.agentItem}>
                <Image
                  src={photo(agent.img)}
                  alt={`${agent.name}، ${agent.role}`}
                  width={74}
                  height={74}
                  sizes="74px"
                />
                <h3>{agent.name}</h3>
                <p className={styles.agentRole}>{agent.role}</p>
                <div className={styles.agentLinks}>
                  <a
                    href={telLink(agent.phone)}
                    aria-label={`تماس تلفنی با ${agent.name}`}
                    title="تماس تلفنی"
                  >
                    <Phone size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={waLink(agent.phone, `سلام، برای مشاوره‌ی ملکی با ${agent.name} تماس می‌گیرم.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`گفتگو در واتساپ با ${agent.name}`}
                    title="گفتگو در واتساپ"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
