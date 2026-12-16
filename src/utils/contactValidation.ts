export const CONTACT_ROLES = [
  'Farmer',
  'Veterinarian',
  'Supplier or Retailer',
  'Buyer or Seller',
  'Other',
] as const;

export type ContactRole = (typeof CONTACT_ROLES)[number];

export interface ContactFormValues {
  fullName: string;
  phone: string;
  role: ContactRole | '';
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  phone?: string;
  role?: string;
  message?: string;
}

export interface SubmittedInquiry {
  id: string;
  fullName: string;
  phone: string;
  role: ContactRole;
  message: string;
  submittedAt: string;
  whatsappUrl: string;
}

export function normalizePhoneDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function buildWhatsAppInquiryUrl(
  inquiry: {
    id?: string;
    fullName: string;
    phone: string;
    role: string;
    message: string;
  },
  recipientDigits = '919966774275'
): string {
  const cleanRecipient = recipientDigits.replace(/\D/g, '');
  const lines = [
    'Hello VillageVet India Team,',
    '',
    inquiry.id ? `New Inquiry (${inquiry.id})` : 'New Inquiry',
    `Name: ${inquiry.fullName.trim()}`,
    `Phone: ${inquiry.phone.trim()}`,
    `Role: ${inquiry.role.trim()}`,
    `Message: ${inquiry.message.trim()}`,
  ];

  return `https://wa.me/${cleanRecipient}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  const trimmedName = values.fullName.trim();
  const normalizedPhone = normalizePhoneDigits(values.phone.trim());
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!normalizedPhone) {
    errors.phone = 'Please enter your phone number so our team can reach you.';
  } else if (normalizedPhone.length < 10 || normalizedPhone.length > 10) {
    errors.phone =
      'Please enter a valid 10-digit Indian mobile number (with or without +91).';
  }

  if (!values.role || !CONTACT_ROLES.includes(values.role as ContactRole)) {
    errors.role = 'Please select your role in the livestock ecosystem.';
  }

  if (trimmedMessage.length < 10) {
    errors.message =
      'Please share a short message or inquiry (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
