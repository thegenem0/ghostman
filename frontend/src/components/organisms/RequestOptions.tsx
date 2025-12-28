import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const RequestOptionsTabs = () => (
  <Tabs defaultValue="params" className="w-full">
    <TabsList className="bg-transparent h-auto p-0 justify-start gap-6 border-b border-slate-800 rounded-none w-full">
      {["Params", "Authorization", "Headers", "Body", "Settings"].map((tab) => (
        <TabsTrigger
          key={tab}
          value={tab.toLowerCase()}
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:bg-transparent data-[state=active]:text-indigo-100 px-0 pb-2 text-[11px] uppercase tracking-wide opacity-60 data-[state=active]:opacity-100 transition-all"
        >
          {tab}{" "}
          {tab === "Headers" && (
            <span className="ml-1 text-[9px] text-indigo-400 font-bold">
              (2)
            </span>
          )}
        </TabsTrigger>
      ))}
    </TabsList>
    <TabsContent value="params" className="mt-0 pt-4">
      {/* Table implementation goes here */}
      <div className="text-[11px] opacity-40 italic p-4 border border-dashed border-slate-800 rounded text-center">
        No Query Parameters defined.
      </div>
    </TabsContent>
    {/* Add other TabsContent for Body, Auth, etc. */}
  </Tabs>
);
