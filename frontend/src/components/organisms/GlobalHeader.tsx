import { Search, Settings, Bell, User, Ghost } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface GlobalHeaderProps {
  brand: string;
}

export const GlobalHeader = ({ brand }: GlobalHeaderProps) => (
  <header className="h-20 border-b border-slate-800 flex items-center px-3 justify-between bg-[#1a1d23] [--wails-draggable:drag]">
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-500 rounded flex items-center justify-center">
          <Ghost className="w-12 h-12 fill-white" />
        </div>
        <span className="text-md font-bold tracking-tighter text-indigo-100 uppercase">
          {brand}
        </span>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <div className="relative">
        <Search className="w-3 h-3 absolute left-2 top-2 opacity-40" />
        <Input
          className="h-7 w-48 bg-slate-900/50 border-slate-800 pl-7 text-[11px] focus-visible:ring-indigo-500/30"
          placeholder="Search..."
        />
      </div>
      <Button variant="ghost" size="icon" className="h-7 w-7 opacity-60">
        <Bell className="w-3.5 h-3.5" />
      </Button>
      <Button variant="ghost" size="icon" className="h-7 w-7 opacity-60">
        <Settings className="w-3.5 h-3.5" />
      </Button>
      <div className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center ml-2">
        <User className="w-3.5 h-3.5 text-indigo-300" />
      </div>
    </div>
  </header>
);
