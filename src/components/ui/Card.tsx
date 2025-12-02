"use client";

import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "balboa" | "white";
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", variant = "balboa", hover = true, children, ...props }, ref) => {
    const baseStyles = "rounded-2xl overflow-hidden";

    const variants = {
      balboa: "bg-balboa",
      white: "bg-white",
    };

    const hoverStyles = hover
      ? "transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      : "";

    const shadowStyles = "shadow-[0_4px_20px_rgba(0,0,0,0.06)]";

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${shadowStyles} ${hoverStyles} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;

