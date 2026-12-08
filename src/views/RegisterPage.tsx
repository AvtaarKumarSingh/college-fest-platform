"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import {
  Check,
  ShieldCheck,
  Upload,
  AlertTriangle,
  Copy,
  Sparkles,
  Home,
  RotateCcw,
  LogOut,
  BedDouble,
  Ticket,
  CreditCard,
} from "lucide-react";
import { INDIAN_COLLEGES } from "../data/festContent";
import { FOOTER_LINKS } from "../data/siteConfig";
import {
  useRegistrationState,
  type FestPassRecord,
} from "../contexts/AppContexts";
import {
  SectionHeading,
  MainButton,
  PaintButton,
  InstagramIcon,
  WhatsAppIcon,
} from "../components/ui/Primitives";
import { useSmoothScroll } from "../contexts/ScrollContext";

type Step = "auth" | "form" | "payment" | "complete";

function GoogleGIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path
        fill="#EA4335"
        d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
      />
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.2c-.2-.7-.4-1.4-.4-2.2s.2-1.5.4-2.2L1.6 7C.6 9 0 11.2 0 12s.6 3 1.6 4.9l3.7-2.7z"
      />
      <path
        fill="#34A853"
        d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 23 12 23z"
      />
    </svg>
  );
}

function StepProgress({ current }: { current: Step }) {
  const steps: { key: Step; label: string; num: number }[] = [
    { key: "auth", label: "Account", num: 1 },
    { key: "form", label: "Details", num: 2 },
    { key: "payment", label: "Checkout", num: 3 },
    { key: "complete", label: "QR Pass", num: 4 },
  ];
  const currentIdx = steps.findIndex((s) => s.key === current);

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10 max-w-2xl mx-auto">
      {steps.map((s, idx) => {
        const done = idx < currentIdx;
        const active = idx === currentIdx;
        return (
          <div key={s.key} className="flex items-center gap-2 sm:gap-4">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center font-berry text-sm sm:text-base transition-all ${
                  done || active
                    ? "step-indicator-active border-2 border-[#fb229e] text-white shadow-[0_0_18px_rgba(251,34,158,0.45)]"
                    : "step-indicator-inactive text-white/60"
                }`}
              >
                {done ? <Check className="w-4 h-4 text-[#4ADE80]" /> : s.num}
              </div>
              <span
                className={`text-[10px] sm:text-xs font-inria uppercase tracking-wider ${
                  active ? "text-[#fffabe] font-bold" : "text-white/60"
                }`}
              >
                {s.label}
              </span>
            </div>

            {idx < steps.length - 1 && (
              <div className="w-8 sm:w-16 md:w-24 h-[2px] bg-white/20 rounded-full overflow-hidden -mt-4">
                <div
                  className="h-full bg-gradient-to-r from-[#e7581f] to-[#fb229e] transition-all duration-500"
                  style={{ width: idx < currentIdx ? "100%" : "0%" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function RegisterPage() {
  const navigate = useRouter().push;
  const { scrollTo } = useSmoothScroll();
  const {
    userEmail,
    userName,
    signInDemoUser,
    passRecord,
    savePassRecord,
  } = useRegistrationState();

  const [step, setStep] = useState<Step>(() => {
    if (passRecord && passRecord.type === "NITRUTSAV") return "complete";
    if (userEmail) return "form";
    return "auth";
  });

  // Auth custom inputs
  const [authName, setAuthName] = useState(userName || "");
  const [authEmail, setAuthEmail] = useState(userEmail || "");

  // Form state
  const [isNitr, setIsNitr] = useState(false);
  const [phone, setPhone] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [institute, setInstitute] = useState("");
  const [university, setUniversity] = useState("");
  const [gender, setGender] = useState<"MALE" | "FEMALE">("MALE");
  const [wantsAccommodation, setWantsAccommodation] = useState(true);
  const [referralInput, setReferralInput] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [idPreviewName, setIdPreviewName] = useState<string>("college_id_2026.jpg");
  const [agreedTerms, setAgreedTerms] = useState(true);

  useEffect(() => {
    if (step === "complete" && !passRecord) setStep(userEmail ? "form" : "auth");
  }, [step, passRecord, userEmail]);

  const isBlacklisted =
    /\b(soa|siksha\s*o\s*anusandhan|iter)\b/i.test(institute) ||
    /\b(soa|siksha\s*o\s*anusandhan|iter)\b/i.test(university);

  const baseFee = isNitr ? 0 : wantsAccommodation ? 999 : 799;
  const finalAmount = Math.max(0, baseFee - (discountApplied && !isNitr ? 100 : 0));

  const handleGoogleQuickAuth = () => {
    const finalName = authName.trim() || "Ananya Patnaik";
    const finalMail = authEmail.trim() || "ananya.patnaik@gmail.com";
    signInDemoUser(finalName, finalMail);
    setAuthName(finalName);
    setAuthEmail(finalMail);
    toast.success(`Signed in as ${finalMail}`);
    setStep("form");
  };

  const handleToggleNitr = (checked: boolean) => {
    setIsNitr(checked);
    if (checked) {
      setInstitute("National Institute of Technology Rourkela");
      setUniversity("NIT Rourkela");
      setWantsAccommodation(false);
    } else {
      setInstitute("");
      setUniversity("");
      setWantsAccommodation(true);
    }
  };

  const handleApplyReferral = () => {
    const code = referralInput.trim().toUpperCase();
    if (!code) return;
    if (code === "NU2026" || code === "CARNIVAL" || code.startsWith("NU")) {
      setDiscountApplied(true);
      toast.success("Referral code verified! ₹100 Ambassador perk unlocked.");
    } else {
      toast.error("Invalid referral code. Try NU2026 or CARNIVAL.");
    }
  };

  const handleFormContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (isBlacklisted) {
      toast.error(
        "Registrations from blacklisted institutions (SOA / ITER) are strictly prohibited per fest policy."
      );
      return;
    }
    if (!authName.trim() || phone.replace(/\D/g, "").length < 10 || !rollNumber.trim() || !institute.trim()) {
      toast.error("Please complete Full Name, 10-digit Phone, Roll Number, and Institute.");
      return;
    }
    if (!agreedTerms) {
      toast.error("Please accept the Terms & Conditions and Code of Conduct.");
      return;
    }
    setStep("payment");
    scrollTo(0, true);
  };

  const handleCompletePayment = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const record: FestPassRecord = {
      passId: `NU26-${randomCode}`,
      type: "NITRUTSAV",
      name: authName.trim(),
      email: authEmail.trim(),
      phone,
      institute,
      rollNumber: rollNumber.toUpperCase(),
      isNitrStudent: isNitr,
      wantsAccommodation,
      amountPaid: finalAmount,
      referralCode: `NUCA-${randomCode}`,
      registeredAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    savePassRecord(record);
    toast.success("NITRUTSAV 2026 Digital Fest Pass Generated!");
    setStep("complete");
  };

  return (
    <div className="relative min-h-screen reg-bg-image pt-32 pb-28 px-4 sm:px-6 overflow-hidden">
      <div className="fixed inset-0 bg-black/65 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_20%,black_85%)]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeading title="Fest Registration" containerClassName="mb-10" />

        <StepProgress current={step} />

        <AnimatePresence mode="wait">
          {/* STEP 1: AUTH */}
          {step === "auth" && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="form-container p-6 sm:p-10 max-w-xl mx-auto text-center space-y-6 font-inria"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fb229e]/20 border border-[#fb229e]/40 text-[#fffabe] text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Step 1 • Verify Gmail Identity</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-calistoga text-white">
                Welcome to the Carnival of Colors
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Sign in with your Gmail account to register for NITRUTSAV 2026 competitions,
                workshops, accommodation, and evening Pro Shows.
              </p>

              <div className="text-left space-y-3 bg-black/30 p-4 rounded-2xl border border-white/10">
                <div>
                  <label htmlFor="registerpage-field-1" className="block text-xs uppercase tracking-wider text-white/70 mb-1">
                    Participant Full Name
                  </label>
                  <input id="registerpage-field-1"
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g. Ananya Patnaik"
                    className="input-field w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="registerpage-field-2" className="block text-xs uppercase tracking-wider text-white/70 mb-1">
                    Gmail Address
                  </label>
                  <input id="registerpage-field-2"
                    type="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="ananya.patnaik@gmail.com"
                    className="input-field w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleQuickAuth}
                className="w-full py-3.5 px-6 rounded-full bg-white hover:bg-gray-100 text-black font-bold text-base flex items-center justify-center gap-3 shadow-xl transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <GoogleGIcon />
                <span>Continue with Google</span>
              </button>

              <p className="text-xs text-white/60">
                Looking for Model United Nations?{" "}
                <Link
                  href="/register/mun"
                  className="text-[#fffabe] underline underline-offset-4 font-semibold"
                >
                  Register for NITRIMUN 2026 →
                </Link>
              </p>
            </motion.div>
          )}

          {/* STEP 2: PARTICIPANT FORM */}
          {step === "form" && (
            <motion.form
              key="form"
              onSubmit={handleFormContinue}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="form-container p-6 sm:p-10 space-y-6 font-inria"
            >
              {/* Signed-in banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15">
                <div className="text-sm text-white/80">
                  Signed in as <strong className="text-[#fffabe]">{authEmail}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("auth")}
                  className="text-xs text-white/65 hover:text-white underline cursor-pointer"
                >
                  Switch Account
                </button>
              </div>

              {/* NITR Student Toggle */}
              <div className="p-4 rounded-2xl bg-white/8 border border-white/20 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">
                    Are you a student of NIT Rourkela?
                  </h4>
                  <p className="text-xs text-white/70">
                    NITR students receive a complimentary ₹0 Fest Pass (valid institute ID required).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNitr(!isNitr)}
                  className={`w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${
                    isNitr ? "bg-[#4ADE80]" : "bg-white/25"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-white transition-transform ${
                      isNitr ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="registerpage-field-3" className="block text-sm font-semibold text-white mb-1.5">
                    Full Name <span className="asterisk-icon">*</span>
                  </label>
                  <input id="registerpage-field-3"
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="input-field w-full px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="registerpage-field-4" className="block text-sm font-semibold text-white mb-1.5">
                    Phone Number (WhatsApp) <span className="asterisk-icon">*</span>
                  </label>
                  <input id="registerpage-field-4"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="10-digit mobile number"
                    className="input-field w-full px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="registerpage-field-5" className="block text-sm font-semibold text-white mb-1.5">
                    College Roll Number <span className="asterisk-icon">*</span>
                  </label>
                  <input id="registerpage-field-5"
                    type="text"
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    placeholder={isNitr ? "e.g. 123CS0142" : "Enter college ID / roll no."}
                    className="input-field w-full px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="registerpage-field-6" className="block text-sm font-semibold text-white mb-1.5">
                    Gender <span className="asterisk-icon">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(["MALE", "FEMALE"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`py-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                          gender === g
                            ? "bg-[#fb229e]/40 border-white text-white"
                            : "bg-black/30 border-white/25 text-white/70"
                        }`}
                      >
                        {g === "MALE" ? "Male" : "Female"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-1.5">
                    Institute Name <span className="asterisk-icon">*</span>
                  </label>
                  <input id="registerpage-field-6"
                    type="text"
                    list="nu-colleges-list"
                    readOnly={isNitr}
                    value={institute}
                    onChange={(e) => setInstitute(e.target.value)}
                    placeholder="Type or select your college"
                    className="input-field w-full px-4 py-3 text-sm"
                  />
                  <datalist id="nu-colleges-list">
                    {INDIAN_COLLEGES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label htmlFor="registerpage-field-7" className="block text-sm font-semibold text-white mb-1.5">
                    University Name <span className="asterisk-icon">*</span>
                  </label>
                  <input id="registerpage-field-7"
                    type="text"
                    readOnly={isNitr}
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    placeholder="e.g. BPUT / Autonomous / Deemed"
                    className="input-field w-full px-4 py-3 text-sm"
                  />
                </div>
              </div>

              {isBlacklisted && (
                <div className="p-4 rounded-xl bg-red-500/20 border border-red-400 text-red-100 text-sm flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" />
                  <span>
                    Per NITRUTSAV 2026 Terms &amp; Conditions, students from Siksha O Anusandhan
                    (SOA) University and ITER are strictly prohibited from participating.
                  </span>
                </div>
              )}

              {/* Accommodation Selector (Outstation Students) */}
              {!isNitr && (
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-white">
                    Select Pass &amp; Hostel Accommodation
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setWantsAccommodation(false)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        !wantsAccommodation
                          ? "bg-white/15 border-[#fb229e] shadow-lg"
                          : "bg-black/30 border-white/20 hover:border-white/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white flex items-center gap-2">
                          <Ticket className="w-4 h-4 text-[#fffabe]" />
                          All-Access Fest Pass
                        </span>
                        <span className="font-berlins text-xl text-[#4ADE80]">₹799</span>
                      </div>
                      <p className="text-xs text-white/70 mt-1">
                        Entry to all competitions, workshops, exhibitions &amp; 3 Pro Shows.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setWantsAccommodation(true)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        wantsAccommodation
                          ? "bg-white/15 border-[#fb229e] shadow-lg"
                          : "bg-black/30 border-white/20 hover:border-white/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white flex items-center gap-2">
                          <BedDouble className="w-4 h-4 text-[#fb229e]" />
                          Fest Pass + Hostel Stay
                        </span>
                        <span className="font-berlins text-xl text-[#4ADE80]">₹999</span>
                      </div>
                      <p className="text-xs text-white/70 mt-1">
                        Includes 3-night NITR campus hostel accommodation + All-Access Pass.
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {/* College ID Upload & Referral Code */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-white mb-1.5">
                    College ID Card Upload
                  </label>
                  <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-white/40 bg-black/30 hover:border-white cursor-pointer text-sm text-white/80">
                    <span className="truncate">{idPreviewName}</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 text-xs font-bold text-[#fffabe]">
                      <Upload className="w-3.5 h-3.5" /> Choose
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setIdPreviewName(file.name);
                          toast.success(`Attached ${file.name}`);
                        }
                      }}
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-1.5">
                    Referral Code (Optional — Try <code className="text-[#fffabe]">NU2026</code>)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={referralInput}
                      onChange={(e) => setReferralInput(e.target.value)}
                      placeholder="Enter Ambassador code"
                      className="input-field flex-1 px-4 py-3 text-sm uppercase"
                    />
                    <button
                      type="button"
                      onClick={handleApplyReferral}
                      className="px-4 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
                    >
                      Verify
                    </button>
                  </div>
                </div>
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-start gap-3 text-xs sm:text-sm text-white/80 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-1 accent-[#fb229e] w-4 h-4"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/terms-and-conditions" className="text-[#fffabe] underline">
                    Terms &amp; Conditions
                  </Link>
                  ,{" "}
                  <Link href="/refund-policy" className="text-[#fffabe] underline">
                    Refund Policy
                  </Link>
                  , and{" "}
                  <Link href="/code-of-conduct" className="text-[#fffabe] underline">
                    Code of Conduct
                  </Link>{" "}
                  of NITRUTSAV 2026.
                </span>
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 pt-4 border-t border-white/15">
                <div>
                  <span className="text-xs text-white/60 block">Payable Amount</span>
                  <span className="text-2xl font-berlins text-[#4ADE80]">
                    {finalAmount === 0 ? "FREE (NITR Student)" : `₹${finalAmount}/-`}
                  </span>
                </div>

                <MainButton type="submit" className="h-[50px] px-8 text-base">
                  Proceed to Verification →
                </MainButton>
              </div>
            </motion.form>
          )}

          {/* STEP 3: CHECKOUT / PAYMENT */}
          {step === "payment" && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="form-container p-6 sm:p-10 max-w-2xl mx-auto space-y-6 font-inria"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-calistoga text-white">
                  Confirm Registration &amp; Pass
                </h3>
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="text-xs text-white/70 hover:text-white underline cursor-pointer"
                >
                  ← Edit Details
                </button>
              </div>

              <div className="registration-summary p-5 rounded-2xl bg-black/40 border border-white/15 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/65">Participant</span>
                  <span className="font-bold text-white">{authName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Institute</span>
                  <span className="font-semibold text-white text-right">{institute}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Roll No. &amp; Phone</span>
                  <span className="text-white">
                    {rollNumber.toUpperCase()} • {phone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Pass Tier</span>
                  <span className="text-[#fffabe] font-bold">
                    {isNitr
                      ? "NITR Institute Pass"
                      : wantsAccommodation
                      ? "Fest Pass + Hostel Accommodation"
                      : "All-Access Fest Pass"}
                  </span>
                </div>
                {discountApplied && !isNitr && (
                  <div className="flex justify-between text-[#4ADE80]">
                    <span>Referral Discount</span>
                    <span>- ₹100</span>
                  </div>
                )}
                <div className="h-px bg-white/15 my-2" />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-white">Total Payable</span>
                  <span className="font-berlins text-2xl text-[#4ADE80]">
                    ₹{finalAmount}/-
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-white/70 bg-white/5 p-3.5 rounded-xl border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#4ADE80] flex-shrink-0" />
                <span>
                  Secured via PayU &amp; SBI Official Fest Gateway. Instant Digital QR Pass is
                  generated upon confirmation.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate("/failure")}
                  className="text-xs text-white/55 hover:text-red-300 underline cursor-pointer"
                >
                  Test Payment Failure Screen
                </button>

                <PaintButton
                  type="button"
                  onClick={handleCompletePayment}
                  className="h-[60px] w-full sm:w-[270px]"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>{finalAmount === 0 ? "Claim Free Pass" : `Pay ₹${finalAmount} Now`}</span>
                </PaintButton>
              </div>
            </motion.div>
          )}

          {/* STEP 4: COMPLETE PASS */}
          {step === "complete" && passRecord && (
            <PassCardView pass={passRecord} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PassCardView({ pass }: { pass: FestPassRecord }) {
  const { clearPassRecord } = useRegistrationState();
  const navigate = useRouter().push;

  const copyReferral = () => {
    navigator.clipboard.writeText(pass.referralCode);
    toast.success(`Copied referral code ${pass.referralCode}!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="form-container p-6 sm:p-10 max-w-3xl mx-auto space-y-8 font-inria"
    >
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80]/50 text-[#4ADE80] text-xs font-bold uppercase tracking-widest">
          <Check className="w-3.5 h-3.5" /> Registration Verified
        </span>
        <h2 className="text-3xl sm:text-4xl font-berry text-white tracking-wide">
          Your {pass.type} 2026 Digital Pass
        </h2>
        <p className="text-sm text-white/75">
          Present this QR Code along with your College ID at the SAC Check-In Counter.
        </p>
      </div>

      {/* Ticket Stub */}
      <div className="grid grid-cols-1 md:grid-cols-12 rounded-2xl overflow-hidden border-2 border-white/25 bg-black/55 shadow-2xl">
        <div className="md:col-span-5 bg-white p-6 flex flex-col items-center justify-center gap-3 text-black">
          <QRCodeSVG
            value={JSON.stringify({
              id: pass.passId,
              type: pass.type,
              name: pass.name,
              roll: pass.rollNumber,
            })}
            size={168}
            level="H"
          />
          <span className="font-berlins text-lg tracking-widest text-black">
            {pass.passId}
          </span>
        </div>

        <div className="md:col-span-7 p-6 space-y-3 flex flex-col justify-between">
          <div className="registration-summary space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-white/55">Name</span>
              <span className="font-bold text-white">{pass.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/55">Email</span>
              <span className="text-white">{pass.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/55">Institute</span>
              <span className="text-white text-right max-w-[220px] truncate">
                {pass.institute}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/55">Roll / ID</span>
              <span className="text-white font-semibold">{pass.rollNumber}</span>
            </div>
            {pass.committee && (
              <div className="flex justify-between">
                <span className="text-white/55">MUN Council</span>
                <span className="text-[#fffabe] font-bold">{pass.committee}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-white/55">Accommodation</span>
              <span className="text-[#4ADE80] font-bold">
                {pass.isNitrStudent
                  ? "NITR Resident"
                  : pass.wantsAccommodation
                  ? "Included (Hostel Allotted)"
                  : "Day Pass"}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-white/15 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase text-white/55 block">
                Your Referral Code
              </span>
              <span className="font-berry text-lg text-[#fffabe]">
                {pass.referralCode}
              </span>
            </div>
            <button
              type="button"
              onClick={copyReferral}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Code
            </button>
          </div>
        </div>
      </div>

      {/* Community Channels & Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={FOOTER_LINKS.socialLinks[1]!.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-white text-sm font-bold"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
          <span>Join WhatsApp Updates</span>
        </a>

        <a
          href={FOOTER_LINKS.socialLinks[0]!.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fb229e]/20 hover:bg-[#fb229e]/30 border border-[#fb229e]/50 text-white text-sm font-bold"
        >
          <InstagramIcon className="w-4 h-4 text-[#fb229e]" />
          <span>Follow @nitrutsav_nitr</span>
        </a>

        <Link
          href="/events"
          className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-bold"
        >
          Browse Events →
        </Link>

        <button
          type="button"
          onClick={() => {
            clearPassRecord();
            navigate("/register");
            toast.info("Start a new participant registration.");
          }}
          className="px-4 py-2.5 rounded-full text-xs text-white/60 hover:text-white underline cursor-pointer"
        >
          Register Another Participant
        </button>
      </div>
    </motion.div>
  );
}

export function PaymentSuccessPage() {
  const { passRecord } = useRegistrationState();

  const fallbackPass: FestPassRecord = passRecord || {
    passId: "NU26-7492",
    type: "NITRUTSAV",
    name: "Carnival Participant",
    email: "participant@nitrutsav.in",
    phone: "9876543210",
    institute: "National Institute of Technology Rourkela",
    rollNumber: "123CS0108",
    isNitrStudent: true,
    wantsAccommodation: false,
    amountPaid: 0,
    referralCode: "NUCA-7492",
    registeredAt: "Feb 2026",
  };

  return (
    <div className="relative min-h-screen reg-bg-image pt-32 pb-28 px-4 sm:px-6">
      <div className="fixed inset-0 bg-black/65 pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeading title="Pass Confirmed" containerClassName="mb-12" />
        <PassCardView pass={fallbackPass} />
      </div>
    </div>
  );
}

export function PaymentFailurePage() {
  return (
    <div className="relative min-h-screen reg-bg-image pt-36 pb-28 px-4 sm:px-6 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/70 pointer-events-none" />
      <div className="relative z-10 form-container p-8 sm:p-12 max-w-lg w-full text-center space-y-6 font-inria">
        <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-400 flex items-center justify-center mx-auto text-red-300">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-calistoga text-white">Transaction Interrupted</h1>
        <p className="text-white/80 text-sm sm:text-base leading-relaxed">
          Your payment session timed out or was canceled before completion. If any amount was
          debited, it will be automatically reversed by your bank within 5–7 business days.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <MainButton href="/register" className="h-[48px] px-6 text-sm">
              <RotateCcw className="w-4 h-4" />
              <span>Retry Registration</span>
            </MainButton>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white text-sm font-bold"
          >
            <Home className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function LogoutPage() {
  const { signOutUser, clearPassRecord } = useRegistrationState();
  const navigate = useRouter().push;

  const handleLogout = () => {
    signOutUser();
    clearPassRecord();
    toast.success("Signed out of NITRUTSAV 2026 session.");
    navigate("/");
  };

  return (
    <div className="relative min-h-screen reg-bg-image pt-36 pb-28 px-4 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/70 pointer-events-none" />
      <div className="relative z-10 form-container p-8 sm:p-10 max-w-md w-full text-center space-y-6 font-inria">
        <LogOut className="w-12 h-12 text-[#fb229e] mx-auto" />
        <h1 className="text-2xl font-calistoga text-white">Sign Out of Session?</h1>
        <p className="text-sm text-white/75">
          You can sign back in anytime to view or generate a NITRUTSAV / NITRIMUN pass.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <MainButton onClick={handleLogout} className="h-[46px] px-7 text-sm">
            Confirm Sign Out
          </MainButton>
          <Link
            href="/"
            className="px-6 py-3 rounded-full border border-white/25 text-sm font-bold text-white"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
