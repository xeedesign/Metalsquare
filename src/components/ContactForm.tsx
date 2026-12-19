import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

interface ContactFormProps {
  compact?: boolean;
  defaultSubject?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  product: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Valid Indian 10-digit mobile (optional +91 / 91) OR international 7-15 digits
const INDIAN_MOBILE_RE = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;
const INTL_PHONE_RE = /^\+\d{7,15}$/;
const ALLOWED_PHONE_CHARS_RE = /[^+\d\s\-()]/g;

function isValidPhone(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || /[^+\d\s\-()]/.test(trimmed)) return false;
  const compact = trimmed.replace(/[\s\-()]/g, '');
  if (INDIAN_MOBILE_RE.test(compact)) return true;
  if (INTL_PHONE_RE.test(compact)) return true;
  return false;
}

const INITIAL_VALUES = (defaultSubject: string): FormValues => ({
  name: '',
  email: '',
  phone: '',
  company: '',
  product: defaultSubject || 'Portable Cabins',
  message: '',
});

export const ContactForm: React.FC<ContactFormProps> = ({ compact = false, defaultSubject = '' }) => {
  const [values, setValues] = useState<FormValues>(() => INITIAL_VALUES(defaultSubject));
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!v.name.trim()) {
      next.name = 'This field is required.';
    } else if (v.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!v.email.trim()) {
      next.email = 'This field is required.';
    } else if (!EMAIL_RE.test(v.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!v.phone.trim()) {
      next.phone = 'This field is required.';
    } else if (!isValidPhone(v.phone)) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!v.message.trim()) {
      next.message = 'This field is required.';
    } else if (v.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, rawValue: string) => {
    const value = field === 'phone' ? rawValue.replace(ALLOWED_PHONE_CHARS_RE, '') : rawValue;
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (status !== 'idle') setStatus('idle');
    if (errors[field as keyof FormErrors]) {
      const rechecked = validate(updated);
      setErrors((prev) => ({ ...prev, [field]: rechecked[field as keyof FormErrors] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus('idle');
      return;
    }

    setSubmitting(true);
    setStatus('idle');

    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact-enquiry',
        'bot-field': botField,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        company: values.company.trim(),
        product: values.product,
        message: values.message.trim(),
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setStatus('success');
      setValues(INITIAL_VALUES(defaultSubject));
      setBotField('');
      setErrors({});
    } catch {
      // Preserve entered form data when submission fails
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      name="contact-enquiry"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
    >
      <input type="hidden" name="form-name" value="contact-enquiry" />
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ms-bot-field">
          Don&apos;t fill this out if you&apos;re human:
          <input
            id="ms-bot-field"
            name="bot-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
          />
        </label>
      </div>

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        <div>
          <label htmlFor="ms-name" className="mb-1.5 block text-sm font-medium text-[#06163A]">
            Full Name <span className="text-[#FF5E14]" aria-hidden="true">*</span>
          </label>
          <input
            id="ms-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'ms-name-err' : undefined}
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your Name"
            className={`w-full border px-4 py-3 text-sm text-[#020D26] outline-none transition-colors focus:border-[#FF5E14] ${
              errors.name ? 'border-red-600 bg-red-50/40' : 'border-[#D2D2D2] bg-white'
            }`}
          />
          {errors.name && (
            <p id="ms-name-err" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ms-email" className="mb-1.5 block text-sm font-medium text-[#06163A]">
            Email Address <span className="text-[#FF5E14]" aria-hidden="true">*</span>
          </label>
          <input
            id="ms-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'ms-email-err' : undefined}
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@company.com"
            className={`w-full border px-4 py-3 text-sm text-[#020D26] outline-none transition-colors focus:border-[#FF5E14] ${
              errors.email ? 'border-red-600 bg-red-50/40' : 'border-[#D2D2D2] bg-white'
            }`}
          />
          {errors.email && (
            <p id="ms-email-err" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ms-phone" className="mb-1.5 block text-sm font-medium text-[#06163A]">
            Phone Number <span className="text-[#FF5E14]" aria-hidden="true">*</span>
          </label>
          <input
            id="ms-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'ms-phone-err' : undefined}
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 9876543210"
            className={`w-full border px-4 py-3 text-sm text-[#020D26] outline-none transition-colors focus:border-[#FF5E14] ${
              errors.phone ? 'border-red-600 bg-red-50/40' : 'border-[#D2D2D2] bg-white'
            }`}
          />
          {errors.phone && (
            <p id="ms-phone-err" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ms-company" className="mb-1.5 block text-sm font-medium text-[#06163A]">
            Company Name
          </label>
          <input
            id="ms-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="Organization (optional)"
            className="w-full border border-[#D2D2D2] bg-white px-4 py-3 text-sm text-[#020D26] outline-none transition-colors focus:border-[#FF5E14]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="ms-product" className="mb-1.5 block text-sm font-medium text-[#06163A]">
          Product / Inquiry Type
        </label>
        <select
          id="ms-product"
          name="product"
          value={values.product}
          onChange={(e) => handleChange('product', e.target.value)}
          className="w-full cursor-pointer border border-[#D2D2D2] bg-white px-4 py-3 text-sm text-[#020D26] outline-none transition-colors focus:border-[#FF5E14]"
        >
          <option value="Portable Cabins">Portable Cabins</option>
          <option value="Container Cabins">Container Cabins</option>
          <option value="E-House / Containerised Substations">E-House / Containerised Substations</option>
          <option value="Prefab Bungalows">Prefab Bungalows</option>
          <option value="Onshore and Offshore Accommodation units">Onshore and Offshore Accommodation units</option>
          <option value="General Inquiry">General Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="ms-message" className="mb-1.5 block text-sm font-medium text-[#06163A]">
          Message / Requirements <span className="text-[#FF5E14]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="ms-message"
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'ms-message-err' : undefined}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Please share cabin size, quantity, delivery location, and requirements."
          className={`w-full border px-4 py-3 text-sm text-[#020D26] outline-none transition-colors focus:border-[#FF5E14] ${
            errors.message ? 'border-red-600 bg-red-50/40' : 'border-[#D2D2D2] bg-white'
          }`}
        />
        {errors.message && (
          <p id="ms-message-err" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      <p className="text-xs text-[#54595F]">
        Fields marked with <span className="text-[#FF5E14]">*</span> are required.
      </p>

      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className="inline-flex cursor-pointer items-center gap-2 bg-[#FF5E14] px-7 py-3.5 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#06163A] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Enquiry
          </>
        )}
      </button>

      {status === 'success' && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 border border-[#288B16]/40 bg-green-50 p-4 text-sm text-[#1c5f0f]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#288B16]" />
          <p>
            Thank you for your enquiry! Your message has been submitted successfully. Our team will get back to you shortly.
          </p>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          <p>Something went wrong while submitting your enquiry. Please try again.</p>
        </div>
      )}
    </form>
  );
};
