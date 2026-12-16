import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, ArrowUpRight, Send } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/content';
import { WhatsAppIcon } from './SocialIcons';
import {
  CONTACT_ROLES,
  buildWhatsAppInquiryUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type ContactRole,
  type SubmittedInquiry,
} from '../utils/contactValidation';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  phone: '',
  role: '',
  message: '',
};

function openExternalLink(url: string) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

function AnimatedCheckmark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M5 13l4.5 4.5L19 7.5"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedInquiries, setSubmittedInquiries] = useState<
    SubmittedInquiry[]
  >([]);
  const [activeConfirmation, setActiveConfirmation] =
    useState<SubmittedInquiry | null>(null);

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (activeConfirmation) {
      setActiveConfirmation(null);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const inquiryId = `VV-${Date.now().toString().slice(-6)}`;
    const whatsappUrl = buildWhatsAppInquiryUrl(
      {
        id: inquiryId,
        fullName: values.fullName,
        phone: values.phone,
        role: values.role,
        message: values.message,
      },
      CONTACT_DETAILS.whatsappNumber
    );

    const inquiry: SubmittedInquiry = {
      id: inquiryId,
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      role: values.role as ContactRole,
      message: values.message.trim(),
      submittedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      whatsappUrl,
    };

    setSubmittedInquiries((prev) => [inquiry, ...prev]);
    setActiveConfirmation(inquiry);
    setValues(INITIAL_VALUES);
    setErrors({});
    openExternalLink(whatsappUrl);
  };

  const isSubmitted = Boolean(activeConfirmation);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex h-full flex-col justify-between rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-6 sm:p-8"
    >
      <div>
        <h2 className="font-[Outfit] text-2xl font-bold tracking-tight text-[#421704]">
          Send Us an Inquiry
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#421704]/75">
          Whether you are a farmer looking for support, a veterinarian, or a
          supply partner, share your details below.
        </p>

        <div className="mt-6 space-y-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="contact-full-name"
              className="block text-sm font-semibold text-[#421704]"
            >
              Full Name <span className="text-[#B55317]">*</span>
            </label>
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g., Ramesh Kumar"
              value={values.fullName}
              onChange={(event) =>
                handleFieldChange('fullName', event.target.value)
              }
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? 'contact-full-name-error' : undefined
              }
              className={`mt-1.5 w-full rounded-lg border bg-[#FDFBF7] px-4 py-3 text-sm text-[#421704] placeholder:text-[#421704]/40 transition-colors ${
                errors.fullName
                  ? 'border-[#B55317]'
                  : 'border-[#421704]/15 hover:border-[#421704]/30 focus:border-[#B55317]'
              }`}
            />
            {errors.fullName && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                id="contact-full-name-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B55317]"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{errors.fullName}</span>
              </motion.p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-[#421704]"
            >
              Phone Number <span className="text-[#B55317]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g., +91 98765 43210"
              value={values.phone}
              onChange={(event) =>
                handleFieldChange('phone', event.target.value)
              }
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? 'contact-phone-error' : undefined
              }
              className={`mt-1.5 w-full rounded-lg border bg-[#FDFBF7] px-4 py-3 text-sm tabular-nums text-[#421704] placeholder:text-[#421704]/40 transition-colors ${
                errors.phone
                  ? 'border-[#B55317]'
                  : 'border-[#421704]/15 hover:border-[#421704]/30 focus:border-[#B55317]'
              }`}
            />
            {errors.phone && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                id="contact-phone-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B55317]"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{errors.phone}</span>
              </motion.p>
            )}
          </div>

          {/* Role Dropdown */}
          <div>
            <label
              htmlFor="contact-role"
              className="block text-sm font-semibold text-[#421704]"
            >
              Role <span className="text-[#B55317]">*</span>
            </label>
            <select
              id="contact-role"
              name="role"
              value={values.role}
              onChange={(event) =>
                handleFieldChange('role', event.target.value)
              }
              aria-invalid={Boolean(errors.role)}
              aria-describedby={errors.role ? 'contact-role-error' : undefined}
              className={`mt-1.5 w-full rounded-lg border bg-[#FDFBF7] px-4 py-3 text-sm text-[#421704] transition-colors ${
                errors.role
                  ? 'border-[#B55317]'
                  : 'border-[#421704]/15 hover:border-[#421704]/30 focus:border-[#B55317]'
              }`}
            >
              <option value="">Select your role</option>
              {CONTACT_ROLES.map((roleOption) => (
                <option key={roleOption} value={roleOption}>
                  {roleOption}
                </option>
              ))}
            </select>
            {errors.role && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                id="contact-role-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B55317]"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{errors.role}</span>
              </motion.p>
            )}
          </div>

          {/* Message / Inquiry */}
          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-[#421704]"
            >
              Message / Inquiry <span className="text-[#B55317]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Tell us about your livestock, poultry farm, veterinary question, or partnership interest..."
              value={values.message}
              onChange={(event) =>
                handleFieldChange('message', event.target.value)
              }
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'contact-message-error' : undefined
              }
              className={`mt-1.5 w-full resize-y rounded-lg border bg-[#FDFBF7] px-4 py-3 text-sm text-[#421704] placeholder:text-[#421704]/40 transition-colors ${
                errors.message
                  ? 'border-[#B55317]'
                  : 'border-[#421704]/15 hover:border-[#421704]/30 focus:border-[#B55317]'
              }`}
            />
            {errors.message && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                id="contact-message-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B55317]"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{errors.message}</span>
              </motion.p>
            )}
          </div>
        </div>
      </div>

      {/* Morphing Submit Button + Warm Confirmation Message */}
      <div className="mt-7 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-[#421704]/65">
            All fields marked with * are required. Submits via WhatsApp
            Messenger (+91 99667 74275).
          </p>

          <motion.button
            type="submit"
            layout
            whileHover={isSubmitted ? undefined : { scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`group inline-flex min-h-[48px] min-w-[184px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-bold transition-colors duration-200 ${
              isSubmitted
                ? 'bg-[#421704] text-[#F5B81A]'
                : 'bg-[#F5B81A] text-[#421704] hover:bg-[#E09F0D]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isSubmitted ? (
                <motion.span
                  key="submitted-state"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-2"
                >
                  <AnimatedCheckmark className="h-5 w-5 text-[#F5B81A]" />
                  <span>Inquiry Sent</span>
                </motion.span>
              ) : (
                <motion.span
                  key="idle-state"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-2"
                >
                  <Send
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>Submit Inquiry</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Warm Animated Confirmation Card */}
        <AnimatePresence>
          {activeConfirmation && (
            <motion.div
              key={activeConfirmation.id}
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              aria-live="polite"
              className="rounded-xl border border-[#F5B81A] bg-[#F5EFE6]/85 p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#421704] text-[#F5B81A]">
                    <AnimatedCheckmark className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[Outfit] text-base font-bold text-[#421704]">
                      Inquiry Ready on WhatsApp
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#421704]/80 sm:text-sm">
                      Thank you,{' '}
                      <span className="font-semibold text-[#421704]">
                        {activeConfirmation.fullName}
                      </span>{' '}
                      ({activeConfirmation.role}). Reference{' '}
                      <span className="font-semibold tabular-nums text-[#B55317]">
                        {activeConfirmation.id}
                      </span>{' '}
                      is ready to send to{' '}
                      <span className="font-semibold tabular-nums text-[#421704]">
                        {CONTACT_DETAILS.phoneDisplay}
                      </span>{' '}
                      on WhatsApp Messenger.
                    </p>
                    <div className="mt-3">
                      <a
                        href={activeConfirmation.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#25D366]/18 px-4 py-2 text-xs font-bold text-[#145A32] ring-1 ring-[#128C7E]/30 transition-colors hover:bg-[#25D366]/28 sm:text-sm"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveConfirmation(null)}
                  className="shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#B55317] transition-colors hover:bg-[#FFFFFF]"
                >
                  New Inquiry
                </button>
              </div>
              <p className="mt-3 border-t border-[#421704]/10 pt-2.5 text-xs font-medium tabular-nums text-[#421704]/65">
                {submittedInquiries.length}{' '}
                {submittedInquiries.length === 1
                  ? 'inquiry submitted'
                  : 'inquiries submitted'}{' '}
                in this session · Prepared at {activeConfirmation.submittedAt}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
