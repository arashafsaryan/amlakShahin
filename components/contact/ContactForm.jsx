'use client';

import { useEffect, useRef, useState } from 'react';
import { CircleCheck, LoaderCircle, Send } from 'lucide-react';
import { CONTACT_SUBJECTS } from '@/lib/data';
import { toEn } from '@/lib/format';
import { useToast } from '@/hooks/useToast';
import styles from './ContactForm.module.css';

const EMPTY_FORM = {
  name: '',
  phone: '',
  subject: CONTACT_SUBJECTS[0],
  message: ''
};

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [success, setSuccess] = useState(false);
  const timerRef = useRef(null);
  const showToast = useToast();

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function updateField(field, value) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => (previous[field] ? { ...previous, [field]: '' } : previous));
    if (success) setSuccess(false);
  }

  function validate() {
    const nextErrors = {};
    if (values.name.trim().length < 3) {
      nextErrors.name = 'نام و نام خانوادگی را کامل وارد کنید.';
    }

    let phone = toEn(values.phone).replace(/[\s-]/g, '');
    phone = phone.replace(/^\+?98/, '0');
    if (!/^09\d{9}$/.test(phone)) {
      nextErrors.phone = 'شماره موبایل معتبر وارد کنید؛ مثلاً ۰۹۱۲۱۲۳۴۵۶۷.';
    }

    if (!values.subject) {
      nextErrors.subject = 'موضوع درخواست را انتخاب کنید.';
    }

    if (values.message.trim().length < 10) {
      nextErrors.message = 'توضیحات را حداقل در ۱۰ کاراکتر بنویسید.';
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('sending');
    setSuccess(false);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setSuccess(true);
      setValues(EMPTY_FORM);
      showToast('پیام شما ثبت شد. به‌زودی با شما تماس می‌گیریم.');
    }, 650);
  }

  const sending = status === 'sending';

  return (
    <section className={styles.panel} aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className={styles.panelTitle}>
        فرم درخواست مشاوره
      </h2>
      <p className={styles.panelSub}>
        فرم زیر را تکمیل کنید؛ کارشناسان ما در اولین فرصت با شما تماس می‌گیرند.
      </p>

      <div className="form-success" role="status" hidden={!success}>
        <CircleCheck size={18} aria-hidden="true" />
        پیام شما با موفقیت ثبت شد. کارشناسان ما به‌زودی با شما تماس می‌گیرند.
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className={styles.formRow}>
          <div className={`field ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="contact-name">نام و نام خانوادگی</label>
            <input
              id="contact-name"
              type="text"
              className="input"
              placeholder="مثلاً سارا احمدی"
              autoComplete="name"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
            <span className="err" id="contact-name-error">
              {errors.name}
            </span>
          </div>

          <div className={`field ${errors.phone ? 'has-error' : ''}`}>
            <label htmlFor="contact-phone">شماره موبایل</label>
            <input
              id="contact-phone"
              type="tel"
              inputMode="tel"
              className={`input ${styles.ltr}`}
              placeholder="۰۹۱۲۱۲۳۴۵۶۷"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            />
            <span className="err" id="contact-phone-error">
              {errors.phone}
            </span>
          </div>
        </div>

        <div className={`field ${errors.subject ? 'has-error' : ''}`}>
          <label htmlFor="contact-subject">موضوع درخواست</label>
          <select
            id="contact-subject"
            className="select"
            value={values.subject}
            onChange={(event) => updateField('subject', event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          >
            {CONTACT_SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
          <span className="err" id="contact-subject-error">
            {errors.subject}
          </span>
        </div>

        <div className={`field ${errors.message ? 'has-error' : ''}`}>
          <label htmlFor="contact-message">توضیحات درخواست</label>
          <textarea
            id="contact-message"
            className="textarea"
            placeholder="مثلاً به دنبال آپارتمانی دو خوابه در تهران، منطقه ۲، با بودجه‌ی حدود ۳ میلیارد تومان هستم."
            value={values.message}
            onChange={(event) => updateField('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
          />
          <span className="err" id="contact-message-error">
            {errors.message}
          </span>
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
          {sending ? (
            <>
              <LoaderCircle className={styles.spin} size={18} aria-hidden="true" />
              در حال ارسال...
            </>
          ) : (
            <>
              <Send size={18} aria-hidden="true" />
              ارسال درخواست مشاوره
            </>
          )}
        </button>

        <p className={styles.formNote}>
          اطلاعات تماس شما فقط برای پاسخ به همین درخواست استفاده می‌شود و در اختیار
          شخص دیگری قرار نمی‌گیرد.
        </p>
      </form>
    </section>
  );
}
