import { NextResponse } from "next/server";

export async function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
  const razorpaySecret = process.env.RAZORPAY_KEY_SECRET || "";
  const razorpayTestConfigured =
    razorpayKeyId.startsWith("rzp_test_") && razorpaySecret.length > 0;

  return NextResponse.json({
    ok: true,
    mode: "demo",
    integrations: {
      supabaseConfigured,
      razorpayTestConfigured,
      paymentMode: razorpayTestConfigured ? "razorpay_test" : "simulated",
    },
  });
}
