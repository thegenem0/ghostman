import { cn } from "@/lib/utils";

const methodStyles = {
  GET: "text-emerald-400",
  POST: "text-blue-400",
  PUT: "text-amber-400",
  DELETE: "text-rose-500",
  PATCH: "text-violet-400",
};

export const MethodBadge = ({
  method,
}: {
  method: keyof typeof methodStyles;
}) => (
  <span className={cn("font-bold font-mono text-[11px]", methodStyles[method])}>
    {method}
  </span>
);
