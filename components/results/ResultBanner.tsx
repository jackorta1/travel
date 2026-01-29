"use client";

import {
  CheckCircle,
  Globe,
  Plane,
  Building2,
  XCircle,
  HelpCircle,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { visaCategoryConfig, type VisaCategory } from "@/lib/sherpa/types";
import { useSavedCountries } from "@/hooks/useSavedCountries";
import { cn } from "@/lib/utils";

interface ResultBannerProps {
  category: VisaCategory;
  destination: string;
  destinationCode: string;
  destinationFlag: string;
}

const iconMap = {
  CheckCircle,
  Globe,
  Plane,
  Building2,
  XCircle,
  HelpCircle,
};

export function ResultBanner({
  category,
  destination,
  destinationCode,
  destinationFlag,
}: ResultBannerProps) {
  const config = visaCategoryConfig[category];
  const Icon = iconMap[config.icon as keyof typeof iconMap];
  const { isCountrySaved, saveCountry, removeCountry } = useSavedCountries();
  const isSaved = isCountrySaved(destinationCode);

  const handleToggleSave = () => {
    if (isSaved) {
      removeCountry(destinationCode);
    } else {
      saveCountry({
        code: destinationCode,
        name: destination,
        flag: destinationFlag,
      });
    }
  };

  return (
    <Card className={cn("overflow-hidden animate-fade-in", config.bgColor)}>
      <CardContent className="pt-8 pb-6 text-center">
        <div className="flex justify-center mb-4">
          <div
            className={cn(
              "h-16 w-16 rounded-full flex items-center justify-center",
              config.bgColor
            )}
          >
            <Icon className={cn("h-10 w-10", config.color)} />
          </div>
        </div>

        <h1 className={cn("text-3xl font-bold mb-2", config.color)}>
          {config.label}
        </h1>

        <div className="flex items-center justify-center gap-2 text-xl mb-4">
          <span className="text-3xl">{destinationFlag}</span>
          <span className="font-medium">{destination}</span>
        </div>

        <Button
          variant={isSaved ? "secondary" : "outline"}
          size="sm"
          onClick={handleToggleSave}
          className="gap-2"
        >
          <Star
            className={cn(
              "h-4 w-4",
              isSaved ? "fill-yellow-500 text-yellow-500" : ""
            )}
          />
          {isSaved ? "Saved" : "Save Country"}
        </Button>
      </CardContent>
    </Card>
  );
}
