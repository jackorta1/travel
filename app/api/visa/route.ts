import { NextRequest, NextResponse } from "next/server";
import { getVisaRequirements } from "@/lib/sherpa/client";
import type { VisaSearchParams } from "@/lib/sherpa/types";

const rateLimit = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const RATE_LIMIT_MAX = 30; // 30 requests per minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count++;
  return true;
}

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please try again later." },
      { status: 429 }
    );
  }

  const searchParams = request.nextUrl.searchParams;
  const destination = searchParams.get("destination");
  const documentType = searchParams.get("documentType") ?? "refugee-travel-document";
  const nationality = searchParams.get("nationality") ?? undefined;
  const hasPR = searchParams.get("hasPR") === "true";

  if (!destination) {
    return NextResponse.json(
      { error: "Destination country code is required" },
      { status: 400 }
    );
  }

  try {
    const params: VisaSearchParams = {
      destination,
      documentType,
      nationality,
      hasPR,
    };

    const result = await getVisaRequirements(params);

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Visa API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch visa requirements" },
      { status: 500 }
    );
  }
}
