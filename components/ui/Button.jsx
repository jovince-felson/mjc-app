import { cn } from "@/lib/cn";
import Icon from "./Icon";
import SmartLink from "./SmartLink";

const VARIANTS = {
  primary: "bg-fire text-white hover:bg-navy-950 hover:shadow-[0_10px_24px_rgba(5,47,58,.35)]",
  ghost: "border-[1.5px] border-white/60 text-white hover:border-white hover:bg-white hover:text-navy-900",
  dark: "bg-navy-900 text-white hover:bg-navy-600",
};

const SIZES = {
  md: "py-[15px] pr-6 pl-7 text-[16px]",
  nav: "px-5 py-3 text-[15px] nav:px-4 nav:py-[11px] nav:text-[13.5px] 2xl:px-6 2xl:py-[13px] 2xl:text-[15px]",
};

/** Pill button. Renders a link when `href` is given, otherwise a <button>. */
export default function Button({ href, variant = "primary", size = "md", icon, className, children, ...props }) {
  const Tag = href ? SmartLink : "button";
  return (
    <Tag
      {...(href && { href })}
      className={cn(
        "group/btn inline-flex items-center gap-2.5 rounded-full font-semibold transition-all duration-300 ease-out hover:gap-4 active:scale-97 sm:whitespace-nowrap",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    >
      {children}
      {icon && (
        <Icon
          name={icon}
          className={cn(
            "size-[18px] shrink-0 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5",
            size === "nav" && "hidden xl:block",
          )}
        />
      )}
    </Tag>
  );
}
