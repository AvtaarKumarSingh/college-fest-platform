"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Globe,
  ExternalLink,
  ArrowLeft,
  Award,
  Users,
  Scale,
  Check,
  Sparkles,
} from "lucide-react";
import {
  MUN_COMMITTEES,
  PORTFOLIO_MATRIX_URL,
  INDIAN_COLLEGES,
} from "../data/festContent";
import {
  useRegistrationState,
  type FestPassRecord,
} from "../contexts/AppContexts";
import {
  SectionHeading,
  PaintButton,
  MainButton,
  TiltCard,
  Reveal,
} from "../components/ui/Primitives";
import { useSmoothScroll } from "../contexts/ScrollContext";

export default function MunRegisterPage() {
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();
  const { userEmail, userName, savePassRecord } = useRegistrationState();

  const [step, setStep] = useState<"info" | "form" | "payment">("info");
  const [studentType, setStudentType] = useState<"COLLEGE" | "SCHOOL">("COLLEGE");
  const [isNitr, setIsNitr] = useState(false);

  const [name, setName] = useState(userName || "");
  const [email, setEmail] = useState(userEmail || "");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("2005-05-15");
  const [gender, setGender] = useState<"MALE" | "FEMALE">("MALE");
  const [institute, setInstitute] = useState("");
  const [city, setCity] = useState("Rourkela");
  const [stateName, setStateName] = useState("Odisha");
  const [rollNumber, setRollNumber] = useState("");
  const [committee, setCommittee] = useState("UNHRC");
  const [portfolio, setPortfolio] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [bloodGroup, setBloodGroup] = useState("O+");

  // Moot court teammates
  const [mate1Name, setMate1Name] = useState("");
  const [mate1Email, setMate1Email] = useState("");
  const [mate2Name, setMate2Name] = useState("");
  const [mate2Email, setMate2Email] = useState("");

  const availableCommittees = MUN_COMMITTEES.filter(
    (c) => studentType === "COLLEGE" || c.schoolAllowed
  );
  const isMootCourt = committee === "MOOT_COURT";
  const munFee = isNitr ? 0 : isMootCourt ? 2100 : studentType === "SCHOOL" ? 699 : 899;

  const handleSelectCommitteeAndRegister = (val: string, schoolAllowed: boolean) => {
    if (!schoolAllowed && studentType === "SCHOOL") {
      setStudentType("COLLEGE");
    }
    setCommittee(val);
    setStep("form");
    scrollTo(0, true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !email.trim() ||
      phone.replace(/\D/g, "").length < 10 ||
      !institute.trim() ||
      !portfolio.trim()
    ) {
      toast.error(
        "Please fill in Name, Gmail, 10-digit WhatsApp Number, Institute, and Portfolio preferences."
      );
      return;
    }
    if (emergencyPhone && emergencyPhone === phone) {
      toast.error("Emergency contact number must be different from your phone number.");
      return;
    }
    setStep("payment");
    scrollTo(0, true);
  };

  const handleConfirmMunPass = () => {
    const code = Math.floor(1000 + Math.random() * 9000);
    const selectedCouncil =
      MUN_COMMITTEES.find((c) => c.value === committee)?.shortName || committee;

    const record: FestPassRecord = {
      passId: `MUN26-${code}`,
      type: "NITRIMUN",
      name: name.trim(),
      email: email.trim(),
      phone,
      institute,
      rollNumber: rollNumber.trim() || `DEL-${code}`,
      isNitrStudent: isNitr,
      wantsAccommodation: !isNitr,
      amountPaid: munFee,
      referralCode: `MUNCA-${code}`,
      committee: selectedCouncil,
      portfolio: portfolio.trim(),
      registeredAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    savePassRecord(record);
    toast.success("NITRIMUN 2026 Delegate Pass Confirmed! Redirecting to your QR Pass...");
    router.push("/success");
  };

  return (
    <div className="min-h-screen pt-32 pb-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden reg-bg-image">
      <div className="fixed inset-0 bg-black/65 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_25%,black_85%)]" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        <SectionHeading title="MUN Registration" />

        <AnimatePresence mode="wait">
          {/* =====================================================
              STEP 1: NITRIMUN OVERVIEW & 9 COUNCILS
              ===================================================== */}
          {step === "info" && (
            <motion.div
              key="mun-info"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="space-y-14"
            >
              {/* Main Intro Card */}
              <div className="form-container p-6 sm:p-10 text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-inria font-bold uppercase tracking-widest">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Organised by Cognizen • NIT Rourkela</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold text-white font-berlins">
                  Welcome to NITRIMUN 2026
                </h1>
                <p className="text-[#fffabe] text-base sm:text-lg font-inria">
                  Note: Registering for NITRIMUN automatically grants full complimentary access to
                  NITRUTSAV 2026 &amp; Pro Shows!
                </p>

                <div className="py-3 sm:p-6 md:p-8 text-left space-y-4 text-white/80 font-inria leading-relaxed max-w-4xl mx-auto">
                  <p className="text-sm sm:text-base">
                    <strong className="text-white">NITRIMUN</strong> is the annual flagship Model
                    United Nations conference of NIT Rourkela, organised by{" "}
                    <strong className="text-white">Cognizen</strong>, the institute&apos;s official
                    History, Politics, and Economics awareness club. It brings together students
                    from across India to simulate United Nations and Indian parliamentary bodies,
                    fostering rigorous debate on global and national issues.
                  </p>
                  <p className="text-sm sm:text-base">
                    Known for its academically strong committees, realistic overnight crisis
                    simulations, and well-researched agendas, NITRIMUN emphasises diplomacy, policy
                    analysis, and collaborative problem-solving. Delegates engage in structured
                    deliberations, draft resolutions, and respond to evolving crises.
                  </p>
                </div>

                {/* Highlights Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto font-inria">
                  {[
                    { icon: Globe, label: "9 Dynamic Councils", sub: "UN, Indian & Overnight Crisis" },
                    { icon: Award, label: "₹1.5L+ Cash & Gavels", sub: "Official UN-style Citations" },
                    { icon: Scale, label: "Constitutional Moot Court", sub: "2 Speakers + 1 Researcher" },
                  ].map((h) => {
                    const Icon = h.icon;
                    return (
                      <div
                        key={h.label}
                        className="p-4 rounded-xl bg-black/40 border border-white/15 flex items-center gap-3 text-left"
                      >
                        <Icon className="w-6 h-6 text-[#fb229e] flex-shrink-0" />
                        <div>
                          <p className="font-bold text-white text-sm">{h.label}</p>
                          <p className="text-xs text-white/65">{h.sub}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <PaintButton
                    onClick={() => { setStep("form"); scrollTo(0, true); }}
                    className="h-[64px] w-[260px]"
                  >
                    Register Now
                  </PaintButton>

                  <a
                    href={PORTFOLIO_MATRIX_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-inria font-bold text-sm uppercase tracking-wider transition-colors"
                  >
                    <span>View Portfolio Matrix</span>
                    <ExternalLink className="w-4 h-4 text-[#fffabe]" />
                  </a>
                </div>
              </div>

              {/* 9 Committees Showcase */}
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-2xl sm:text-3xl font-calistoga text-white">
                    2026 Councils &amp; Agendas
                  </h2>
                  <p className="text-sm font-inria text-white/70 mt-1">
                    Click any council below to pre-select it in your delegate application
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MUN_COMMITTEES.map((c, idx) => (
                    <Reveal key={c.value} delay={idx * 0.05}>
                      <TiltCard className="h-full">
                        <div
                          onClick={() =>
                            handleSelectCommitteeAndRegister(c.value, c.schoolAllowed)
                          }
                          className="gradient-border p-6 rounded-2xl h-full flex flex-col justify-between gap-4 cursor-pointer hover:shadow-[0_0_32px_rgba(251,34,158,0.25)] transition-shadow carnival-shimmer"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-berry text-xl text-[#fffabe]">
                                {c.shortName}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-inria font-bold uppercase bg-white/10 border border-white/20 text-white/90">
                                {c.badge}
                              </span>
                            </div>
                            <h3 className="font-inria font-bold text-base text-white">
                              {c.label}
                            </h3>
                            <p className="text-xs sm:text-sm font-inria text-white/75 leading-relaxed">
                              <strong className="text-[#fb229e]">Agenda:</strong> {c.agenda}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-inria text-[#fffabe] font-bold">
                            <span>Apply for {c.shortName}</span>
                            <span>Select →</span>
                          </div>
                        </div>
                      </TiltCard>
                    </Reveal>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* =====================================================
              STEP 2: DELEGATE APPLICATION FORM
              ===================================================== */}
          {step === "form" && (
            <motion.form
              key="mun-form"
              onSubmit={handleFormSubmit}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="form-container p-6 sm:p-10 max-w-4xl mx-auto space-y-6 font-inria"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
                <button
                  type="button"
                  onClick={() => setStep("info")}
                  className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Councils</span>
                </button>

                <a
                  href={PORTFOLIO_MATRIX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#fffabe] underline underline-offset-4"
                >
                  <span>Check Portfolio Matrix</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Student Type & NITR Toggle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/15 space-y-2">
                  <span className="text-xs uppercase tracking-wider text-white/70 font-bold">
                    Delegate Category
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(["COLLEGE", "SCHOOL"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setStudentType(t);
                          if (t === "SCHOOL") {
                            setIsNitr(false);
                            const currentObj = MUN_COMMITTEES.find(
                              (c) => c.value === committee
                            );
                            if (currentObj && !currentObj.schoolAllowed) {
                              setCommittee("UNHRC");
                            }
                          }
                        }}
                        className={`py-2 rounded-xl text-xs font-bold uppercase border cursor-pointer ${
                          studentType === t
                            ? "bg-[#fb229e] border-white text-white"
                            : "bg-black/30 border-white/20 text-white/70"
                        }`}
                      >
                        {t === "COLLEGE" ? "College Student" : "School (IX–XII)"}
                      </button>
                    ))}
                  </div>
                </div>

                {studentType === "COLLEGE" && (
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-between gap-4">
                    <div>
                      <span className="font-bold text-white text-sm block">
                        NIT Rourkela Student?
                      </span>
                      <span className="text-xs text-white/65">
                        ₹0 Delegate Pass with NITR Roll No.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isNitr;
                        setIsNitr(next);
                        if (next) {
                          setInstitute("National Institute of Technology Rourkela");
                        }
                      }}
                      className={`w-13 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                        isNitr ? "bg-[#4ADE80]" : "bg-white/25"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white transition-transform ${
                          isNitr ? "translate-x-6" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* Personal & Academic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="munregisterpage-field-1" className="block text-sm font-semibold text-white mb-1.5">
                    Delegate Full Name <span className="asterisk-icon">*</span>
                  </label>
                  <input id="munregisterpage-field-1"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="input-field w-full px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="munregisterpage-field-2" className="block text-sm font-semibold text-white mb-1.5">
                    Email (Gmail) <span className="asterisk-icon">*</span>
                  </label>
                  <input id="munregisterpage-field-2"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="delegate@gmail.com"
                    className="input-field w-full px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="munregisterpage-field-3" className="block text-sm font-semibold text-white mb-1.5">
                    WhatsApp Number <span className="asterisk-icon">*</span>
                  </label>
                  <input id="munregisterpage-field-3"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="10-digit WhatsApp number"
                    className="input-field w-full px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="munregisterpage-field-4" className="block text-sm font-semibold text-white mb-1.5">
                    Date of Birth &amp; Gender
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="input-field flex-1 px-3 py-2.5 text-sm"
                    />
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as "MALE" | "FEMALE")}
                      className="input-field px-3 py-2.5 text-sm"
                    >
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-1.5">
                    {studentType === "SCHOOL" ? "School Name" : "Institute Name"}{" "}
                    <span className="asterisk-icon">*</span>
                  </label>
                  <input id="munregisterpage-field-4"
                    type="text"
                    list="mun-colleges"
                    readOnly={isNitr}
                    value={institute}
                    onChange={(e) => setInstitute(e.target.value)}
                    placeholder="Enter school or college"
                    className="input-field w-full px-4 py-2.5 text-sm"
                  />
                  <datalist id="mun-colleges">
                    {INDIAN_COLLEGES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label htmlFor="munregisterpage-field-5" className="block text-sm font-semibold text-white mb-1.5">
                    Roll No. / City &amp; State
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      placeholder="Roll ID"
                      className="input-field px-3 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="input-field px-3 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="State"
                      className="input-field px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Council & Portfolio Matrix Selection */}
              <div className="p-5 rounded-2xl bg-white/6 border border-white/15 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#fffabe]">
                  <Sparkles className="w-4 h-4 text-[#fb229e]" />
                  <span>Council &amp; Portfolio Preferences</span>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-1.5">
                    Committee Choice <span className="asterisk-icon">*</span>
                  </label>
                  <select id="munregisterpage-field-5"
                    value={committee}
                    onChange={(e) => setCommittee(e.target.value)}
                    className="input-field w-full px-4 py-3 text-sm"
                  >
                    {availableCommittees.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="munregisterpage-field-6" className="block text-sm font-semibold text-white mb-1.5">
                    Preferred Portfolios (Write up to 3 choices){" "}
                    <span className="asterisk-icon">*</span>
                  </label>
                  <input id="munregisterpage-field-6"
                    type="text"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="e.g. 1. India, 2. France, 3. Japan (or Party / Newspaper)"
                    className="input-field w-full px-4 py-3 text-sm"
                  />
                </div>

                {/* Dynamic Moot Court 3-Member Team Section */}
                {isMootCourt && (
                  <div className="p-4 rounded-xl bg-purple-500/15 border border-purple-400/35 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-200">
                      <Users className="w-4 h-4" />
                      <span>Moot Court Bench Team (Speaker 2 &amp; Researcher)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={mate1Name}
                        onChange={(e) => setMate1Name(e.target.value)}
                        placeholder="Speaker 2 Full Name"
                        className="input-field px-3.5 py-2.5 text-sm"
                      />
                      <input
                        type="email"
                        value={mate1Email}
                        onChange={(e) => setMate1Email(e.target.value)}
                        placeholder="Speaker 2 Gmail"
                        className="input-field px-3.5 py-2.5 text-sm"
                      />
                      <input
                        type="text"
                        value={mate2Name}
                        onChange={(e) => setMate2Name(e.target.value)}
                        placeholder="Researcher Full Name"
                        className="input-field px-3.5 py-2.5 text-sm"
                      />
                      <input
                        type="email"
                        value={mate2Email}
                        onChange={(e) => setMate2Email(e.target.value)}
                        placeholder="Researcher Gmail"
                        className="input-field px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Emergency Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="munregisterpage-field-7" className="block text-xs uppercase tracking-wider text-white/75 mb-1.5">
                    Emergency Contact Name
                  </label>
                  <input id="munregisterpage-field-7"
                    type="text"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    placeholder="Parent / Guardian"
                    className="input-field w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="munregisterpage-field-8" className="block text-xs uppercase tracking-wider text-white/75 mb-1.5">
                    Emergency Phone
                  </label>
                  <input id="munregisterpage-field-8"
                    type="tel"
                    maxLength={10}
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="Alternate 10-digit no."
                    className="input-field w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="munregisterpage-field-9" className="block text-xs uppercase tracking-wider text-white/75 mb-1.5">
                    Blood Group
                  </label>
                  <select id="munregisterpage-field-9"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="input-field w-full px-3.5 py-2.5 text-sm"
                  >
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-white/15">
                <div>
                  <span className="text-xs text-white/60 block">Delegate Fee</span>
                  <span className="text-2xl font-berlins text-[#4ADE80]">
                    {munFee === 0 ? "FREE (NITR)" : `₹${munFee}/-`}
                  </span>
                </div>

                <MainButton type="submit" className="h-[50px] px-8 text-base">
                  Review Application →
                </MainButton>
              </div>
            </motion.form>
          )}

          {/* =====================================================
              STEP 3: CONFIRMATION & DELEGATE PASS GENERATION
              ===================================================== */}
          {step === "payment" && (
            <motion.div
              key="mun-pay"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="form-container p-6 sm:p-10 max-w-2xl mx-auto space-y-6 font-inria"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-calistoga text-white">
                  Confirm NITRIMUN Delegation
                </h3>
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="text-xs text-white/70 hover:text-white underline cursor-pointer"
                >
                  ← Edit Application
                </button>
              </div>

              <div className="registration-summary p-5 rounded-2xl bg-black/40 border border-white/15 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Delegate</span>
                  <span className="font-bold text-white">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Institute</span>
                  <span className="text-white text-right">{institute}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Council</span>
                  <span className="text-[#fffabe] font-bold">{committee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Portfolios</span>
                  <span className="text-white text-right">{portfolio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">NITRUTSAV Pro Shows</span>
                  <span className="text-[#4ADE80] font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Included Free
                  </span>
                </div>
                <div className="h-px bg-white/15 my-2" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Payable</span>
                  <span className="font-berlins text-2xl text-[#4ADE80]">
                    ₹{munFee}/-
                  </span>
                </div>
              </div>

              <div className="flex justify-end">
                <PaintButton
                  type="button"
                  onClick={handleConfirmMunPass}
                  className="h-[60px] w-full sm:w-[280px]"
                >
                  Confirm &amp; Generate Pass
                </PaintButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
