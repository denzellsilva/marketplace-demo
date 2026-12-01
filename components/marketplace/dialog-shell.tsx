import type { ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

type DialogShellProps = {
  labelledBy: string;
  onClose: () => void;
  className: string;
  children: ReactNode;
};

export function DialogShell({
  labelledBy,
  onClose,
  className,
  children,
}: DialogShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17212b]/55 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative ${className}`}
      >
        <Button
          variant="outline"
          size="icon"
          className="absolute right-4 top-4 z-10 rounded-full border-white/60 bg-white/90 shadow-sm"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X className="size-4" />
        </Button>
        {children}
      </section>
    </div>
  );
}
