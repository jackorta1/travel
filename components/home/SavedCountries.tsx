"use client";

import Link from "next/link";
import { Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSavedCountries } from "@/hooks/useSavedCountries";

export function SavedCountries() {
  const { countries, removeCountry } = useSavedCountries();

  if (countries.length === 0) return null;

  return (
    <Card className="animate-slide-up">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Star className="h-5 w-5 text-yellow-500" />
          Saved Countries
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {countries.map((country) => (
            <div
              key={country.code}
              className="flex items-center gap-1 bg-secondary rounded-full pl-3 pr-1 py-1 group"
            >
              <Link
                href={`/results?destination=${country.code}&documentType=refugee-travel-document`}
                className="flex items-center gap-2"
              >
                <span>{country.flag}</span>
                <span className="text-sm font-medium">{country.name}</span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeCountry(country.code)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
