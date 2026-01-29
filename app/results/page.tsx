"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResultBanner } from "@/components/results/ResultBanner";
import { RequirementChips } from "@/components/results/RequirementChips";
import { DocumentChecklist } from "@/components/results/DocumentChecklist";
import { NextSteps } from "@/components/results/NextSteps";
import { DisclaimerCard } from "@/components/results/DisclaimerCard";
import { ResultsSkeleton } from "@/components/shared/SkeletonLoader";
import { getCountryByCode } from "@/lib/countries";
import type { VisaRequirement } from "@/lib/sherpa/types";

function ResultsContent() {
  const searchParams = useSearchParams();
  const destination = searchParams.get("destination");
  const documentType = searchParams.get("documentType") ?? "refugee-travel-document";

  const [result, setResult] = useState<VisaRequirement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!destination) {
      setError("No destination specified");
      setLoading(false);
      return;
    }

    const fetchResults = async () => {
      try {
        const params = new URLSearchParams({
          destination,
          documentType,
        });

        const nationality = searchParams.get("nationality");
        const hasPR = searchParams.get("hasPR");

        if (nationality) params.set("nationality", nationality);
        if (hasPR) params.set("hasPR", hasPR);

        const response = await fetch(`/api/visa?${params.toString()}`);
        if (!response.ok) {
          throw new Error("Failed to fetch visa requirements");
        }

        const data = await response.json();
        setResult(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [destination, documentType, searchParams]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <ResultsSkeleton />
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
        <p className="text-muted-foreground mb-6">{error ?? "Unable to load results"}</p>
        <Link href="/">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back Home
          </Button>
        </Link>
      </div>
    );
  }

  const country = getCountryByCode(result.destinationCode);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/">
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Search
        </Button>
      </Link>

      <ResultBanner
        category={result.category}
        destination={result.destination}
        destinationCode={result.destinationCode}
        destinationFlag={country?.flag ?? "🌍"}
      />

      <RequirementChips
        maxStay={result.maxStay}
        entryType={result.entryType}
        prRequired={result.prRequired}
      />

      <DocumentChecklist documents={result.documentsNeeded} />

      <NextSteps steps={result.nextSteps} />

      <DisclaimerCard
        conditions={result.conditions}
        sources={result.sources}
        nationalityDependent={result.nationalityDependent}
        lastUpdated={result.lastUpdated}
      />
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <ResultsContent />
    </Suspense>
  );
}
