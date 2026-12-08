import { RazorpayCheckout } from '@/components/RazorpayCheckout';

export default function CheckoutPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center gap-6 px-6 py-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
        <p className="text-sm text-zinc-400">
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
    </main>
  );
}
