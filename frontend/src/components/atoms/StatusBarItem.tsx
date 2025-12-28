import { cn } from "@/lib/utils";

export const StatusBarItem = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "flex items-center gap-1.5 px-2 py-0.5 hover:bg-white/5 cursor-default transition-colors",
      className,
    )}
  >
    {children}
  </div>
)
