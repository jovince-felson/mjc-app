import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/lib/api";

const road = "absolute bg-white shadow-[0_0_0_1px_#c6dada]";

/** Illustrated map placeholder with a pin on the church. */
export default async function LocationMap({ lang }) {
  const { church } = await getContent(lang);
  return (
    <Reveal className="relative mt-7 h-[380px] overflow-hidden rounded-[26px] bg-[#e2eeee]">
      <div className="absolute inset-0 bg-[linear-gradient(#cfe2e2_1px,transparent_1px),linear-gradient(90deg,#cfe2e2_1px,transparent_1px)] bg-size-[46px_46px]" />
      <div className={`${road} inset-x-0 top-[44%] h-[18px]`} />
      <div className={`${road} inset-y-0 left-[38%] w-3.5`} />
      <div className={`${road} inset-y-0 left-[62%] w-2.5 -skew-x-14`} />
      <div className="absolute top-[46%] left-1/2 flex -translate-x-1/2 -translate-y-full animate-drop flex-col items-center">
        <div className="grid size-[54px] -rotate-45 place-items-center rounded-[50%_50%_50%_0] bg-fire shadow-[0_10px_20px_rgba(184,35,43,.4)]">
          <Logo className="size-[38px] rotate-45 p-1" />
        </div>
        <span className="mt-2.5 rounded-full bg-navy-900 px-3.5 py-1.5 text-[14px] whitespace-nowrap text-white">{church.name}</span>
      </div>
    </Reveal>
  );
}
