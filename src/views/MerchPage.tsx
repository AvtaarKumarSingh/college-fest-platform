"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Expand,
  ShoppingBag,
  ExternalLink,
  Check,
  Sparkles,
} from "lucide-react";
import {
  REGULAR_FIT_PRODUCTS,
  OVERSIZED_PRODUCTS,
  REGULAR_SIZE_CHART,
  OVERSIZED_SIZE_CHART,
  ORDER_LINK,
  type MerchProduct,
} from "../data/festContent";
import {
  SectionHeading,
  Reveal,
  TiltCard,
  MainButton,
} from "../components/ui/Primitives";

import { Dialog } from "../components/ui/Dialog";

const SIZES = ["S", "M", "L", "XL", "XXL"] as const;

function SizeChartModal({
  isOpen,
  onClose,
  imageSrc,
  title,
}: {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
}) {
  return (
    <Dialog open={isOpen} onClose={onClose} title={title} className="p-5 sm:p-8">
      <h3 className="text-xl sm:text-2xl font-berlins mb-6 pr-12 text-white">{title}</h3>
      <div className="w-full flex items-center justify-center bg-white/5 rounded-xl p-3">
        <img decoding="async" loading="lazy" src={imageSrc} alt={title} className="max-h-[65dvh] w-auto max-w-full object-contain rounded-lg" />
      </div>
    </Dialog>
  );
}

function QuickOrderModal({
  product,
  initialSize,
  onClose,
}: {
  product: MerchProduct | null;
  initialSize: string;
  onClose: () => void;
}) {
  const [size, setSize] = useState(initialSize);
  const [qty, setQty] = useState(1);
  const [buyerName, setBuyerName] = useState("");
  const [rollOrPhone, setRollOrPhone] = useState("");
  const [reserved, setReserved] = useState(false);

  useEffect(() => {
    setSize(initialSize);
    setReserved(false);
  }, [product, initialSize]);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !rollOrPhone.trim()) {
      toast.error("Please enter your name and phone / roll number.");
      return;
    }
    setReserved(true);
    toast.success(`Reserved ${qty}x ${product?.name} (Size ${size})!`);
  };

  return (
    <Dialog open={!!product} onClose={onClose} title="Merchandise order" className="max-w-xl p-5 sm:p-8 font-inria">
      {product && <div className="space-y-6">
        <div className="flex items-center gap-4 pr-10">
          <img decoding="async" loading="lazy"
            src={product.image}
            alt={product.name}
            className="w-20 h-20 shrink-0 object-cover rounded-xl bg-white p-1"
          />
          <div>
            <span className="text-xs uppercase tracking-widest text-[#fb229e] font-bold">
              {product.fit}
            </span>
            <h3 className="text-xl font-berlins text-white">{product.name}</h3>
            <p className="text-[#4ADE80] font-berlins text-lg">{product.price}</p>
          </div>
        </div>

        {reserved ? (
          <div className="p-6 rounded-2xl bg-white/10 border border-white/20 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80] flex items-center justify-center mx-auto text-[#4ADE80]">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white">
              Pre-Order Slot Reserved!
            </h4>
            <p className="text-sm text-white/80">
              {qty} × {product.name} (Size <strong>{size}</strong>) — Total:{" "}
              <strong className="text-[#4ADE80]">₹{product.numericPrice * qty}/-</strong>.
              Complete final payment &amp; SAC pickup confirmation via the official form below:
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={ORDER_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#e7581f] to-[#fb229e] text-white font-bold text-sm"
              >
                <span>Official Google Order Form</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-white/25 text-white text-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleReserve} className="space-y-4">
            <div>
              <label htmlFor="merchpage-field-1" className="block text-xs uppercase tracking-wider text-white/70 mb-2">
                Select Size
              </label>
              <div className="flex gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`flex-1 py-2 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                      size === s
                        ? "bg-[#fb229e] border-white text-white"
                        : "bg-white/5 border-white/20 text-white/75 hover:border-white/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1.5">
                  Full Name *
                </label>
                <input id="merchpage-field-1"
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Enter your name"
                  className="input-field w-full px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="merchpage-field-2" className="block text-xs uppercase tracking-wider text-white/70 mb-1.5">
                  Quantity
                </label>
                <select id="merchpage-field-2"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="input-field w-full px-3.5 py-2.5 text-sm"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} Tee{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="merchpage-field-3" className="block text-xs uppercase tracking-wider text-white/70 mb-1.5">
                Phone / NITR Roll Number *
              </label>
              <input id="merchpage-field-3"
                type="text"
                value={rollOrPhone}
                onChange={(e) => setRollOrPhone(e.target.value)}
                placeholder="9876543210 or 123CS0001"
                className="input-field w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
              <div>
                <span className="text-xs text-white/60 block">Estimated Total</span>
                <span className="text-2xl font-berlins text-[#4ADE80]">
                  ₹{product.numericPrice * qty}/-
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={ORDER_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full border border-white/25 hover:border-white text-xs font-bold uppercase tracking-wider text-white/90"
                >
                  Google Form ↗
                </a>
                <MainButton type="submit" className="h-[46px] px-6 text-sm">
                  Reserve Drop
                </MainButton>
              </div>
            </div>
          </form>
        )}
      </div>}
    </Dialog>
  );
}

