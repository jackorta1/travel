"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { countries, searchCountries } from "@/lib/countries";
import { visaCategoryConfig, type VisaCategory } from "@/lib/sherpa/types";
import { cn } from "@/lib/utils";

const categoryFilters: { value: VisaCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "visa-free", label: "Visa-Free" },
  { value: "evisa", label: "eVisa" },
  { value: "visa-on-arrival", label: "VOA" },
  { value: "embassy-visa", label: "Embassy" },
];

const knownCategories: Record<string, VisaCategory> = {
  TR: "visa-free",
  GE: "visa-free",
  RS: "visa-free",
  AL: "visa-free",
  BA: "visa-free",
  ME: "visa-free",
  MK: "visa-free",
  IN: "evisa",
  KE: "evisa",
  TZ: "evisa",
  AE: "evisa",
  EG: "evisa",
  TH: "visa-on-arrival",
  ID: "visa-on-arrival",
  NP: "visa-on-arrival",
  MV: "visa-on-arrival",
  JO: "visa-on-arrival",
  US: "embassy-visa",
  GB: "embassy-visa",
  AU: "embassy-visa",
  JP: "embassy-visa",
  CN: "embassy-visa",
  DE: "embassy-visa",
  FR: "embassy-visa",
  IT: "embassy-visa",
};

export default function CountriesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<VisaCategory | "all">("all");

  const filteredCountries = useMemo(() => {
    let result = search ? searchCountries(search) : countries;

    if (filter !== "all") {
      result = result.filter((c) => knownCategories[c.code] === filter);
    }

    return result;
  }, [search, filter]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Browse Countries</h1>
        <p className="text-muted-foreground">
          Explore visa requirements for different destinations
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search countries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {categoryFilters.map((cat) => (
            <Button
              key={cat.value}
              variant={filter === cat.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(cat.value)}
              className="whitespace-nowrap"
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {filteredCountries.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No countries found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCountries.map((country) => {
            const category = knownCategories[country.code];
            const config = category ? visaCategoryConfig[category] : null;

            return (
              <Link
                key={country.code}
                href={`/results?destination=${country.code}&documentType=refugee-travel-document`}
              >
                <Card className="hover:bg-accent transition-colors cursor-pointer h-full">
                  <CardContent className="p-4 flex items-center gap-3">
                    <span className="text-3xl">{country.flag}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{country.name}</p>
                      {config && (
                        <Badge
                          variant="secondary"
                          className={cn("mt-1 text-xs", config.color, config.bgColor)}
                        >
                          {config.label}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      <p className="text-center text-sm text-muted-foreground">
        Showing {filteredCountries.length} of {countries.length} countries
      </p>
    </div>
  );
}
