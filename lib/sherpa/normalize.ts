import type { VisaCategory, VisaRequirement } from "./types";

interface RawSherpaResponse {
  visaRequirement?: string;
  allowedStay?: number | string;
  entryType?: string;
  conditions?: string[];
  documentsRequired?: string[];
  prRequired?: boolean;
  nationalityDependent?: boolean;
  sources?: string[];
  lastUpdated?: string;
}

export function normalizeVisaCategory(raw: string | undefined): VisaCategory {
  if (!raw) return "unknown";

  const normalized = raw.toLowerCase().trim();

  if (
    normalized.includes("visa free") ||
    normalized.includes("visa-free") ||
    normalized.includes("no visa")
  ) {
    return "visa-free";
  }

  if (normalized.includes("evisa") || normalized.includes("e-visa")) {
    return "evisa";
  }

  if (
    normalized.includes("visa on arrival") ||
    normalized.includes("voa") ||
    normalized.includes("arrival visa")
  ) {
    return "visa-on-arrival";
  }

  if (
    normalized.includes("embassy") ||
    normalized.includes("consulate") ||
    normalized.includes("prior visa") ||
    normalized.includes("visa required")
  ) {
    return "embassy-visa";
  }

  if (
    normalized.includes("not permitted") ||
    normalized.includes("not allowed") ||
    normalized.includes("restricted") ||
    normalized.includes("denied")
  ) {
    return "not-permitted";
  }

  return "unknown";
}

export function normalizeVisaResponse(
  raw: RawSherpaResponse,
  destination: string,
  destinationCode: string,
  documentType: string
): VisaRequirement {
  const category = normalizeVisaCategory(raw.visaRequirement);

  let maxStay: number | null = null;
  if (raw.allowedStay) {
    if (typeof raw.allowedStay === "number") {
      maxStay = raw.allowedStay;
    } else if (typeof raw.allowedStay === "string") {
      const parsed = parseInt(raw.allowedStay, 10);
      if (!isNaN(parsed)) {
        maxStay = parsed;
      }
    }
  }

  let entryType: "single" | "multiple" | "unknown" = "unknown";
  if (raw.entryType) {
    const et = raw.entryType.toLowerCase();
    if (et.includes("single")) entryType = "single";
    else if (et.includes("multiple") || et.includes("multi")) entryType = "multiple";
  }

  const nextSteps = generateNextSteps(category, documentType);

  return {
    category,
    destination,
    destinationCode,
    documentType,
    maxStay,
    entryType,
    prRequired: raw.prRequired ?? false,
    conditions: raw.conditions ?? [],
    documentsNeeded: raw.documentsRequired ?? getDefaultDocuments(category),
    nextSteps,
    sources: raw.sources ?? ["Sherpa API"],
    lastUpdated: raw.lastUpdated ?? new Date().toISOString(),
    nationalityDependent: raw.nationalityDependent ?? false,
  };
}

function generateNextSteps(category: VisaCategory, documentType: string): string[] {
  const steps: string[] = [];

  switch (category) {
    case "visa-free":
      steps.push("Ensure your travel document is valid for at least 6 months");
      steps.push("Book your flights and accommodation");
      steps.push("Carry proof of return ticket and sufficient funds");
      break;
    case "evisa":
      steps.push("Visit the official government eVisa portal");
      steps.push("Complete the online application form");
      steps.push("Pay the visa fee online");
      steps.push("Print your eVisa approval before travel");
      break;
    case "visa-on-arrival":
      steps.push("Prepare required documents before departure");
      steps.push("Bring passport photos (typically 2)");
      steps.push("Carry the visa fee in cash (USD often accepted)");
      steps.push("Proceed to Visa on Arrival counter upon landing");
      break;
    case "embassy-visa":
      steps.push("Contact the nearest embassy or consulate");
      steps.push("Schedule a visa appointment");
      steps.push("Gather all required documents");
      steps.push("Attend the visa interview if required");
      steps.push("Wait for visa processing");
      break;
    case "not-permitted":
      steps.push("Entry is not permitted with this travel document");
      steps.push("Consider alternative destinations");
      steps.push("Contact the embassy for special circumstances");
      break;
    default:
      steps.push("Contact the embassy for accurate information");
      steps.push("Check official government sources");
  }

  if (documentType === "refugee-travel-document") {
    steps.push("Verify RTD-specific requirements with the embassy");
  }

  return steps;
}

function getDefaultDocuments(category: VisaCategory): string[] {
  const common = [
    "Valid travel document (6+ months validity)",
    "Passport-sized photos",
    "Proof of accommodation",
    "Return/onward ticket",
    "Proof of sufficient funds",
  ];

  switch (category) {
    case "visa-free":
      return common;
    case "evisa":
      return [...common, "Credit/debit card for payment", "Email address for confirmation"];
    case "visa-on-arrival":
      return [...common, "Visa fee in cash", "Completed application form"];
    case "embassy-visa":
      return [
        ...common,
        "Visa application form",
        "Bank statements (3-6 months)",
        "Employment letter",
        "Travel itinerary",
        "Travel insurance",
      ];
    default:
      return common;
  }
}
