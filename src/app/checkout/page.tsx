import { RazorpayCheckout } from '@/components/RazorpayCheckout';

export default function CheckoutPage() {
  return (
    <main className="min-h-screen pt-28 pb-16 px-4">
      <div className="mx-auto flex max-w-md flex-col justify-center gap-6 rounded-2xl border border-white/15 bg-[#0d0914]/90 p-8 text-white shadow-2xl backdrop-blur-xl">
        <div className="space-y-2">
          <h1 className="font-calistoga text-3xl tracking-wide text-white">Checkout</h1>
          <p className="text-sm text-white/70">
            Test Razorpay Standard Web Checkout (₹500.00 INR).
          </p>
        </div>

        <RazorpayCheckout
          amountPaise={50000}
          currency="INR"
          name="Ignitia 2026"
          description="Event Pass (Test Transaction)"
          buttonText="Pay ₹500"
        />
      </div>
    </main>
  );
}
