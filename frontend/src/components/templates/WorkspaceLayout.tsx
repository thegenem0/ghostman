// src/components/templates/WorkspaceLayout.tsx
import { SimpleSplit } from "../ui/simple-split";

interface WorkspaceLayoutProps {
  sidebar: React.ReactNode;
  main: React.ReactNode;
  footer: React.ReactNode;
  header: React.ReactNode;
}

export const WorkspaceLayout = ({
  sidebar,
  main,
  footer,
  header,
}: WorkspaceLayoutProps) => (
  <div className="flex flex-col h-full bg-background text-slate-300">
    {header}
    <div className="flex-1 min-h-0">
      <SimpleSplit
        left={sidebar}
        right={main}
        defaultLeftWidth={256}
        minLeftWidth={200}
        maxLeftWidth={600}
      />
    </div>
    {footer}
  </div>
);
