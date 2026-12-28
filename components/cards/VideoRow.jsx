import Image from "next/image";
import { cn } from "@/lib/cn";
import Icon from "@/components/ui/Icon";
import SmartLink from "@/components/ui/SmartLink";

/** Compact video entry. Image and link are optional. */
export default function VideoRow({ href, image, label, title, text }) {
  const Tag = href ? SmartLink : "div";
  return (
    <Tag
      {...(href && { href })}
      className={cn(
        "grid items-center gap-3.5 rounded-[18px] border border-line bg-white p-3 transition-all duration-450 ease-out hover:-translate-x-2 hover:shadow-[0_16px_30px_-10px_rgba(5,47,58,.2)] sm:gap-[18px]",
        image && "grid-cols-[110px_minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)]",
      )}
    >
      {image && (
        <div className="relative h-20 overflow-hidden rounded-xl sm:h-[92px]">
          <Image src={image} alt="" fill sizes="150px" className="object-cover" />
          <div className="absolute inset-0 grid place-items-center bg-navy-900/35 text-white">
            <Icon name="play" className="size-[26px]" />
          </div>
        </div>
      )}
      <div>
        <small className="text-[11.5px] font-bold tracking-[.12em] text-fire">{label}</small>
        <h5 className="mt-1 mb-0.5 text-[17px] leading-[1.4] font-bold text-navy-900">{title}</h5>
        <p className="text-[13.5px] text-muted">{text}</p>
      </div>
    </Tag>
  );
}
