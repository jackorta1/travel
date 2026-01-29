export type VisaCategory =
  | "visa-free"
  | "evisa"
  | "visa-on-arrival"
  | "embassy-visa"
  | "not-permitted"
  | "unknown";

export interface VisaRequirement {
  category: VisaCategory;
  destination: string;
  destinationCode: string;
  documentType: string;
  maxStay: number | null;
  entryType: "single" | "multiple" | "unknown";
  prRequired: boolean;
  conditions: string[];
  documentsNeeded: string[];
  nextSteps: string[];
  sources: string[];
  lastUpdated: string;
  nationalityDependent: boolean;
}

export interface VisaSearchParams {
  destination: string;
  documentType: string;
  nationality?: string;
  hasPR?: boolean;
  departureDate?: string;
  returnDate?: string;
}

export const DOCUMENT_TYPES = [
  { value: "refugee-travel-document", label: "Refugee Travel Document" },
  { value: "canadian-passport", label: "Canadian Passport" },
  { value: "pr-card", label: "PR Card" },
  { value: "travel-document-identity", label: "Travel Document for Identity" },
] as const;

export const visaCategoryConfig: Record<
  VisaCategory,
  { label: string; color: string; bgColor: string; icon: string }
> = {
  "visa-free": {
    label: "Visa-Free",
    color: "text-green-700 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-900/30",
    icon: "CheckCircle",
  },
  evisa: {
    label: "eVisa",
    color: "text-blue-700 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    icon: "Globe",
  },
  "visa-on-arrival": {
    label: "Visa on Arrival",
    color: "text-amber-700 dark:text-amber-400",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
    icon: "Plane",
  },
  "embassy-visa": {
    label: "Embassy Visa",
    color: "text-orange-700 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
    icon: "Building2",
  },
  "not-permitted": {
    label: "Not Permitted",
    color: "text-red-700 dark:text-red-400",
    bgColor: "bg-red-100 dark:bg-red-900/30",
    icon: "XCircle",
  },
  unknown: {
    label: "Unknown",
    color: "text-gray-700 dark:text-gray-400",
    bgColor: "bg-gray-100 dark:bg-gray-900/30",
    icon: "HelpCircle",
  },
};
