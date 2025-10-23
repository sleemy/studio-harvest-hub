import { Sprout, type LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

export const Icons = {
  Logo: ({ className, ...props }: LucideProps) => (
    <div className={cn("flex items-center gap-2", className)}>
      <Sprout className="h-6 w-6 text-primary" {...props} />
      <span className="font-headline text-lg font-bold">Harvest Hub</span>
    </div>
  ),
};
