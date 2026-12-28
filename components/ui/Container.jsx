import { cn } from "@/lib/cn";

export default function Container({ className, children }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-pad", className)}>{children}</div>;
}
