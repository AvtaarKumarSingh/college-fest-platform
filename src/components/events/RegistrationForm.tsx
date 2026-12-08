'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface DynamicField {
  id: string;
  field_key: string;
  label: string;
  field_type: string;
  options: string[] | null;
  is_required: boolean;
}

interface RegistrationFormProps {
  eventId: string;
  feePaise: number;
  isTeamEvent: boolean;
  minTeamSize: number;
  maxTeamSize: number;
  requirePhone: boolean;
  customFields: DynamicField[];
  isFull: boolean;
}

export function RegistrationForm({
  eventId,
  feePaise,
  isTeamEvent,
  minTeamSize,
  maxTeamSize,
  requirePhone,
  customFields,
  isFull,
}: RegistrationFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [academicYear, setAcademicYear] = useState('1st Year');
  const [phone, setPhone] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teamSize, setTeamSize] = useState(minTeamSize);
  const [customValues, setCustomValues] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          fullName,
          email,
          rollNumber,
          department,
          academicYear,
          phone: phone || undefined,
          teamName: isTeamEvent ? teamName : undefined,
          teamSize: isTeamEvent ? teamSize : 1,
          customFields: customValues,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed');
        setLoading(false);
        return;
      }

      if (data.isFree) {
        router.push(
          `/registration/confirmation?registrationId=${data.registrationId}&code=${encodeURIComponent(
            data.registrationCode
          )}&ticket=${encodeURIComponent(data.ticketNumber || '')}`
        );
        return;
      }

      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!keyId) {
        setError('Razorpay public key is not configured.');
        setLoading(false);
        return;
      }

      if (!window.Razorpay) {
        setError('Razorpay SDK failed to load. Please refresh and try again.');
        setLoading(false);
        return;
      }

      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: feePaise,
          currency: data.currency || 'INR',
          receipt: data.registrationCode,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setError(orderData?.error || 'Could not create payment order.');
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.key_id || keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Ignitia 2026',
        description: `Event Registration (${data.registrationCode})`,
        order_id: orderData.order_id,
        prefill: {
          name: fullName,
          email,
          contact: phone || undefined,
        },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                registrationId: data.registrationId,
              }),
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified) {
              setError(verifyData?.error || 'Payment signature verification failed.');
              setLoading(false);
              return;
            }

            if (verifyData.pdfBase64 && verifyData.ticketNumber) {
              try {
                sessionStorage.setItem(
                  `ticket_pdf_${verifyData.ticketNumber}`,
                  JSON.stringify({
                    pdfBase64: verifyData.pdfBase64,
                    filename: verifyData.filename || `ticket-${verifyData.ticketNumber}.pdf`,
                  })
                );
              } catch {
                // Ignore storage quota errors
              }
            }

            window.location.assign(
              `/registration/confirmation?registrationId=${data.registrationId}&code=${encodeURIComponent(
                data.registrationCode
              )}&ticket=${encodeURIComponent(verifyData.ticketNumber || '')}`
            );
          } catch {
            setError('Failed to verify payment with server.');
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setError('Payment cancelled. You can try again.');
          },
        },
      });

      rzp.on('payment.failed', (response: { error?: { description?: string } }) => {
        setLoading(false);
        setError(response?.error?.description || 'Payment failed. Please try again.');
      });

      rzp.open();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  if (isFull) {
    return (
      <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center backdrop-blur-md">
        <p className="font-calistoga text-lg text-white">Registrations Closed</p>
        <p className="mt-1 text-sm text-white/70">This event has reached its maximum capacity.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <h3 className="font-calistoga text-xl text-white">
          Register Now
        </h3>
        <span className="rounded-full bg-[#fb229e]/20 border border-[#fb229e]/40 px-3 py-0.5 text-xs font-bold text-[#fb229e]">
          {feePaise === 0 ? 'Free' : `₹${(feePaise / 100).toFixed(0)}`}
        </span>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/15 px-3 py-2 text-sm text-red-200">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Full Name *</label>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Email *</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Roll Number *</label>
          <input
            type="text"
            required
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Department *</label>
          <input
            type="text"
            required
            placeholder="e.g. CSE, ECE"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Academic Year *</label>
          <select
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#1b0b2e] px-3.5 py-2.5 text-sm text-white focus:border-[#fb229e] focus:outline-none"
          >
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">
            Phone {requirePhone ? '*' : '(Optional)'}
          </label>
          <input
            type="tel"
            required={requirePhone}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
          />
        </div>
      </div>

      {isTeamEvent && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Team Name *</label>
            <input
              type="text"
              required
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">
              Team Size ({minTeamSize}-{maxTeamSize}) *
            </label>
            <input
              type="number"
              min={minTeamSize}
              max={maxTeamSize}
              required
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
            />
          </div>
        </div>
      )}

      {customFields.map((field) => (
        <div key={field.id}>
          <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">
            {field.label} {field.is_required ? '*' : ''}
          </label>
          {field.field_type === 'select' && field.options ? (
            <select
              required={field.is_required}
              value={customValues[field.field_key] || ''}
              onChange={(e) =>
                setCustomValues((prev) => ({ ...prev, [field.field_key]: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#1b0b2e] px-3.5 py-2.5 text-sm text-white focus:border-[#fb229e] focus:outline-none"
            >
              <option value="">Select...</option>
              {field.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.field_type === 'number' ? 'number' : 'text'}
              required={field.is_required}
              value={customValues[field.field_key] || ''}
              onChange={(e) =>
                setCustomValues((prev) => ({ ...prev, [field.field_key]: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
            />
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-[#fb229e] to-[#fd461d] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#fb229e]/25 transition hover:opacity-90 disabled:opacity-50"
      >
        {loading ? 'Submitting...' : feePaise === 0 ? 'Complete Registration' : 'Proceed to Payment'}
      </button>
    </form>
  );
}
