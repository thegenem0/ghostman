import { CollectionSidebar } from "@/components/organisms/CollectionSidebar";
import { GlobalFooter } from "@/components/organisms/GlobalFooter";
import { GlobalHeader } from "@/components/organisms/GlobalHeader";
import { WorkspaceLayout } from "@/components/templates/WorkspaceLayout";

export default function Dashboard() {
  return (
    <div className="flex flex-col h-full bg-red text-slate-300">
      <WorkspaceLayout
        header={<GlobalHeader brand="FANTOM" />}
        sidebar={<CollectionSidebar />}
        main={<div className="p-4 text-center">Hello</div>}
        footer={<GlobalFooter status="Online" version="v1.0.0" />}
      />
    </div>
  );
}
