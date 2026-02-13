import { CheckCircle, Circle, Package, Rocket, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/types";

const timelineSteps: { status: OrderStatus; icon: React.ReactNode }[] = [
  { status: "Ordered", icon: <CheckCircle /> },
  { status: "Packed", icon: <Package /> },
  { status: "Shipped", icon: <Rocket /> },
  { status: "Out for delivery", icon: <Truck /> },
  { status: "Delivered", icon: <CheckCircle /> },
];

interface TrackingTimelineProps {
  status: OrderStatus;
}

export function TrackingTimeline({ status }: TrackingTimelineProps) {
  const currentStatusIndex = timelineSteps.findIndex(
    (step) => step.status === status
  );

  return (
    <div className="w-full">
      <div className="flex justify-between items-center">
        {timelineSteps.map((step, index) => {
          const isCompleted = index <= currentStatusIndex;
          const isCurrent = index === currentStatusIndex;
          
          return (
            <div key={step.status} className="flex-1 flex flex-col items-center relative">
              <div className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center transition-colors",
                  isCompleted ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              )}>
                {step.icon}
              </div>
              <p className={cn(
                  "mt-2 text-xs md:text-sm text-center",
                  isCurrent ? "font-bold text-primary" : "text-muted-foreground"
              )}>
                {step.status}
              </p>
              {index < timelineSteps.length - 1 && (
                <div className={cn(
                    "absolute top-5 left-1/2 w-full h-1 -translate-y-1/2 -z-10",
                    index < currentStatusIndex ? "bg-primary" : "bg-secondary"
                )} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
