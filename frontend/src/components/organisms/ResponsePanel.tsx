/* eslint-disable @typescript-eslint/no-explicit-any */
import { Globe } from "lucide-react";

export const ResponsePanel = ({ data }: { data?: any }) => (
  <div className="flex-1 flex flex-col min-h-0 bg-[#0c0e12] border-t border-slate-800">
    <div className="h-9 border-b border-slate-800/50 flex items-center justify-between px-4">
      <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">
        Response
      </span>
      {data && (
        <div className="flex gap-4 text-[10px] font-mono">
          <span className="text-emerald-500">200 OK</span>
          <span className="text-blue-400">142ms</span>
        </div>
      )}
    </div>
    {!data ? (
      <div className="flex-1 flex flex-col items-center justify-center opacity-20">
        <Globe className="w-12 h-12 mb-4 stroke-1" />
        <p className="text-xs">Send a request to see the response</p>
      </div>
    ) : (
      <pre className="p-4 text-[12px] font-mono text-indigo-200 overflow-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    )}
  </div>
);
