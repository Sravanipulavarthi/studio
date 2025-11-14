import React from "react";
import { cn } from "@/lib/utils";
import { CaseStatus } from "@/lib/data";
import { CheckCircle2 } from "lucide-react";

interface CaseTimelineProps {
  steps: CaseStatus[];
  currentStep: CaseStatus;
  className?: string;
}

export function CaseTimeline({
  steps,
  currentStep,
  className,
}: CaseTimelineProps) {
  const currentStepIndex = steps.indexOf(currentStep);

  return (
    <div className={cn("flex items-center w-full", className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStepIndex;
        const isCurrent = index === currentStepIndex;

        return (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "h-6 w-6 rounded-full flex items-center justify-center transition-all duration-300",
                  isCompleted ? "bg-green-500 text-white" : "",
                  isCurrent ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2" : "",
                  !isCompleted && !isCurrent ? "bg-muted border-2" : ""
                )}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <span className={cn("text-xs font-bold", isCurrent ? 'text-primary-foreground' : 'text-muted-foreground')}>{index + 1}</span>
                )}
              </div>
              <p
                className={cn(
                  "text-xs mt-2 text-center",
                  isCurrent ? "font-bold text-primary" : "text-muted-foreground"
                )}
              >
                {step}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-1 mx-2 rounded-full">
                <div className={cn("h-full rounded-full", isCompleted ? "bg-green-500" : "bg-muted")}></div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
