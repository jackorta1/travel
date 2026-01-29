"use client";

import { useState } from "react";
import { CheckCircle2, Circle, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DocumentChecklistProps {
  documents: string[];
}

export function DocumentChecklist({ documents }: DocumentChecklistProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggleItem = (index: number) => {
    setChecked((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <Card className="animate-slide-up">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Documents Needed
          </CardTitle>
          <span className="text-sm text-muted-foreground">
            {checkedCount}/{documents.length} ready
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {documents.map((doc, index) => (
          <button
            key={index}
            onClick={() => toggleItem(index)}
            className={cn(
              "flex items-center gap-3 w-full p-3 rounded-lg text-left transition-colors",
              checked[index]
                ? "bg-green-50 dark:bg-green-900/20"
                : "hover:bg-accent"
            )}
          >
            {checked[index] ? (
              <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
            )}
            <span
              className={cn(
                "text-sm",
                checked[index] && "line-through text-muted-foreground"
              )}
            >
              {doc}
            </span>
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
