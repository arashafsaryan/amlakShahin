import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <section className={`section ${styles.contact}`} aria-label="فرم و اطلاعات تماس">
      <div className="container">
        <div className={styles.layout}>
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
