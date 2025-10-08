"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

export default function IntakePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    state: "",
    date: "",
    whoAtFault: "",
    policeReport: "",
    injuries: [] as string[],
    wentToEr: "",
    hasAttorney: "",
    atFaultInsured: "",
    clientInsured: "",
    vehicleType: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  const update = (key: string, value: string | string[]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggleInjury = (injury: string) => {
    setForm((f) => ({
      ...f,
      injuries: f.injuries.includes(injury)
        ? f.injuries.filter(i => i !== injury)
        : [...f.injuries, injury]
    }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const message = (data && (data.error || data.message)) || `Request failed (${res.status})`;
        throw new Error(message);
      }
      router.push(`/result?estimate=${encodeURIComponent(data.estimate)}&firstName=${encodeURIComponent(form.name.split(' ')[0])}&state=${encodeURIComponent(form.state)}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-black text-white flex items-center justify-center">
      <div className="relative w-full h-[100dvh] sm:w-[390px] sm:h-[844px]">
        <Image src="/back.png" alt="Background" fill priority className="object-cover" />
        <div className="absolute inset-0 overflow-auto px-6 py-6 sm:py-10">
          <div className="w-full max-w-md mx-auto">
            <div className="flex flex-col items-center gap-4 mb-8">
              <Image src="/logo.svg" alt="BARRIOSVIRGUEZ AI" width={180} height={180} />
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[#D7A75B] font-semibold">Please enter your details</h2>
              <span className="text-sm text-neutral-300">Step {step} of 3</span>
            </div>

            <form onSubmit={onSubmit} className="space-y-3">
          {step === 1 && (
            <div className="space-y-3">
              <input
                required
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                placeholder="Name"
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
              <input
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                placeholder="Address"
                type="text"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
              />
              <input
                required
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                placeholder="Email"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
              <input
                required
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                placeholder="Contact Number"
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
              <div className="relative">
                <input
                  className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                  placeholder="State (type to search or select from dropdown)"
                  type="text"
                  value={form.state}
                  onChange={(e) => update("state", e.target.value)}
                  list="states"
                />
                <datalist id="states">
                  <option value="Alabama" />
                  <option value="Alaska" />
                  <option value="Arizona" />
                  <option value="Arkansas" />
                  <option value="California" />
                  <option value="Colorado" />
                  <option value="Connecticut" />
                  <option value="Delaware" />
                  <option value="Florida" />
                  <option value="Georgia" />
                  <option value="Hawaii" />
                  <option value="Idaho" />
                  <option value="Illinois" />
                  <option value="Indiana" />
                  <option value="Iowa" />
                  <option value="Kansas" />
                  <option value="Kentucky" />
                  <option value="Louisiana" />
                  <option value="Maine" />
                  <option value="Maryland" />
                  <option value="Massachusetts" />
                  <option value="Michigan" />
                  <option value="Minnesota" />
                  <option value="Mississippi" />
                  <option value="Missouri" />
                  <option value="Montana" />
                  <option value="Nebraska" />
                  <option value="Nevada" />
                  <option value="New Hampshire" />
                  <option value="New Jersey" />
                  <option value="New Mexico" />
                  <option value="New York" />
                  <option value="North Carolina" />
                  <option value="North Dakota" />
                  <option value="Ohio" />
                  <option value="Oklahoma" />
                  <option value="Oregon" />
                  <option value="Pennsylvania" />
                  <option value="Rhode Island" />
                  <option value="South Carolina" />
                  <option value="South Dakota" />
                  <option value="Tennessee" />
                  <option value="Texas" />
                  <option value="Utah" />
                  <option value="Vermont" />
                  <option value="Virginia" />
                  <option value="Washington" />
                  <option value="West Virginia" />
                  <option value="Wisconsin" />
                  <option value="Wyoming" />
                  <option value="District of Columbia" />
                </datalist>
              </div>
              <input
                className="w-full rounded-xl bg-neutral-900/70 border border-teal-400/30 px-4 py-3 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-teal-400/60 text-white [color-scheme:dark]"
                placeholder="Accident Date"
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <select
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                value={form.whoAtFault}
                onChange={(e) => update("whoAtFault", e.target.value)}
              >
                <option value="">Who was at fault?</option>
                <option value="they">They were</option>
                <option value="me">I was</option>
              </select>

              <select
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                value={form.policeReport}
                onChange={(e) => update("policeReport", e.target.value)}
              >
                <option value="">Is there a police report?</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>

              <div className="space-y-3">
                <label className="text-sm text-neutral-300">What injuries have you sustained? (Select all that apply)</label>
                <div className="space-y-2">
                  {["None", "Whiplash", "Concussion", "Broken bones"].map((injury) => (
                    <label key={injury} className="flex items-center space-x-3 cursor-pointer p-3 rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 hover:bg-neutral-800/70 transition-colors">
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={form.injuries.includes(injury)}
                          onChange={() => toggleInjury(injury)}
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          form.injuries.includes(injury)
                            ? 'bg-[#D7A75B] border-[#D7A75B]'
                            : 'border-[#D7A75B]/50 bg-transparent'
                        }`}>
                          {form.injuries.includes(injury) && (
                            <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <span className="text-sm text-neutral-300 font-medium">{injury}</span>
                    </label>
                  ))}
                </div>
              </div>

              <select
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                value={form.wentToEr}
                onChange={(e) => update("wentToEr", e.target.value)}
              >
                <option value="">Have you been to Emergency Room?</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>

              <select
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                value={form.hasAttorney}
                onChange={(e) => update("hasAttorney", e.target.value)}
              >
                <option value="">Do you have an attorney?</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <select
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                value={form.atFaultInsured}
                onChange={(e) => update("atFaultInsured", e.target.value)}
              >
                <option value="">Did the at-fault have insurance?</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>

              <select
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                value={form.clientInsured}
                onChange={(e) => update("clientInsured", e.target.value)}
              >
                <option value="">Do you have insurance?</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>

              <select
                className="w-full rounded-xl bg-neutral-900/70 border border-[#D7A75B]/30 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D7A75B]/60"
                value={form.vehicleType}
                onChange={(e) => update("vehicleType", e.target.value)}
              >
                <option value="">Vehicle type</option>
                <option value="passenger">Passenger car</option>
                <option value="truck">Truck</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="other">Other</option>
              </select>
            </div>
          )}

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex gap-3 pt-2">
            {step > 1 && (
              <button
                type="button"
                className="flex-1 rounded-full border border-[#D7A75B]/40 py-3 hover:bg-[#D7A75B]/10"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                Back
              </button>
            )}
            {step < 3 && (
              <button
                type="button"
                className="flex-1 rounded-full brand-gradient text-white py-3 font-semibold shadow-[0_10px_30px_rgba(215,167,91,0.35)] hover:opacity-90 transition"
                onClick={() => {
                  // Basic validation for Step 1
                  if (step === 1 && (!form.name || !form.email || !form.phone)) {
                    setError("Please fill in name, email, and phone to continue.");
                    return;
                  }
                  // Allow progression even if user was at fault - will handle in report generation
                  setError(null);
                  setStep(step + 1);
                }}
              >
                Next
              </button>
            )}
            {step === 3 && (
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-full brand-gradient text-white py-3 font-semibold shadow-[0_10px_30px_rgba(215,167,91,0.35)] hover:opacity-90 transition"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            )}
          </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}


