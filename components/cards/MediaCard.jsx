import Image from "next/image";
import { cn } from "@/lib/cn";
import SmartLink from "@/components/ui/SmartLink";

/** Image on top, title and details below. `overlay` sits on the image (date, play button). */
export default function MediaCard({ href, image, title, overlay, imageClassName = "h-[170px]", children }) {
  const Tag = href ? SmartLink : "article";
  return (
    <Tag
      {...(href && { href })}
      className="group block h-full overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_26px_44px_-16px_rgba(5,47,58,.3)]"
    >
      <div className={cn("relative overflow-hidden", imageClassName)}>
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 420px"
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
        />
        {overlay}
      </div>
      <div className="flex flex-col gap-2.5 px-6 pt-[22px] pb-[26px]">
        <h4 className="text-[20px] leading-[1.45] font-bold text-navy-900">{title}</h4>
        {children}
      </div>
    </Tag>
  );
}
