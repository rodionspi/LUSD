import { PropsWithChildren } from "react";

export function LayoutContainer({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`w-full px-[16px] min-[380px]:px-[16px] min-[640px]:px-[60px] min-[1360px]:px-[60px] min-[1440px]:px-[80px] min-[1920px]:px-[160px] ${className}`}
    >
      {children}
    </div>
  );
}
