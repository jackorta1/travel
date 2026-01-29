"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { CountrySelect } from "@/components/shared/CountrySelect";
import { DOCUMENT_TYPES } from "@/lib/sherpa/types";
import { useRecentSearches } from "@/hooks/useRecentSearches";
import { getCountryByCode } from "@/lib/countries";

export function VisaSearchForm() {
  const router = useRouter();
  const { addSearch } = useRecentSearches();

  const [destination, setDestination] = useState("");
  const [documentType, setDocumentType] = useState("refugee-travel-document");
  const [nationality, setNationality] = useState("");
  const [hasPR, setHasPR] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!destination) return;

    setIsLoading(true);

    const country = getCountryByCode(destination);
    if (country) {
      addSearch({
        destination: country.name,
        destinationCode: destination,
        documentType,
      });
    }

    const params = new URLSearchParams({
      destination,
      documentType,
    });

    if (nationality) params.set("nationality", nationality);
    if (hasPR) params.set("hasPR", "true");

    router.push(`/results?${params.toString()}`);
  };

  return (
    <Card className="animate-slide-up">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Destination Country</label>
            <CountrySelect
              value={destination}
              onChange={setDestination}
              placeholder="Where do you want to go?"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Travel Document</label>
            <Select value={documentType} onValueChange={setDocumentType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DOCUMENT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Your Nationality (Optional)</label>
            <CountrySelect
              value={nationality}
              onChange={setNationality}
              placeholder="Select your nationality"
            />
            <p className="text-xs text-muted-foreground">
              Some countries have different requirements based on nationality
            </p>
          </div>

          <div className="flex items-center justify-between py-2">
            <div>
              <label className="text-sm font-medium">Canadian PR Holder</label>
              <p className="text-xs text-muted-foreground">
                Do you have Permanent Residency?
              </p>
            </div>
            <Switch checked={hasPR} onCheckedChange={setHasPR} />
          </div>

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={!destination || isLoading}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Checking...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                Check Visa Requirements
              </span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
