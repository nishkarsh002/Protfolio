"use client";
import React from "react";
import { cn } from "@/lib/utils";

// PinContainer kept for potential reuse elsewhere
export const PinContainer = ({
  children,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  title?: string;
  href?: string;
  className?: string;
  containerClassName?: string;
}) => {
  return (
    <div className={cn("relative z-50 cursor-pointer", containerClassName)}>
      <div className={cn("relative z-50", className)}>{children}</div>
    </div>
  );
};
