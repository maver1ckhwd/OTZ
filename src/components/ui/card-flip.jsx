"use client";

import React from "react";

export function CardFlip({ children, className = "", isFlipped = false }) {
  return (
    <div className={`perspective-1000 ${className}`}>
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-700 ease-in-out ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export function CardFlipFront({ children, className = "" }) {
  return (
    <div className={`backface-hidden w-full h-full ${className}`}>
      {children}
    </div>
  );
}

export function CardFlipBack({ children, className = "" }) {
  return (
    <div className={`backface-hidden rotate-y-180 absolute inset-0 w-full h-full ${className}`}>
      {children}
    </div>
  );
}

export function CardFlipHeader({ children, className = "" }) {
  return <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>;
}

export function CardFlipTitle({ children, className = "" }) {
  return <h3 className={`text-xl font-bold tracking-tight ${className}`}>{children}</h3>;
}

export function CardFlipDescription({ children, className = "" }) {
  return <p className={`text-sm text-slate-500 dark:text-slate-400 ${className}`}>{children}</p>;
}

export function CardFlipContent({ children, className = "" }) {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
}

export function CardFlipFooter({ children, className = "" }) {
  return <div className={`flex items-center p-6 pt-0 ${className}`}>{children}</div>;
}
