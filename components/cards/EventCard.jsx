import { useLang } from "@/components/LangProvider";
import Icon from "@/components/ui/Icon";
import { monthAndDay } from "@/lib/schedule";
import MediaCard from "./MediaCard";

export default function EventCard({ event, image }) {
  const lang = useLang();
  const { date } = event;
  return (
    <MediaCard
      image={image}
      title={event.title}
      overlay={
        <div className="absolute top-[18px] left-[18px] rounded-2xl bg-white px-3.5 py-2 text-center shadow-[0_8px_20px_rgba(0,0,0,.15)]">
          <b className="block text-[28px] leading-[1.1] text-fire">{date.getDate()}</b>
          <small className="text-[12px] font-bold tracking-[.08em] text-navy-900">
            {monthAndDay(date, lang)}
          </small>
        </div>
      }
    >
      <div className="flex items-center gap-2 text-[15px] font-semibold text-navy-600">
        <Icon name="clock" className="size-[17px] shrink-0" />
        {event.t}
      </div>
      <div className="text-[13.5px] text-muted">
        {[event.when, event.subtitle].filter(Boolean).join(" · ")}
      </div>
    </MediaCard>
  );
}
