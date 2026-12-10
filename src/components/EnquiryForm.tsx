import { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';

interface EnquiryFormProps {
  defaultCategory?: string;
  heading?: string;
  description?: string;
}

interface FormState {
  name: string;
  email: string;
  organization: string;
  category: string;
  destination: string;
  message: string;
}

const CATEGORIES = [
  'Private Event Commission',
  'Brand Partnership',
  'Festival & Curatorial Enquiry',
  'Press & Editorial',
  'Artist & Performance Booking',
];

const DESTINATIONS = [
  'Lagos, Nigeria',
  'Accra, Ghana',
  'Dubai, UAE',
  'London, UK',
  'Other International Destination',
];

export function EnquiryForm({
  defaultCategory = 'Private Event Commission',
  heading = 'Initiate a Conversation',
  description = 'Share your architectural brief, preferred destination, and timeline. Our studio team responds directly to qualified commissions and cultural enquiries.',
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    organization: '',
    category: defaultCategory,
    destination: 'Lagos, Nigeria',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief overview (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({ ...form });
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border border-[#7228F5]/50 bg-[#22212D]/60 p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#D6C8FF]" aria-hidden="true" />
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D6C8FF]">
              Enquiry Prepared
            </p>
            <h3 className="font-display text-2xl font-bold text-[#F4F2F8]">
              Thank you, {submitted.name}
            </h3>
            <p className="text-sm leading-relaxed text-[#F4F2F8]/80">
              Your {submitted.category.toLowerCase()} brief for{' '}
              <span className="text-[#F4F2F8] font-medium">{submitted.destination}</span> has been formatted and validated for the KAVYRRA studio team.
            </p>
            <div className="rounded-sm border border-[#F4F2F8]/10 bg-[#09090D] p-4 text-xs text-[#D6C8FF]/80 space-y-1">
              <p>Reply Email: {submitted.email}</p>
              {submitted.organization && <p>Organization: {submitted.organization}</p>}
              <p>Note: As this is a portfolio demonstration website, no external email transmission occurs.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setForm({
                  name: '',
                  email: '',
                  organization: '',
                  category: defaultCategory,
                  destination: 'Lagos, Nigeria',
                  message: '',
                });
              }}
              className="mt-4 inline-flex min-h-[42px] items-center rounded-sm border border-[#F4F2F8]/20 px-4 py-2 text-xs font-semibold text-[#F4F2F8] transition-colors hover:border-[#D6C8FF]"
            >
              Submit Another Brief
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-[#F4F2F8]/12 bg-[#22212D]/40 p-6 sm:p-9 space-y-6"
    >
      <div>
        <h3 className="font-display text-2xl font-bold text-[#F4F2F8]">{heading}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#F4F2F8]/70">{description}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-medium text-[#D6C8FF] mb-2"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Adaora Nwosu"
            aria-invalid={Boolean(errors.name)}
            className="w-full min-h-[44px] rounded-sm border border-[#F4F2F8]/15 bg-[#09090D] px-3.5 py-2.5 text-sm text-[#F4F2F8] placeholder:text-[#F4F2F8]/35 focus:border-[#7228F5] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF593D]" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-medium text-[#D6C8FF] mb-2"
          >
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full min-h-[44px] rounded-sm border border-[#F4F2F8]/15 bg-[#09090D] px-3.5 py-2.5 text-sm text-[#F4F2F8] placeholder:text-[#F4F2F8]/35 focus:border-[#7228F5] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF593D]" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="enquiry-org"
            className="block text-xs font-medium text-[#D6C8FF] mb-2"
          >
            Brand or Organization
          </label>
          <input
            id="enquiry-org"
            type="text"
            value={form.organization}
            onChange={(e) => setForm((prev) => ({ ...prev, organization: e.target.value }))}
            placeholder="Optional"
            className="w-full min-h-[44px] rounded-sm border border-[#F4F2F8]/15 bg-[#09090D] px-3.5 py-2.5 text-sm text-[#F4F2F8] placeholder:text-[#F4F2F8]/35 focus:border-[#7228F5] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-category"
            className="block text-xs font-medium text-[#D6C8FF] mb-2"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-category"
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            className="w-full min-h-[44px] rounded-sm border border-[#F4F2F8]/15 bg-[#09090D] px-3 py-2.5 text-sm text-[#F4F2F8] focus:border-[#7228F5] focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-destination"
            className="block text-xs font-medium text-[#D6C8FF] mb-2"
          >
            Target City
          </label>
          <select
            id="enquiry-destination"
            value={form.destination}
            onChange={(e) => setForm((prev) => ({ ...prev, destination: e.target.value }))}
            className="w-full min-h-[44px] rounded-sm border border-[#F4F2F8]/15 bg-[#09090D] px-3 py-2.5 text-sm text-[#F4F2F8] focus:border-[#7228F5] focus:outline-none"
          >
            {DESTINATIONS.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-medium text-[#D6C8FF] mb-2"
        >
          Project Vision & Details *
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Outline the occasion, preferred venue aesthetic, approximate guest scale, or collaboration focus..."
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-sm border border-[#F4F2F8]/15 bg-[#09090D] p-3.5 text-sm text-[#F4F2F8] placeholder:text-[#F4F2F8]/35 focus:border-[#7228F5] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF593D]" role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#F4F2F8]/55">
          All fields marked * are required for validation.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#7228F5] px-6 py-3 text-sm font-semibold text-[#F4F2F8] whitespace-nowrap transition-colors hover:bg-[#8442f7] active:scale-[0.98]"
        >
          <span>Submit Enquiry</span>
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
