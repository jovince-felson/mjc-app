import Eyebrow from "@/components/ui/Eyebrow";

export default function ContactCard({ eyebrow, title, children }) {
  return (
    <div className="flex h-full flex-col items-start gap-[18px] rounded-[26px] border border-line bg-white px-5 py-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-16px_rgba(5,47,58,.25)] sm:p-9">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h3 className="text-[24px] font-bold text-navy-900">{title}</h3>
      {children}
    </div>
  );
}
