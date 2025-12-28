// src/components/molecules/AddressBar.tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export const AddressBar = () => (
  <div className="flex flex-1 border border-slate-700 rounded bg-[#1a1d23] focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all overflow-hidden">
    <Select defaultValue="GET">
      <SelectTrigger className="w-24 border-none bg-transparent h-9 text-[11px] font-bold text-emerald-400 focus:ring-0">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-slate-900 border-slate-800">
        <SelectItem value="GET" className="text-emerald-400 font-bold">
          GET
        </SelectItem>
        <SelectItem value="POST" className="text-blue-400 font-bold">
          POST
        </SelectItem>
      </SelectContent>
    </Select>
    <div className="w-[1px] h-4 bg-slate-700 self-center" />
    <Input
      className="border-none bg-transparent h-9 text-xs focus-visible:ring-0 placeholder:text-slate-600"
      placeholder="https://api.aether.sh/v1/endpoint"
    />
  </div>
);
