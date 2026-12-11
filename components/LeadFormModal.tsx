'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import UsPhoneInput, { isValidUsPhone, usNationalDigits } from '@/components/UsPhoneInput';
import { X } from 'lucide-react';
import { services } from '@/lib/data/services';
import SubmitConsentNotice from '@/components/SubmitConsentNotice';
import { CONSENT_VERSION } from '@/lib/consent';
import { antiSpamFields, markFormStarted } from '@/lib/leads/antiSpamFields';

const formSchema = z.object({
  name: z.string().trim().max(100).optional(),
  phone: z.string()
    .min(10, 'Please enter a valid phone number')
    .refine(isValidUsPhone, 'Please enter a complete 10-digit US phone number, area code first'),
  email: z.string().email('Please enter a valid email').or(z.literal('')).optional(),
  service: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function LeadFormModal({ isOpen, onClose, defaultService = '' }: LeadFormModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: defaultService,
    },
  });

  useEffect(() => {
    if (defaultService) {
      setValue('service', defaultService);
    }
  }, [defaultService, setValue]);

  // Fill-time stamp for lib/leads/spamCheck.ts: set each time the modal opens.
  useEffect(() => {
    if (isOpen) markFormStarted('website-url-modal');
  }, [isOpen]);

  const watchedData = watch();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const cleanedPhone = usNationalDigits(data.phone);
      const serviceName = data.service
        ? services.find(s => s.slug === data.service)?.title || data.service
        : '';

      const response = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name || '',
          phone: cleanedPhone,
          email: data.email || '',
          message: serviceName ? `Service: ${serviceName}` : '',
          service: data.service || '',
          // submitting under the consent notice is the consent (see lib/consent.ts)
          callConsent: true,
          consentVersion: CONSENT_VERSION,
          recaptchaToken: 'bypass',
          gaTracked: typeof window !== 'undefined' && !!(window as any).google_tag_manager?.['GTM-NFXZKDN6'],
          ...antiSpamFields('website-url-modal'),
        }),
      });

      if (response.ok) {
        const result = await response.json().catch(() => ({}));
        // c === 0: filtered as spam on the server, so no conversion is counted.
        if (result?.c !== 0 && typeof window !== 'undefined' && (window as any).dataLayer) {
          (window as any).dataLayer.push({
            event: 'lead_submitted',
            lead_data: {
              email: data.email || '',
              phone: cleanedPhone,
              service: data.service || '',
              source: 'Website - TopVolk Construction',
            },
          });
        }
        setSubmitStatus('success');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitStatus('idle');
    reset({ name: '', phone: '', email: '', service: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-4">
      {/* Column layout: header and the submit footer never scroll away, only the fields do,
          so "Get Free Estimate" is on screen without scrolling at any viewport height.
          z-[1000] keeps the modal above PromoTopBar (z-60), which covered the close button on short phones. */}
      <div
        className="relative w-full max-w-lg max-h-[calc(100vh-1.5rem)] flex flex-col overflow-hidden bg-white rounded-2xl shadow-2xl"
        style={{ maxHeight: 'calc(100dvh - 1.5rem)' }}
      >
        {/* Header */}
        <div className="flex-none bg-white border-b border-gray-200 px-5 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {submitStatus === 'success' ? 'Thank You!' : 'Get Your Free Estimate'}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        {submitStatus !== 'success' ? (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0">
            {/* Honeypot (lib/leads/spamCheck.ts): off-screen, skipped by keyboard and screen
               readers, left empty by people. Bots that fill every field get dropped. */}
            <div
              aria-hidden="true"
              style={{ position: 'absolute', left: '-10000px', top: 'auto', width: '1px', height: '1px', overflow: 'hidden' }}
            >
              <label htmlFor="website-url-modal">Website</label>
              <input type="text" id="website-url-modal" name="website_url" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
            {/* Fields (scroll only if the screen is too short); phone, the one required field, first */}
            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 pt-4 pb-3 space-y-3">
              <p className="text-gray-600 text-sm">
                Fill out the form and we&apos;ll call you back within 15 minutes
              </p>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                  Phone *
                </label>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <UsPhoneInput
                      {...field}
                      id="phone"
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                    />
                  )}
                />
                {errors.phone && (
                  <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Service */}
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-1">
                  Service <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <select
                  {...register('service')}
                  id="service"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                >
                  <option value="">Select a service...</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-red-600 text-xs mt-1">{errors.service.message}</p>
                )}
              </div>

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                  Your name <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  {...register('name')}
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                  placeholder="John Smith"
                />
                {errors.name && (
                  <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email (optional) */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                  Email <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  {...register('email')}
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Pinned footer: submit button, the consent notice directly under it (see lib/consent.ts) */}
            <div className="flex-none border-t border-gray-100 bg-white px-5 sm:px-6 pt-3 pb-4 space-y-2">
              {submitStatus === 'error' && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm">
                  Something went wrong. Please try again or call us directly at (206) 591-1096.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-white py-3.5 rounded-lg transition font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#F4B942' }}
              >
                {isSubmitting ? 'Submitting...' : 'Get Free Estimate'}
              </button>

              <SubmitConsentNotice />
            </div>
          </form>
        ) : (
          /* Success State */
          <div className="overflow-y-auto px-6 py-6">
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {watchedData.name ? `Thank You, ${watchedData.name}!` : 'Thank You!'}
              </h3>
              <p className="text-gray-600">
                We&apos;ll contact you shortly to discuss your project and schedule a visit.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full text-white py-4 rounded-lg transition font-semibold text-lg shadow-lg hover:shadow-xl"
                style={{ backgroundColor: '#204560' }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
