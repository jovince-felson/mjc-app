import Icon from "@/components/ui/Icon";

export default function TestimonyCard({ title, text, author, initial, note }) {
  return (
    <div className="flex w-[300px] shrink-0 flex-col gap-[18px] rounded-3xl border border-white/10 bg-white/6 p-[30px] sm:w-[420px]">
      <Icon name="quote" className="size-[34px] text-mint" />
      <div>
        <b className="text-[19px]">{title}</b>
        <p className="mt-2 text-[17px] leading-[1.7] text-white/88">{text}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint font-bold text-navy-900">{initial || author.slice(0, 1)}</span>
        <div>
          <b className="block">{author}</b>
          <small className="text-[11px] tracking-[.1em] text-mint opacity-60">{note}</small>
        </div>
      </div>
    </div>
  );
}
