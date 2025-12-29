import React from "react";
import clsx from "clsx";

// shadcn/ui convention: reusable radix + tailwind components live in /components/ui
export function Card({ className, ...props }) {
  return (
    <div
      className={clsx(
        "rounded-xl border bg-card text-card-foreground shadow",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return (
    <div className={clsx("flex flex-col gap-1.5 p-6", className)} {...props} />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={clsx("text-2xl font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <p className={clsx("text-sm text-muted-foreground", className)} {...props} />
  );
}

export function CardContent({ className, ...props }) {
  return (
    <div className={clsx("p-6 pt-0", className)} {...props} />
  );
}

export function CardFooter({ className, ...props }) {
  return (
    <div className={clsx("flex items-center p-6 pt-0", className)} {...props} />
  );
}

export function CardAction({ className, ...props }) {
  return (
    <div className={clsx("pt-2", className)} {...props} />
  );
}
