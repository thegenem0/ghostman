import { Plus, Search, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";

export const CollectionSidebar = () => (
  <div className="h-full border-r border-slate-800 bg-[#0f1115] flex flex-col">
    <div className="p-3 flex items-center justify-between border-b border-slate-800/50">
      <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
        <span className="text-indigo-400 border-b border-indigo-400 pb-3 -mb-3.5">
          Collections
        </span>
        <span className="opacity-40">History</span>
      </div>
      <Button variant="ghost" size="icon" className="h-5 w-5">
        <Plus className="w-3 h-3" />
      </Button>
    </div>

    <div className="p-2">
      <div className="relative mb-4">
        <Search className="w-3 h-3 absolute left-2 top-2 opacity-30" />
        <Input
          className="h-7 bg-transparent border-slate-800 pl-7 text-[11px]"
          placeholder="Filter"
        />
      </div>

      <div className="space-y-1">
        {["User Auth API", "Payment Gateway", "Cloud Functions"].map((col) => (
          <div
            key={col}
            className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-800/50 group cursor-pointer"
          >
            <Folder className="w-3.5 h-3.5 text-indigo-400 opacity-70" />
            <span className="text-[12px] opacity-80 group-hover:opacity-100">
              {col}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
