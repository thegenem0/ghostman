import { Globe, Cpu } from "lucide-react";
import { StatusBarItem } from "../atoms/StatusBarItem";

interface GlobalFooterProps {
  status: string;
  version: string;
}

export const GlobalFooter = ({ status, version }: GlobalFooterProps) => (
  <footer className="h-6 border-t border-slate-800 bg-[#1a1d23] flex items-center px-3 justify-between text-[10px] font-medium opacity-60 select-none">
    <div className="flex items-center h-full">
      <StatusBarItem className="text-emerald-400">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        {status}
      </StatusBarItem>
      <div className="w-[1px] h-3 bg-slate-800 mx-1" />
      <StatusBarItem>
        <Globe className="w-3 h-3" />
        Public Workspace
      </StatusBarItem>
    </div>

    <div className="flex items-center h-full">
      <StatusBarItem>
        <Cpu className="w-3 h-3" />
        System: Native (Wails)
      </StatusBarItem>
      <div className="w-[1px] h-3 bg-slate-800 mx-1" />
      <StatusBarItem>{version}</StatusBarItem>
    </div>
  </footer>
);
