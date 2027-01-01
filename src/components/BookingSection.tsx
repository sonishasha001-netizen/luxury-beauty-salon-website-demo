import React, { memo, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, IMAGES, SERVICE_CATEGORIES } from '../data/salonData';

interface BookingSectionProps {
  preselectedService: string;
  onClearPreselected: () => void;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:30 PM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
  '6:30 PM',
];

export const BookingSection = memo(function BookingSection({
  preselectedService,
  onClearPreselected,
}: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || 'Haircut',
    date: '',
    time: '11:00 AM',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBooking, setSubmittedBooking] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedBooking(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
      onClearPreselected();
    }
  }, [preselectedService, onClearPreselected]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      next.phone = 'Please enter a phone number.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      next.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      next.service = 'Please choose a service.';
    }
    if (!form.date) {
      next.date = 'Please choose a preferred date.';
    }
    if (!form.time) {
      next.time = 'Please choose a preferred time.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmittedBooking({ ...form });
  };

  const handleFieldChange = (field: keyof BookingFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setForm({
      fullName: '',
      phone: '',
      email: '',
      service: 'Haircut',
      date: '',
      time: '11:00 AM',
      message: '',
    });
    setErrors({});
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const inputBase =
    'min-h-[48px] w-full rounded-[12px] border bg-[#1B080E]/72 px-4 text-[14.5px] text-[#F7E9E3] placeholder:text-[#E9D4C3]/50 transition-colors focus:border-[#D9919E] focus:outline-none focus:ring-2 focus:ring-[#D9919E]/25 dark:bg-[#14060A]/78';

  return (
    <section
      id="booking"
      className="theme-surface relative overflow-hidden bg-[#290F17] py-20 text-[#F7E9E3] dark:bg-[#19070D] md:py-28"
    >
      {/* Seamless full-bleed luxury makeup artist brushes & vanity photograph */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={IMAGES.bookingVanity}
          alt=""
          width={1400}
          height={933}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          className="h-full w-full object-cover object-center lg:object-[40%_56%]"
        />
        {/* Single combined gradient layer (Day Mode): top/bottom edge fade, warm rose-gold radial glow, left-to-right burgundy tint */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage: [
              'linear-gradient(to bottom, rgba(36,11,18,0.48) 0%, transparent 50%, rgba(32,6,11,0.78) 100%)',
              'radial-gradient(ellipse 58% 58% at 44% 60%, rgba(217,145,158,0.22), rgba(200,121,134,0.06) 46%, transparent 76%)',
              'linear-gradient(to right, rgba(43,16,24,0.90) 0%, rgba(50,18,27,0.46) 50%, rgba(36,11,18,0.66) 100%)',
            ].join(', '),
          }}
        />
        {/* Single combined gradient layer (Night Mode) */}
        <div
          className="hidden absolute inset-0 dark:block"
          style={{
            backgroundImage: [
              'linear-gradient(to bottom, rgba(22,5,11,0.58) 0%, transparent 50%, rgba(32,6,11,0.88) 100%)',
              'radial-gradient(ellipse 58% 58% at 44% 60%, rgba(217,145,158,0.22), rgba(200,121,134,0.06) 46%, transparent 76%)',
              'linear-gradient(to right, rgba(24,6,12,0.92) 0%, rgba(35,9,17,0.54) 50%, rgba(24,6,12,0.70) 100%)',
            ].join(', '),
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#EBC4C5]">
              <span>ONLINE BEAUTY SALON BOOKING</span>
              <span aria-hidden="true" className="text-[#D9919E]">✦</span>
            </p>
            <h2 className="font-display text-[clamp(2.6rem,4.8vw,4.2rem)] font-bold uppercase leading-[0.92] tracking-[-0.01em] text-[#FBF2EE]">
              YOUR NEXT LOOK
              <span className="block text-[#E5A0AE]">STARTS HERE.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#F2DFD6]/92">
              Reserve a tailored session across hair, bridal makeup, facial spa, brows, lashes, or nails. Select your preferred treatment and time to preview the appointment flow.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#E9D4C3]/28 pt-7 text-[13.5px]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5A0AE]">
                  Studio Hours
                </p>
                <p className="mt-1 text-[#FBF2EE]/95">{CONTACT_INFO.hoursPlaceholder}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5A0AE]">
                  Location
                </p>
                <p className="mt-1 text-[#FBF2EE]/95">{CONTACT_INFO.addressPlaceholder}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EBC4C5]">
                  Demo Notice
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#E9D4C3]/85">
                  This is a frontend preview booking form. Requests are validated and confirmed locally in your browser without sending data to a live salon or database.
                </p>
              </div>
            </div>
          </div>

          {/* Translucent dark burgundy surface (no backdrop-filter to preserve zero-jank native scrollbar dragging) */}
          <div className="rounded-[26px] border border-[#E9D4C3]/30 bg-[#2C1018]/86 p-7 text-[#F7E9E3] shadow-[0_28px_70px_rgba(0,0,0,0.46)] ring-1 ring-inset ring-[#E5A0AE]/18 dark:border-[#E9D4C3]/24 dark:bg-[#200A11]/88 sm:p-10 lg:col-span-7">
            {submittedBooking ? (
              <div className="panel-enter py-6" role="status" aria-live="polite">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#D9919E] text-[#240B12] shadow-[0_10px_24px_rgba(217,145,158,0.28)]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5A0AE]">
                  Demo Confirmation
                </p>
                <h3 className="font-display mt-2 text-3xl font-bold uppercase text-[#FBF2EE] sm:text-4xl">
                  Request Previewed for {submittedBooking.fullName}
                </h3>
                <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-[#E9D4C3]/88">
                  Your sample booking details were validated successfully. Because this site is a frontend demo, no appointment has been sent to a real salon or saved on a server.
                </p>

                <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-[#E9D4C3]/22 py-5 text-[14px] sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#E9D4C3]/70">Service</dt>
                    <dd className="mt-1 font-semibold text-[#FBF2EE]">{submittedBooking.service}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#E9D4C3]/70">Date &amp; Time</dt>
                    <dd className="mt-1 tabular-nums font-semibold text-[#FBF2EE]">
                      {submittedBooking.date} · {submittedBooking.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#E9D4C3]/70">Phone</dt>
                    <dd className="mt-1 tabular-nums text-[#FBF2EE]">{submittedBooking.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#E9D4C3]/70">Email</dt>
                    <dd className="mt-1 text-[#FBF2EE]">{submittedBooking.email}</dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <button type="button" onClick={handleReset} className="btn-rose">
                    BOOK ANOTHER DEMO SESSION
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1.5 block text-[12px] font-semibold tracking-[0.06em] text-[#F2DFD6]"
                    >
                      Full Name <span className="text-[#E5A0AE]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className={`${inputBase} ${
                        errors.fullName ? 'border-[#F2A6B3]' : 'border-[#E9D4C3]/26'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-[12px] font-medium text-[#F7B6C2]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-1.5 block text-[12px] font-semibold tracking-[0.06em] text-[#F2DFD6]"
                    >
                      Phone Number <span className="text-[#E5A0AE]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`${inputBase} ${
                        errors.phone ? 'border-[#F2A6B3]' : 'border-[#E9D4C3]/26'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12px] font-medium text-[#F7B6C2]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="mb-1.5 block text-[12px] font-semibold tracking-[0.06em] text-[#F2DFD6]"
                    >
                      Email Address <span className="text-[#E5A0AE]">*</span>
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className={`${inputBase} ${
                        errors.email ? 'border-[#F2A6B3]' : 'border-[#E9D4C3]/26'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[12px] font-medium text-[#F7B6C2]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="mb-1.5 block text-[12px] font-semibold tracking-[0.06em] text-[#F2DFD6]"
                    >
                      Select a Service <span className="text-[#E5A0AE]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      required
                      value={form.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      className={`${inputBase} [color-scheme:dark] ${
                        errors.service ? 'border-[#F2A6B3]' : 'border-[#E9D4C3]/26'
                      }`}
                    >
                      {SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category.id} label={category.title} className="bg-[#230B12] text-[#E5A0AE]">
                          {category.services.map((service) => (
                            <option key={service.id} value={service.name} className="bg-[#230B12] text-[#F7E9E3]">
                              {service.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-[12px] font-medium text-[#F7B6C2]">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-1.5 block text-[12px] font-semibold tracking-[0.06em] text-[#F2DFD6]"
                    >
                      Preferred Date <span className="text-[#E5A0AE]">*</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      min={todayIso}
                      value={form.date}
                      onChange={(e) => handleFieldChange('date', e.target.value)}
                      className={`${inputBase} [color-scheme:dark] ${
                        errors.date ? 'border-[#F2A6B3]' : 'border-[#E9D4C3]/26'
                      }`}
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-[12px] font-medium text-[#F7B6C2]">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="mb-1.5 block text-[12px] font-semibold tracking-[0.06em] text-[#F2DFD6]"
                    >
                      Preferred Time <span className="text-[#E5A0AE]">*</span>
                    </label>
                    <select
                      id="booking-time"
                      required
                      value={form.time}
                      onChange={(e) => handleFieldChange('time', e.target.value)}
                      className={`${inputBase} [color-scheme:dark] ${
                        errors.time ? 'border-[#F2A6B3]' : 'border-[#E9D4C3]/26'
                      }`}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#230B12] text-[#F7E9E3]">
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p className="mt-1.5 text-[12px] font-medium text-[#F7B6C2]">{errors.time}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="mb-1.5 block text-[12px] font-semibold tracking-[0.06em] text-[#F2DFD6]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Share your styling notes, bridal event date, or preferences..."
                    className="w-full rounded-[12px] border border-[#E9D4C3]/26 bg-[#1B080E]/72 px-4 py-3 text-[14.5px] text-[#F7E9E3] placeholder:text-[#E9D4C3]/50 transition-colors focus:border-[#D9919E] focus:outline-none focus:ring-2 focus:ring-[#D9919E]/25 dark:bg-[#14060A]/78"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <button type="submit" className="btn-rose group w-full sm:w-auto">
                    <span>BOOK YOUR APPOINTMENT</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <span className="text-[12px] text-[#E9D4C3]/82">
                    Fields marked <span className="text-[#E5A0AE]">*</span> are required
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});
