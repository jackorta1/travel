import { Plane, Shield, Clock } from "lucide-react";

export function HeroSection() {
  return (
    <div className="text-center space-y-4 py-8 animate-fade-in">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        Check Visa Requirements
      </h1>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
        Find out if you need a visa for your next destination. Specialized for Refugee Travel Document holders.
      </p>
      <div className="flex flex-wrap justify-center gap-6 pt-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" />
          <span>Accurate info</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          <span>Updated regularly</span>
        </div>
        <div className="flex items-center gap-2">
          <Plane className="h-4 w-4 text-primary" />
          <span>190+ countries</span>
        </div>
      </div>
    </div>
  );
}
