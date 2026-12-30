import { NextResponse } from "next/server";
import { z } from "zod";

const orderSchema = z.object({
  amountInr: z.number().int().min(1).max(200000),
  serviceName: z.string().min(1).max(120),
  receiptHint: z.string().max(40).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment order request." },
        { status: 400 }
      );
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "";

    // Explicitly block live credentials in the demo environment
    if (keyId.startsWith("rzp_live_")) {
      return NextResponse.json(
        {
          error:
            "Live Razorpay credentials are blocked in demo mode. Use rzp_test_ keys only.",
        },
        { status: 403 }
      );
    }

    // Graceful fallback when test credentials are not provided
    if (!keyId.startsWith("rzp_test_") || !keySecret) {
      return NextResponse.json({
        mode: "simulated",
        message:
          "Razorpay TEST credentials are not configured. Use the labelled simulated checkout flow.",
      });
    }

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: parsed.data.amountInr * 100, // Razorpay expects paise
        currency: "INR",
        receipt: parsed.data.receiptHint || `pk_demo_${Date.now()}`,
        notes: {
          service: parsed.data.serviceName,
          environment: "psychkeys_demo_test",
        },
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          mode: "simulated",
          error: "Could not initialize Razorpay test order. Falling back to simulated payment.",
        },
        { status: 502 }
      );
    }

    const order = (await response.json()) as {
      id: string;
      amount: number;
      currency: string;
    };

    return NextResponse.json({
      mode: "razorpay_test",
      keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process test payment request." },
      { status: 500 }
    );
  }
}
