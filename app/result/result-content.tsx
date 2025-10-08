"use client";

import { useSearchParams, useRouter } from "next/navigation";

export default function ResultContent() {
  const params = useSearchParams();
  const router = useRouter();
  const estimate = params.get("estimate") || "No estimate available.";
  const firstName = params.get("firstName") || "";
  
  // Replace placeholders in the estimate text
  const lawFirmName = process.env.NEXT_PUBLIC_LAW_FIRM_NAME || "BARRIOSVIRGUEZ AI";
  const userState = params.get("state") || "";
  const processedEstimate = estimate
    .replace(/\{\{first_name\}\}/g, firstName)
    .replace(/\{\{law_firm_name\}\}/g, lawFirmName)
    .replace(/\{\{state\}\}/g, userState);
  
  return (
    <div className="min-h-screen w-full bg-black text-white flex items-start justify-center px-6 py-10">
      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-2xl font-semibold">Your Case Assessment</h1>
        <div className="rounded-2xl border border-[#D7A75B]/30 bg-neutral-900/60 p-5 whitespace-pre-wrap">
          {processedEstimate}
        </div>
        
        {/* Urgency Message */}
        <div className="rounded-2xl border border-[#D7A75B]/30 bg-[#D7A75B]/10 p-5">
          <p className="text-[#D7A75B] font-medium">
            {firstName ? `${firstName} the sooner you act, the stronger your case may be. Don't wait — connect with ${lawFirmName} today.` : 
             `The sooner you act, the stronger your case may be. Don't wait — connect with ${lawFirmName} today.`}
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => router.push("/intake")}
            className="rounded-full px-5 py-3 brand-gradient text-white"
          >
            Start Over
          </button>
          <a
            href={`tel:${""}`}
            className="rounded-full px-5 py-3 border border-[#D7A75B]/40 hover:bg-[#D7A75B]/10"
          >
            Call Our Firm
          </a>
        </div>
      </div>
    </div>
  );
}


