import type { VisaRequirement, VisaCategory } from "./types";
import { getCountryByCode } from "../countries";

interface MockDataEntry {
  category: VisaCategory;
  maxStay: number | null;
  entryType: "single" | "multiple" | "unknown";
  prRequired: boolean;
  conditions: string[];
  nationalityDependent: boolean;
}

const mockData: Record<string, MockDataEntry> = {
  // Visa-free destinations for RTD holders
  TR: {
    category: "visa-free",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Valid for tourism and business", "Must not exceed 90 days in any 180-day period"],
    nationalityDependent: false,
  },
  GE: {
    category: "visa-free",
    maxStay: 365,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Can stay up to 1 year", "No work permit included"],
    nationalityDependent: false,
  },
  RS: {
    category: "visa-free",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Valid for tourism", "90 days within 180 days"],
    nationalityDependent: false,
  },
  AL: {
    category: "visa-free",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Tourism and business purposes"],
    nationalityDependent: false,
  },
  BA: {
    category: "visa-free",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Valid for tourism"],
    nationalityDependent: false,
  },
  ME: {
    category: "visa-free",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Tourism purposes only"],
    nationalityDependent: false,
  },
  MK: {
    category: "visa-free",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Valid for tourism and transit"],
    nationalityDependent: false,
  },

  // eVisa destinations
  IN: {
    category: "evisa",
    maxStay: 30,
    entryType: "single",
    prRequired: false,
    conditions: [
      "Apply online at least 4 days before travel",
      "eVisa valid for 30 days from arrival",
      "Entry through designated airports only",
    ],
    nationalityDependent: true,
  },
  KE: {
    category: "evisa",
    maxStay: 90,
    entryType: "single",
    prRequired: false,
    conditions: ["Apply online before travel", "Processing takes 2-3 business days"],
    nationalityDependent: false,
  },
  TZ: {
    category: "evisa",
    maxStay: 90,
    entryType: "single",
    prRequired: false,
    conditions: ["Apply through Tanzania Immigration Portal"],
    nationalityDependent: false,
  },
  AE: {
    category: "evisa",
    maxStay: 30,
    entryType: "single",
    prRequired: true,
    conditions: ["Requires valid PR card", "Apply through ICA portal"],
    nationalityDependent: false,
  },
  EG: {
    category: "evisa",
    maxStay: 30,
    entryType: "single",
    prRequired: false,
    conditions: ["Apply online at visa2egypt.gov.eg"],
    nationalityDependent: true,
  },

  // Visa on Arrival
  TH: {
    category: "visa-on-arrival",
    maxStay: 15,
    entryType: "single",
    prRequired: false,
    conditions: [
      "Visa fee: 2000 THB",
      "Entry through designated ports only",
      "Proof of accommodation required",
    ],
    nationalityDependent: true,
  },
  ID: {
    category: "visa-on-arrival",
    maxStay: 30,
    entryType: "single",
    prRequired: false,
    conditions: [
      "Visa fee: 500,000 IDR",
      "Extendable once for 30 days",
      "Available at major airports and seaports",
    ],
    nationalityDependent: false,
  },
  NP: {
    category: "visa-on-arrival",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: ["Fee depends on duration", "15 days: $30, 30 days: $50, 90 days: $125"],
    nationalityDependent: false,
  },
  MV: {
    category: "visa-on-arrival",
    maxStay: 30,
    entryType: "single",
    prRequired: false,
    conditions: ["Free visa on arrival", "Hotel booking confirmation required"],
    nationalityDependent: false,
  },
  JO: {
    category: "visa-on-arrival",
    maxStay: 30,
    entryType: "single",
    prRequired: false,
    conditions: ["Visa fee: 40 JOD", "Free with Jordan Pass purchase"],
    nationalityDependent: true,
  },

  // Embassy visa required
  US: {
    category: "embassy-visa",
    maxStay: null,
    entryType: "unknown",
    prRequired: false,
    conditions: [
      "Must apply at US Embassy/Consulate",
      "Interview required",
      "Processing time varies",
      "B1/B2 visa for tourism/business",
    ],
    nationalityDependent: true,
  },
  GB: {
    category: "embassy-visa",
    maxStay: 180,
    entryType: "multiple",
    prRequired: false,
    conditions: [
      "Apply online through gov.uk",
      "Biometrics required",
      "Processing: 3 weeks standard",
    ],
    nationalityDependent: true,
  },
  AU: {
    category: "embassy-visa",
    maxStay: 90,
    entryType: "multiple",
    prRequired: false,
    conditions: [
      "Apply through ImmiAccount",
      "Visitor visa (subclass 600)",
      "Processing: 20-29 days",
    ],
    nationalityDependent: true,
  },
  JP: {
    category: "embassy-visa",
    maxStay: 90,
    entryType: "single",
    prRequired: false,
    conditions: [
      "Apply at Japanese Embassy/Consulate",
      "Invitation letter may be required",
      "Processing: 5-7 business days",
    ],
    nationalityDependent: true,
  },
  CN: {
    category: "embassy-visa",
    maxStay: 30,
    entryType: "single",
    prRequired: false,
    conditions: ["Apply at Chinese Visa Application Center", "Itinerary and hotel bookings required"],
    nationalityDependent: true,
  },
  DE: {
    category: "embassy-visa",
    maxStay: 90,
    entryType: "single",
    prRequired: false,
    conditions: ["Schengen visa required", "Apply at German Embassy", "Travel insurance mandatory"],
    nationalityDependent: true,
  },
  FR: {
    category: "embassy-visa",
    maxStay: 90,
    entryType: "single",
    prRequired: false,
    conditions: ["Schengen visa required", "Apply through France-Visas portal"],
    nationalityDependent: true,
  },
  IT: {
    category: "embassy-visa",
    maxStay: 90,
    entryType: "single",
    prRequired: false,
    conditions: ["Schengen visa required", "Apply at Italian consulate"],
    nationalityDependent: true,
  },

  // Not permitted
  KP: {
    category: "not-permitted",
    maxStay: null,
    entryType: "unknown",
    prRequired: false,
    conditions: ["Travel not permitted for most foreign nationals"],
    nationalityDependent: false,
  },
};

