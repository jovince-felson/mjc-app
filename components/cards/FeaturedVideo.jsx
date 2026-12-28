"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import LiveDot from "@/components/ui/LiveDot";
import SmartLink from "@/components/ui/SmartLink";

const FRAME = "relative block h-[300px] w-full overflow-hidden rounded-3xl bg-navy-900 text-left text-white sm:h-[460px]";

/** Large video card. With `videoId` (YouTube) a click plays it in place; otherwise it opens `href`. */
export default function FeaturedVideo({ href, videoId, image, tag, title, text }) {
  const [playing, setPlaying] = useState(false);

  if (videoId && playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        // YouTube refuses to play when it cannot see which website embeds the video
        referrerPolicy="strict-origin-when-cross-origin"
        className={FRAME}
      />
    );
  }

  const Tag = videoId ? "button" : SmartLink;
  return (
    <Tag {...(videoId ? { type: "button", onClick: () => setPlaying(true) } : { href })} className={`group ${FRAME}`}>
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width: 1100px) 100vw, 760px"
        className="object-cover opacity-85 transition-[scale,opacity] duration-1000 ease-out group-hover:scale-106 group-hover:opacity-65"
      />
      <span className="absolute top-[32%] left-1/2 grid size-16 -translate-1/2 animate-ring place-items-center rounded-full bg-fire transition-[scale] duration-400 ease-out group-hover:scale-110 sm:top-1/2 sm:size-[84px]">
        <Icon name="play" className="ml-1 size-[30px]" />
      </span>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-900/95 to-navy-900/0 p-5 sm:p-7">
        {tag && (
          <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[.1em] text-[#ff6b6b]">
            <LiveDot />
            {tag}
          </span>
        )}
        <h4 className="mt-3 text-[20px] font-bold sm:text-[24px]">{title}</h4>
        <p className="text-[14.5px] opacity-70">{text}</p>
      </div>
    </Tag>
  );
}
