'use client';

import { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Camera, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

interface ScanResult {
  status: string;
  message: string;
  ticketNumber?: string;
  registrationCode?: string;
  teamName?: string;
}

export default function VolunteerScannerPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [eventId, setEventId] = useState('');
  const [manualToken, setManualToken] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [verifying, setVerifying] = useState(false);

  async function verifyToken(token: string) {
    if (!eventId) {
      setResult({ status: 'error', message: 'Please enter/select an Event ID first.' });
      return;
    }
    setVerifying(true);
    try {
      const res = await fetch('/api/scanner/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qrToken: token, eventId }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({ status: 'error', message: 'Network error. Cannot verify ticket offline.' });
    } finally {
      setVerifying(false);
    }
  }

  useEffect(() => {
    if (!scanning) return;
    let stream: MediaStream | null = null;
    let rafId = 0;

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' } })
      .then((s) => {
        stream = s;
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          videoRef.current.play();
        }

        const tick = () => {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const code = jsQR(imgData.data, imgData.width, imgData.height);
              if (code?.data) {
                setScanning(false);
                verifyToken(code.data);
                return;
              }
            }
          }
          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      })
      .catch(() => {
        setScanning(false);
        setResult({ status: 'error', message: 'Camera access denied or unavailable.' });
      });

    return () => {
      cancelAnimationFrame(rafId);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [scanning, eventId]);

  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-950">Volunteer QR Scanner</h1>
      <p className="mt-1 text-sm text-zinc-600">Online-first ticket verification & check-in.</p>

      <div className="mt-5 space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
        <div>
          <label className="block text-xs font-semibold uppercase text-zinc-600">Event ID (UUID)</label>
          <input
            type="text"
            placeholder="Paste assigned Event UUID"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>

        <button
          type="button"
          onClick={() => setScanning(!scanning)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white"
        >
          <Camera className="h-4 w-4" />
          {scanning ? 'Stop Camera' : 'Start Camera Scan'}
        </button>

        {scanning && (
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-black">
            <video ref={videoRef} className="w-full" muted playsInline />
            <canvas ref={canvasRef} className="hidden" />
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            verifyToken(manualToken);
          }}
          className="flex gap-2 pt-2"
        >
          <input
            type="text"
            placeholder="Or paste QR token manually"
            value={manualToken}
            onChange={(e) => setManualToken(e.target.value)}
            className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={verifying}
            className="rounded-lg bg-[#e85926] px-4 py-2 text-sm font-semibold text-white"
          >
            Verify
          </button>
        </form>
      </div>

      {result && (
        <div
          className={`mt-5 rounded-2xl border p-5 ${
            result.status === 'valid'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : result.status === 'already_used'
              ? 'border-amber-300 bg-amber-50 text-amber-900'
              : 'border-red-300 bg-red-50 text-red-900'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {result.status === 'valid' ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : result.status === 'already_used' ? (
              <AlertTriangle className="h-5 w-5" />
            ) : (
              <XCircle className="h-5 w-5" />
            )}
            <span className="uppercase">{result.status.replace('_', ' ')}</span>
          </div>
          <p className="mt-1 text-sm">{result.message}</p>
          {result.ticketNumber && (
            <p className="mt-2 text-xs font-semibold">Ticket: {result.ticketNumber}</p>
          )}
        </div>
      )}
    </div>
  );
}
