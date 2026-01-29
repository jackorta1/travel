"use client";

import Link from "next/link";
import { Clock, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRecentSearches } from "@/hooks/useRecentSearches";
import { getCountryByCode } from "@/lib/countries";
import { DOCUMENT_TYPES } from "@/lib/sherpa/types";

export function RecentSearches() {
  const { searches, removeSearch, clearSearches } = useRecentSearches();

  if (searches.length === 0) return null;

  const getDocumentLabel = (type: string) => {
    const doc = DOCUMENT_TYPES.find((d) => d.value === type);
    return doc?.label ?? type;
  };

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <Card className="animate-slide-up">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Searches
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSearches}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {searches.map((search) => {
          const country = getCountryByCode(search.destinationCode);
          return (
            <div
              key={search.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors group"
            >
              <Link
                href={`/results?destination=${search.destinationCode}&documentType=${search.documentType}`}
                className="flex-1 flex items-center gap-3 min-w-0"
              >
                <span className="text-2xl">{country?.flag ?? "🌍"}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{search.destination}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {getDocumentLabel(search.documentType)}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatTime(search.timestamp)}
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.preventDefault();
                  removeSearch(search.id);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
