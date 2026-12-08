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
      } else {
        router.push(
          `/registration/confirmation?registrationId=${data.registrationId}&code=${encodeURIComponent(
            data.registrationCode
          )}&pendingPayment=true`
        );
      }
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  if (isFull) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-center">
        <p className="font-semibold text-zinc-900">Registrations Closed</p>
        <p className="mt-1 text-sm text-zinc-600">This event has reached its maximum capacity.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6">
      <h3 className="text-lg font-bold text-zinc-950">
        Register {feePaise === 0 ? '(Free)' : `(₹${(feePaise / 100).toFixed(0)})`}
      </h3>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase text-zinc-600">Full Name *</label>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase text-zinc-600">Email *</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-zinc-600">Roll Number *</label>
          <input
            type="text"
            required
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-zinc-600">Department *</label>
          <input
            type="text"
            required
            placeholder="e.g. CSE, ECE"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-zinc-600">Academic Year *</label>
          <select
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
          >
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-zinc-600">
            Phone {requirePhone ? '*' : '(Optional)'}
          </label>
          <input
            type="tel"
            required={requirePhone}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
          />
        </div>
      </div>

      {isTeamEvent && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-600">Team Name *</label>
            <input
              type="text"
              required
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-600">
              Team Size ({minTeamSize}-{maxTeamSize}) *
            </label>
            <input
              type="number"
              min={minTeamSize}
              max={maxTeamSize}
              required
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none"
            />
          </div>
        </div>
      )}

      {customFields.map((field) => (
        <div key={field.id}>
          <label className="block text-xs font-semibold uppercase text-zinc-600">
            {field.label} {field.is_required ? '*' : ''}
          </label>
          {field.field_type === 'select' && field.options ? (
            <select
              required={field.is_required}
              value={customValues[field.field_key] || ''}
              onChange={(e) =>
                setCustomValues((prev) => ({ ...prev, [field.field_key]: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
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
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            />
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-[#e85926] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d14d1e] disabled:opacity-50"
      >
        {loading ? 'Submitting...' : feePaise === 0 ? 'Complete Registration' : 'Proceed to Payment'}
      </button>
    </form>
  );
}
