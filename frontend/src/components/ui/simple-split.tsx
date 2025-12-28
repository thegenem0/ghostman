import React, { useRef, useState } from "react";

interface SimpleSplitProps {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultLeftWidth?: number; // in pixels
  minLeftWidth?: number;
  maxLeftWidth?: number;
}

export const SimpleSplit: React.FC<SimpleSplitProps> = ({
  left,
  right,
  defaultLeftWidth = 256,
  minLeftWidth = 200,
  maxLeftWidth = 600,
}) => 
  const [leftWidth, setLeftWidth] = useState(defaultLeftWidth);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDraggingRef.current || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const newWidth = e.clientX - containerRect.left;

    // Clamp between min and max
    const clampedWidth = Math.max(
      minLeftWidth,
      Math.min(maxLeftWidth, newWidth)
    );

    setLeftWidth(clampedWidth);
  };

  const handleMouseUp = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }
  };

  React.useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div ref={containerRef} className="flex h-full">
      {/* Left pane */}
      <div
        style={{ width: `${leftWidth}px` }}
        className="flex-shrink-0 overflow-y-auto border-r border-slate-800"
      >
        {left}
      </div>

      {/* Divider */}
      <div
        onMouseDown={handleMouseDown}
        className="w-[1px] flex-shrink-0 bg-slate-800 hover:bg-indigo-500/40 cursor-col-resize transition-colors"
      />

      {/* Right pane */}
      <div className="flex-1 overflow-y-auto min-w-0">{right}</div>
    </div>
  );
};
