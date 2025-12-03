import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export function Button({ asChild, className = "", ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={`
        px-4 py-2
        rounded-lg
        bg-blue-600
        text-white
        font-medium
        hover:bg-blue-700
        transition
        ${className}
      `}
      {...props}
    />
  );
}
