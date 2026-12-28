import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import LiveDot from "@/components/ui/LiveDot";
import SmartLink from "@/components/ui/SmartLink";
import { getContent } from "@/lib/api";
import { telHref } from "@/lib/site";
import LangSwitch from "./LangSwitch";

const item = "items-center gap-2 opacity-92";
const icon = "size-[15px] shrink-0 text-mint";

export default async function UtilityBar({ lang }) {
  const { church, live } = await getContent(lang);
  return (
    <div className="bg-navy-950 text-[13.5px] text-white">
      <Container className="flex h-9 items-center justify-between gap-6 sm:h-10">
        <div className="flex items-center gap-7">
          <a className={`flex ${item}`} href={telHref(church.phone)}>
            <Icon name="phone" className={icon} />
            {church.phone}
          </a>
          <a className={`hidden lg:flex ${item}`} href={`mailto:${church.email}`}>
            <Icon name="mail" className={icon} />
            {church.email}
          </a>
          <span className={`hidden lg:flex ${item}`}>
            <Icon name="pin" className={icon} />
            {church.shortAddress}
          </span>
        </div>
        <div className="flex items-center gap-5">
          {live.now && (
            <SmartLink className="hidden items-center gap-2 text-[12.5px] font-semibold sm:flex" href="/sermons">
              <LiveDot />
              LIVE · {church.en}
            </SmartLink>
          )}
          <LangSwitch className="text-[13px]" />
        </div>
      </Container>
    </div>
  );
}
