const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function toFa(value) {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

export function toEn(value) {
  return String(value).replace(/[۰-۹]/g, (d) => FA_DIGITS.indexOf(d));
}

export function faNum(number) {
  return toFa(Math.round(Number(number)).toLocaleString('en-US')).replace(/,/g, '٬');
}

export function formatPrice(value) {
  const n = Number(value);
  if (n >= 1e9) {
    const v = n / 1e9;
    const s = v >= 10 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
    return `${toFa(s)} میلیارد تومان`;
  }
  if (n >= 1e6) {
    const v = n / 1e6;
    const s = v >= 10 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
    return `${toFa(s)} میلیون تومان`;
  }
  return `${faNum(n)} تومان`;
}

export function telLink(phone) {
  return `tel:+98${String(phone).replace(/^0/, '')}`;
}

export function waLink(phone, text) {
  return `https://wa.me/98${String(phone).replace(/^0/, '')}?text=${encodeURIComponent(
    text || 'سلام، درباره املاک شاهین سؤال دارم.'
  )}`;
}

export function norm(value) {
  return String(value)
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .trim();
}
