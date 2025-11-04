import React from "react";
import { cn } from "@/lib/utils";
type AppLayoutProps = {
  children: React.ReactNode;
  className?: string;
};
export function AppLayout({ children, className }: AppLayoutProps): JSX.Element {
  return (
    <div className={cn("min-h-screen w-full", className)}>
      {children}
    </div>
  );
}