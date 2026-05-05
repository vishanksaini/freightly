import { useLocation } from "wouter";
import { Anchor, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 font-['Inter']">
      <div className="text-center">
        <div className="w-14 h-14 rounded-2xl bg-neutral-900 flex items-center justify-center mx-auto mb-5">
          <Anchor className="size-7 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">404</h1>
        <p className="text-neutral-500 text-sm mb-6">This page doesn't exist in Freightly CRM.</p>
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 transition"
        >
          <ArrowLeft className="size-4" /> Back to Dashboard
        </button>
      </div>
    </div>
  );
}