function getDefaultDocuments(category: VisaCategory): string[] {
  const common = [
    "Valid travel document (6+ months validity)",
    "Passport-sized photos (2)",
    "Proof of accommodation",
    "Return/onward ticket",
    "Proof of sufficient funds",
  ];

  switch (category) {
    case "visa-free":
      return common;
    case "evisa":
      return [...common, "Credit/debit card for online payment", "Digital photo for application"];
    case "visa-on-arrival":
      return [...common, "Visa fee in cash (USD accepted)", "Completed arrival card"];
    case "embassy-visa":
      return [
        ...common,
        "Completed visa application form",
        "Bank statements (3-6 months)",
        "Employment/enrollment letter",
        "Detailed travel itinerary",
        "Travel insurance certificate",
      ];
    default:
      return common;
  }
}

function getNextSteps(category: VisaCategory, documentType: string): string[] {
  const steps: string[] = [];

  switch (category) {
    case "visa-free":
      steps.push("Verify your travel document is valid for at least 6 months beyond your travel dates");
      steps.push("Book your flights and accommodation");
      steps.push("Prepare proof of return ticket and sufficient funds");
      steps.push("Check for any recent travel advisories");
      break;
    case "evisa":
      steps.push("Visit the official government eVisa portal");
      steps.push("Create an account and complete the online application");
      steps.push("Upload required documents and photo");
      steps.push("Pay the visa fee online (card required)");
      steps.push("Print your eVisa approval and carry it while traveling");
      break;
    case "visa-on-arrival":
      steps.push("Prepare all required documents before departure");
      steps.push("Bring 2 passport-sized photos");
      steps.push("Carry the exact visa fee in cash (USD is often accepted)");
      steps.push("Complete the arrival card on the plane or at the airport");
      steps.push("Proceed to the Visa on Arrival counter upon landing");
      break;
    case "embassy-visa":
      steps.push("Locate and contact the nearest embassy or consulate");
      steps.push("Check appointment availability and book early");
      steps.push("Gather all required documents (see checklist)");
      steps.push("Pay the visa application fee");
      steps.push("Attend your appointment and submit your application");
      steps.push("Track your application status online if available");
      break;
    case "not-permitted":
      steps.push("Entry is not permitted with this travel document");
      steps.push("Consider alternative destinations that accept your document");
      steps.push("For exceptional circumstances, contact the embassy directly");
      break;
    default:
      steps.push("Contact the destination country's embassy for accurate information");
      steps.push("Check official government immigration websites");
      steps.push("Consult with a licensed immigration consultant if needed");
  }

  if (documentType === "refugee-travel-document") {
    steps.push("Note: Requirements may differ for Refugee Travel Documents - always verify with the embassy");
  }

  return steps;
}

export function getMockVisaRequirement(
  destinationCode: string,
  documentType: string
): VisaRequirement {
  const country = getCountryByCode(destinationCode);
  const destination = country?.name ?? destinationCode;
  const data = mockData[destinationCode];

  if (!data) {
    return {
      category: "unknown",
      destination,
      destinationCode,
      documentType,
      maxStay: null,
      entryType: "unknown",
      prRequired: false,
      conditions: ["No information available for this destination"],
      documentsNeeded: getDefaultDocuments("unknown"),
      nextSteps: getNextSteps("unknown", documentType),
      sources: ["Mock Data - For demonstration only"],
      lastUpdated: new Date().toISOString(),
      nationalityDependent: true,
    };
  }

  return {
    category: data.category,
    destination,
    destinationCode,
    documentType,
    maxStay: data.maxStay,
    entryType: data.entryType,
    prRequired: data.prRequired,
    conditions: data.conditions,
    documentsNeeded: getDefaultDocuments(data.category),
    nextSteps: getNextSteps(data.category, documentType),
    sources: ["Mock Data - For demonstration only"],
    lastUpdated: new Date().toISOString(),
    nationalityDependent: data.nationalityDependent,
  };
}
