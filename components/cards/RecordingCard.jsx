import Icon from "@/components/ui/Icon";
import MediaCard from "./MediaCard";

export default function RecordingCard({ href, image, title, note }) {
  return (
    <MediaCard
      href={href}
      image={image}
      title={title}
      imageClassName="h-[200px]"
      overlay={
        <span className="absolute top-1/2 left-1/2 grid size-[60px] -translate-1/2 place-items-center rounded-full bg-fire text-white">
          <Icon name="play" className="ml-[3px] size-[22px]" />
        </span>
      }
    >
      <div className="text-[13.5px] text-muted">{note}</div>
    </MediaCard>
  );
}