function MerchProductCard({
  product,
  onOrder,
}: {
  product: MerchProduct;
  onOrder: (product: MerchProduct, size: string) => void;
}) {
  const [selectedSize, setSelectedSize] = useState<string>("L");

  return (
    <TiltCard className="h-full">
      <div className="group relative w-full h-full bg-white/5 rounded-2xl overflow-hidden border border-white/15 hover:border-white/35 transition-all duration-300 hover:shadow-[0_0_40px_rgba(251,34,158,0.2)] flex flex-col">
        {/* Badge */}
        <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full text-[11px] font-inria font-bold uppercase tracking-wider bg-black/75 text-[#fffabe] border border-white/20 backdrop-blur-md">
          {product.badge}
        </span>

        {/* Crisp White Showcase Stage (Matches Original ignitia.in/merch) */}
        <div
          onClick={() => onOrder(product, selectedSize)}
          onKeyDown={(event) => { if (event.key === "Enter") onOrder(product, selectedSize); }}
          role="button" tabIndex={0} aria-label={`View ${product.name}`} data-cursor="open"
          className="w-full relative overflow-hidden flex items-center justify-center p-4 bg-white cursor-pointer"
        >
          <div className="relative w-full aspect-[16/9]">
            <img decoding="async" loading="lazy"
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Details & Size Pills */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 backdrop-blur-md bg-black/55 border-t border-white/10">
          <div className="text-center space-y-1.5">
            <h3 className="text-lg sm:text-xl font-berlins text-white">
              {product.name}
            </h3>
            <p className="text-xs sm:text-sm font-inria text-white/70">
              {product.description}
            </p>
            <p className="text-[#4ADE80] text-2xl font-berlins pt-1">
              {product.price}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-center gap-1.5">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`w-9 h-8 rounded-lg text-xs font-inria font-bold border transition-all cursor-pointer ${
                    selectedSize === s
                      ? "bg-[#fb229e] border-white text-white scale-105"
                      : "bg-white/5 border-white/15 text-white/75 hover:border-white/40"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOrder(product, selectedSize)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#e7581f] via-[#fb229e] to-[#9906be] text-white font-inria font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order ({selectedSize})</span>
              </button>

              <a
                href={ORDER_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Official Google Form"
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export default function MerchPage() {
  const [sizeModal, setSizeModal] = useState<{
    isOpen: boolean;
    image: string;
    title: string;
  }>({ isOpen: false, image: "", title: "" });

  const [orderModal, setOrderModal] = useState<{
    product: MerchProduct | null;
    size: string;
  }>({ product: null, size: "L" });

  return (
    <div className="relative w-full min-h-screen pt-32 pb-28 px-4 md:px-8">
      <div className="fixed inset-0 w-full h-full back-image -z-20" />
      <div className="fixed inset-0 w-full h-full bg-black/62 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_25%,black_85%)] -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-6 text-center">
          <SectionHeading title="Official Merchandise" />

          <div className="max-w-3xl mx-auto text-gray-200 text-lg sm:text-xl leading-relaxed">
            <p className="font-berlins">
              Inspired by this year&apos;s vibrant theme{" "}
              <span className="text-[#E74C3C] font-berkshire text-2xl sm:text-3xl px-1">
                Carnival of Colours
              </span>{" "}
              we bring you exclusive oversized and regular-fit T-shirts.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-inria uppercase tracking-widest text-[#fffabe]">
            <Sparkles className="w-3.5 h-3.5 text-[#fb229e]" />
            <span>SAC Campus Pickup &amp; Pan-India Contingent Dispatch Available</span>
          </div>
        </div>

        {/* Regular Fit Collection */}
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-berlins uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Regular Fit Collection
            </h2>
            <button
              type="button"
              onClick={() =>
                setSizeModal({
                  isOpen: true,
                  image: REGULAR_SIZE_CHART,
                  title: "Regular Fit Size Chart",
                })
              }
              className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all cursor-pointer"
            >
              <Expand className="w-4 h-4 text-[#fffabe]" />
              <span className="text-sm font-inria font-semibold text-white">
                Regular Fit Size Chart
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {REGULAR_FIT_PRODUCTS.map((prod, idx) => (
              <Reveal key={prod.id} delay={idx * 0.1}>
                <MerchProductCard
                  product={prod}
                  onOrder={(p, s) => setOrderModal({ product: p, size: s })}
                />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Oversized Collection */}
        <section className="space-y-10 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-berlins uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Oversized Collection
            </h2>
            <button
              type="button"
              onClick={() =>
                setSizeModal({
                  isOpen: true,
                  image: OVERSIZED_SIZE_CHART,
                  title: "Oversized Fit Size Chart",
                })
              }
              className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all cursor-pointer"
            >
              <Expand className="w-4 h-4 text-[#fffabe]" />
              <span className="text-sm font-inria font-semibold text-white">
                Oversized Size Chart
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {OVERSIZED_PRODUCTS.map((prod, idx) => (
              <Reveal key={prod.id} delay={idx * 0.1}>
                <MerchProductCard
                  product={prod}
                  onOrder={(p, s) => setOrderModal({ product: p, size: s })}
                />
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <SizeChartModal
        isOpen={sizeModal.isOpen}
        onClose={() => setSizeModal((s) => ({ ...s, isOpen: false }))}
        imageSrc={sizeModal.image}
        title={sizeModal.title}
      />

      <QuickOrderModal
        product={orderModal.product}
        initialSize={orderModal.size}
        onClose={() => setOrderModal({ product: null, size: "L" })}
      />
    </div>
  );
}
