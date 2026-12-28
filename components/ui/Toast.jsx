import { cn } from "@/lib/cn";
import Icon from "./Icon";

export default function Toast({ show, children }) {
  return (
    <div
      role="status"
      className={cn(
        "fixed bottom-[30px] left-1/2 z-100 flex w-max max-w-[92vw] -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-navy-900 px-6 py-4 font-semibold text-white transition-all duration-600 ease-out",
        show ? "visible translate-y-0 opacity-100" : "invisible translate-y-[120px] opacity-0",
      )}
    >
      <Icon name="check" className="size-5 shrink-0 text-[#f2b544]" />
      {show && children}
    </div>
  );
}
