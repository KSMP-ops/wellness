import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

const verifySchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "";
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";

    if (!keyId.startsWith("rzp_test_") || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay TEST MODE is not configured." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid verification payload." },
        { status: 400 }
      );
    }

    const expected = crypto
      .createHmac("sha256", keySecret)
      .update(`${parsed.data.razorpay_order_id}|${parsed.data.razorpay_payment_id}`)
      .digest("hex");

    const sigBuffer = Buffer.from(parsed.data.razorpay_signature);
    const expBuffer = Buffer.from(expected);

    const isValid =
      sigBuffer.length === expBuffer.length &&
      crypto.timingSafeEqual(sigBuffer, expBuffer);

    if (!isValid) {
      return NextResponse.json(
        { verified: false, error: "Signature mismatch." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      verified: true,
      paymentId: parsed.data.razorpay_payment_id,
      mode: "razorpay_test",
    });
  } catch {
    return NextResponse.json(
      { error: "Verification failed." },
      { status: 500 }
    );
  }
}
