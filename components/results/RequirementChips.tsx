import { Clock, Repeat, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface RequirementChipsProps {
  maxStay: number | null;
  entryType: "single" | "multiple" | "unknown";
  prRequired: boolean;
}

export function RequirementChips({ maxStay, entryType, prRequired }: RequirementChipsProps) {
  return (
    <div className="grid grid-cols-3 gap-3 animate-slide-up">
      <Card>
        <CardContent className="p-4 text-center">
          <Clock className="h-5 w-5 mx-auto mb-2 text-primary" />
          <p className="text-xs text-muted-foreground">Max Stay</p>
          <p className="font-semibold">
            {maxStay ? `${maxStay} days` : "Varies"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 text-center">
          <Repeat className="h-5 w-5 mx-auto mb-2 text-primary" />
          <p className="text-xs text-muted-foreground">Entry Type</p>
          <p className="font-semibold capitalize">
            {entryType === "unknown" ? "Varies" : entryType}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 text-center">
          <CreditCard className="h-5 w-5 mx-auto mb-2 text-primary" />
          <p className="text-xs text-muted-foreground">PR Required</p>
          <p className={cn("font-semibold", prRequired ? "text-amber-600" : "text-green-600")}>
            {prRequired ? "Yes" : "No"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
