"use client";

import React, { useEffect, useState } from "react";
import {
  CreditCard,
  Landmark,
  Loader2,
  Lock,
  ShieldAlert,
  Smartphone,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { formatInr } from "@/lib/format";
import type { PaymentStatus, WellnessService } from "@/lib/types";

interface PaymentSuccessPayload {
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  paymentReference: string;
  status: "confirmed" | "pending_payment";
}

interface PaymentPanelProps {
  service: WellnessService;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  onComplete: (result: PaymentSuccessPayload) => void;
  onBack: () => void;
  submittingError?: string;
}

type SimMethod = "UPI" | "Card" | "Net Banking";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export function PaymentPanel({
  service,
  customerName,
  customerEmail,
  customerPhone,
  onComplete,
  onBack,
  submittingError,
}: PaymentPanelProps) {
  const [gatewayMode, setGatewayMode] = useState<"checking" | "simulated" | "razorpay_test">(
    "checking"
  );
  const [selectedMethod, setSelectedMethod] = useState<SimMethod>("UPI");
  const [upiId, setUpiId] = useState("demo@psychkeys");
  const [cardLast4] = useState("4242");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setGatewayMode(
          data?.integrations?.razorpayTestConfigured
            ? "razorpay_test"
            : "simulated"
        );
      })
      .catch(() => {
        if (active) setGatewayMode("simulated");
      });
    return () => {
      active = false;
    };
  }, []);

  const loadRazorpayScript = () =>
    new Promise<boolean>((resolve) => {
      if (typeof window === "undefined") return resolve(false);
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleSimulatedPay = async () => {
    setError("");
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1150));

    const tag =
      selectedMethod === "UPI"
        ? "UPI"
        : selectedMethod === "Card"
        ? "CARD"
        : "NB";
    const ref = `DEMO-${tag}-${Math.floor(10000 + Math.random() * 89999)}`;

    onComplete({
      paymentStatus: "simulated_paid",
      paymentMethod: `Simulated ${selectedMethod}`,
      paymentReference: ref,
      status: "confirmed",
    });
    setProcessing(false);
  };

  const handleRazorpayTestPay = async () => {
    setError("");
    setProcessing(true);
    try {
      const orderRes = await fetch("/api/payments/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountInr: service.priceInr,
          serviceName: service.name,
        }),
      });
      const orderData = await orderRes.json();

      if (orderData.mode === "simulated") {
        setGatewayMode("simulated");
        setProcessing(false);
        return;
      }

      if (!orderRes.ok || !orderData.orderId) {
        throw new Error(orderData.error || "Unable to create test order.");
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error("Could not load Razorpay Checkout script.");
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "PsychKeys Wellness Center (TEST)",
        description: `${service.name} — Test Mode`,
        order_id: orderData.orderId,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone,
        },
        theme: { color: "#263B32" },
        handler: async (resp: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/payments/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(resp),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.verified) {
            onComplete({
              paymentStatus: "razorpay_test_paid",
              paymentMethod: "Razorpay (Test Mode)",
              paymentReference: resp.razorpay_payment_id,
              status: "confirmed",
            });
          } else {
            setError("Test payment signature could not be verified.");
          }
          setProcessing(false);
        },
        modal: {
          ondismiss: () => setProcessing(false),
        },
      });
      rzp.open();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Test checkout could not be opened. Try the simulated flow."
      );
      setProcessing(false);
    }
  };

  const handleSaveAsPending = () => {
    onComplete({
      paymentStatus: "pending",
      paymentMethod: "Pending (Demo)",
      paymentReference: `PEND-${Math.floor(10000 + Math.random() * 89999)}`,
      status: "pending_payment",
    });
  };

  const methodOptions: Array<{
    id: SimMethod;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "UPI",
      label: "UPI (Simulated)",
      subtitle: "GPay, PhonePe, Paytm demo flow",
      icon: Smartphone,
    },
    {
      id: "Card",
      label: "Card (Simulated)",
      subtitle: `Test card ending •••• ${cardLast4}`,
      icon: CreditCard,
    },
    {
      id: "Net Banking",
      label: "Net Banking (Simulated)",
      subtitle: "Instant bank confirmation simulation",
      icon: Landmark,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Clear Test/Demo Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#E6D3B3] bg-[#F6EFE2] p-4 text-sm text-[#6E4B1E]">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6327]" aria-hidden />
        <div>
          <p className="font-semibold text-[#5A3D18]">
            {gatewayMode === "razorpay_test"
              ? "Razorpay TEST MODE Active — No Real Money Charged"
              : "Simulated Demo Checkout — No Real Transaction Occurs"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#6E4B1E]/90">
            {gatewayMode === "razorpay_test"
              ? "Live payment credentials are strictly disabled in this demo. Completing checkout uses Razorpay's test sandbox."
              : "Razorpay TEST credentials are not configured in this environment. Use the simulated payment methods below to complete the booking journey."}
          </p>
        </div>
      </div>

      {gatewayMode === "checking" ? (
        <div className="flex items-center gap-3 rounded-2xl border border-[#EAE4D8] bg-white p-8 text-sm text-[#43594F]">
          <Loader2 className="h-4 w-4 animate-spin text-[#5F745B]" />
          Checking test payment gateway status...
        </div>
      ) : gatewayMode === "razorpay_test" ? (
        <div className="rounded-2xl border border-[#EAE4D8] bg-white p-6">
          <h3 className="font-serif text-2xl font-medium text-[#263B32]">
            Complete Razorpay Test Payment
          </h3>
          <p className="mt-2 text-sm text-[#43594F]">
            Clicking below launches Razorpay Checkout in <strong>TEST MODE</strong>{" "}
            for {formatInr(service.priceInr)}.
          </p>
          <button
            type="button"
            disabled={processing}
            onClick={handleRazorpayTestPay}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#263B32] px-6 py-3.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#1B2B24] disabled:opacity-60"
          >
            {processing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Opening Razorpay Test Checkout...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4 text-[#A6B9A2]" />
                Pay {formatInr(service.priceInr)} (Razorpay Test)
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#EAE4D8] bg-white p-6">
          <h3 className="font-serif text-2xl font-medium text-[#263B32]">
            Select Simulated Payment Method
          </h3>
          <p className="mt-1 text-sm text-[#43594F]">
            Choose a demo method to experience the end-to-end checkout flow.
          </p>

          <div className="mt-5 grid gap-3">
            {methodOptions.map((opt) => {
              const Icon = opt.icon;
              const active = selectedMethod === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedMethod(opt.id)}
                  className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                    active
                      ? "border-[#263B32] bg-[#E9EFE7]/55"
                      : "border-[#EAE4D8] bg-[#FAF8F2]/50 hover:border-[#879B83]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                        active
                          ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2]"
                          : "border-[#D8CFC0] bg-white text-[#5F745B]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#263B32]">
                        {opt.label}
                      </p>
                      <p className="text-xs text-[#43594F]">{opt.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 ${
                      active
                        ? "border-[#263B32] bg-[#263B32] ring-2 ring-white ring-inset"
                        : "border-[#C9D6C6]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Method preview input (strictly non-sensitive demo field) */}
          <div className="mt-5 rounded-xl border border-[#EAE4D8] bg-[#FAF8F2] p-4">
            {selectedMethod === "UPI" && (
              <div>
                <label
                  htmlFor="sim-upi"
                  className="block text-xs font-medium text-[#263B32]"
                >
                  Simulated UPI ID (Demo placeholder — no request is sent)
                </label>
                <input
                  id="sim-upi"
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#D8CFC0] bg-white px-3.5 py-2 text-sm text-[#263B32]"
                />
              </div>
            )}
            {selectedMethod === "Card" && (
              <p className="text-xs leading-relaxed text-[#43594F]">
                Do <strong>not</strong> enter a real card number. Clicking the
                button below simulates an instant approved payment using a
                placeholder test token (•••• {cardLast4}).
              </p>
            )}
            {selectedMethod === "Net Banking" && (
              <p className="text-xs leading-relaxed text-[#43594F]">
                Simulates redirecting to a test banking portal and returning an
                approved payment confirmation token immediately.
              </p>
            )}
          </div>

          {(error || submittingError) && (
            <p className="mt-4 rounded-xl border border-[#E4C7C2] bg-[#FAF2F1] px-4 py-3 text-sm text-[#7A352E]">
              {error || submittingError}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={handleSimulatedPay}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#263B32] px-6 py-3.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#1B2B24] disabled:opacity-65"
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Simulating Test Payment...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#A6B9A2]" />
                  Complete Simulated Payment — {formatInr(service.priceInr)}
                </>
              )}
            </button>

            <button
              type="button"
              disabled={processing}
              onClick={handleSaveAsPending}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D8CFC0] bg-white px-6 py-2.5 text-xs font-medium text-[#43594F] transition-colors hover:bg-[#F3EFE7] hover:text-[#263B32]"
            >
              <Clock className="h-3.5 w-3.5" />
              Reserve Slot as &ldquo;Pending Payment&rdquo; (for Admin Demo)
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          disabled={processing}
          className="rounded-full border border-[#D8CFC0] bg-white px-5 py-2.5 text-sm font-medium text-[#263B32] hover:bg-[#F3EFE7] disabled:opacity-50"
        >
          ← Back to Review
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#5F745B]">
          <Lock className="h-3.5 w-3.5" /> Demo Checkout • INR
        </span>
      </div>
    </div>
  );
}
