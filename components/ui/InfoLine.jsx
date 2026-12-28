import Icon from "./Icon";

/** Icon tile with a line of text: address, phone, email. */
export default function InfoLine({ icon, children }) {
  return (
    <div className="flex items-start gap-3.5 text-[16px] leading-[1.6] text-ink">
      <span className="grid size-[42px] shrink-0 place-items-center rounded-xl bg-sand">
        <Icon name={icon} className="size-[19px] text-fire" />
      </span>
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </div>
  );
}
