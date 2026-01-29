import { cache } from "../cache";
import { getMockVisaRequirement } from "./mock";
import { normalizeVisaResponse } from "./normalize";
import type { VisaRequirement, VisaSearchParams } from "./types";
import { getCountryByCode } from "../countries";

const SHERPA_API_BASE = "https://api.joinsherpa.com/v2";
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

function getCacheKey(params: VisaSearchParams): string {
  return `visa:${params.destination}:${params.documentType}:${params.nationality || ""}:${params.hasPR || false}`;
}

export async function getVisaRequirements(
  params: VisaSearchParams
): Promise<VisaRequirement> {
  const cacheKey = getCacheKey(params);

  const cached = cache.get<VisaRequirement>(cacheKey);
  if (cached) {
    return cached;
  }

  const apiKey = process.env.SHERPA_API_KEY;

  if (!apiKey) {
    const mockResult = getMockVisaRequirement(params.destination, params.documentType);
    cache.set(cacheKey, mockResult, CACHE_TTL);
    return mockResult;
  }

  try {
    const response = await fetch(`${SHERPA_API_BASE}/visa-requirements`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        destination: params.destination,
        documentType: params.documentType,
        nationality: params.nationality,
        hasPermanentResidence: params.hasPR,
        departureDate: params.departureDate,
        returnDate: params.returnDate,
      }),
    });

    if (!response.ok) {
      throw new Error(`Sherpa API error: ${response.status}`);
    }

    const data = await response.json();
    const country = getCountryByCode(params.destination);

    const normalized = normalizeVisaResponse(
      data,
      country?.name ?? params.destination,
      params.destination,
      params.documentType
    );

    cache.set(cacheKey, normalized, CACHE_TTL);
    return normalized;
  } catch (error) {
    console.error("Sherpa API error, falling back to mock:", error);
    const mockResult = getMockVisaRequirement(params.destination, params.documentType);
    cache.set(cacheKey, mockResult, CACHE_TTL);
    return mockResult;
  }
}
