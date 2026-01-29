import { AlertTriangle, ExternalLink, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DisclaimerCardProps {
  conditions: string[];
  sources: string[];
  nationalityDependent: boolean;
  lastUpdated: string;
}

export function DisclaimerCard({
  conditions,
  sources,
  nationalityDependent,
  lastUpdated,
}: DisclaimerCardProps) {
  const formattedDate = new Date(lastUpdated).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-4 animate-slide-up">
      {nationalityDependent && (
        <Card className="border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-amber-800 dark:text-amber-200">
                  Requirements May Vary by Nationality
                </p>
                <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                  The visa requirements for this destination depend on your country of origin.
                  The information shown is general and may not apply to your specific situation.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {conditions.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Info className="h-5 w-5" />
              Conditions & Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {conditions.map((condition, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{condition}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card className="bg-muted/50">
        <CardContent className="pt-4">
          <div className="text-xs text-muted-foreground space-y-2">
            <p className="flex items-center gap-1">
              <ExternalLink className="h-3 w-3" />
              Sources: {sources.join(", ")}
            </p>
            <p>Last updated: {formattedDate}</p>
            <p className="pt-2 border-t">
              <strong>Disclaimer:</strong> This information is provided for reference only
              and may not reflect the most current visa policies. Always verify requirements
              with the official embassy or consulate before making travel plans.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
