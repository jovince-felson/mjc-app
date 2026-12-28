import Image from "next/image";
import { LOGO } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Ministry logo on a white circle. The logo is transparent, so it needs the white. */
export default function Logo({ className, alt = "", ...props }) {
  return (
    <Image
      src={LOGO}
      alt={alt}
      width={386}
      height={392}
      sizes="220px"
      className={cn("rounded-full bg-white object-contain", className)}
      {...props}
    />
  );
}
