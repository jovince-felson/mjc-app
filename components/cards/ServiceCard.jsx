import Icon from "@/components/ui/Icon";

/** Numbered card that fills with navy on hover. */
export default function ServiceCard({ icon, number, eyebrow, title, note, noteIcon }) {
  return (
    <article className="group relative isolate flex h-full min-h-[220px] flex-col gap-3.5 overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-[0_6px_16px_rgba(5,47,58,.05)] transition-all duration-500 ease-out before:absolute before:inset-0 before:-z-1 before:translate-y-[101%] before:bg-navy-900 before:transition-transform before:duration-550 before:ease-out before:content-[''] hover:-translate-y-2.5 hover:border-transparent hover:shadow-[0_30px_50px_-12px_rgba(5,47,58,.35)] hover:before:translate-y-0 sm:min-h-[300px]">
      <div className="flex items-center justify-between">
        <span className="grid size-[46px] place-items-center rounded-full bg-sand transition-colors duration-400 group-hover:bg-fire">
          <Icon
            name={icon}
            className="size-[22px] text-fire transition-[color,rotate] duration-600 ease-out group-hover:rotate-90 group-hover:text-white"
          />
        </span>
        <span className="text-[34px] font-semibold text-line transition-colors duration-400 group-hover:text-mint">{number}</span>
      </div>
      <span className="mt-auto min-h-[1em] text-[12px] font-bold tracking-[.14em] text-fire uppercase transition-colors duration-400 group-hover:text-mint">
        {eyebrow}
      </span>
      <h3 className="text-[22px] leading-[1.4] font-bold text-navy-900 transition-colors duration-400 group-hover:text-white">{title}</h3>
      <span className="flex items-center gap-2 text-[17px] font-semibold text-navy-600 transition-colors duration-400 group-hover:text-white">
        {noteIcon && <Icon name={noteIcon} className="size-[18px] shrink-0" />}
        {note}
      </span>
    </article>
  );
}
