import { X, Plus } from "lucide-react";
import { MethodBadge } from "../atoms/MethodBadge"; // Assuming you created this earlier

export const RequestTabs = ({ activeTab }: { activeTab: string }) => (
  <div className="h-9 flex items-center bg-[#1a1d23] border-b border-slate-800 px-2 gap-1 overflow-x-auto no-scrollbar">
    <div className="h-full border-t-2 border-indigo-500 bg-[#0f1115] px-3 flex items-center gap-3 text-[11px] text-white min-w-[120px] justify-between group">
      <div className="flex items-center gap-2">
        <MethodBadge method="GET" />
        <span className="truncate max-w-[80px]">{activeTab}</span>
      </div>
      <X className="w-3 h-3 opacity-0 group-hover:opacity-40 hover:!opacity-100 cursor-pointer" />
    </div>
    <div className="h-full px-3 flex items-center gap-3 text-[11px] opacity-40 hover:bg-white/5 cursor-pointer">
      <MethodBadge method="POST" />
      <span>Create User</span>
    </div>
    <button className="p-1.5 hover:bg-white/5 rounded-md ml-1 transition-colors">
      <Plus className="w-3.5 h-3.5 opacity-50" />
    </button>
  </div>
);
