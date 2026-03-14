import { Suspense } from "react";
import { VerificationResultContent } from "@/components/verification-result-content";

export default function VerificationResultPage() {
  return (
    <Suspense fallback={<div className="rounded-[2rem] bg-white/80 p-6 text-slate-600">রেজাল্ট লোড হচ্ছে...</div>}>
      <VerificationResultContent />
    </Suspense>
  );
}
