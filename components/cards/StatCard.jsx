import CountUp from "@/components/ui/CountUp";

export default function StatCard({ value, label }) {
  return (
    <div className="flex h-full items-center gap-3.5 rounded-[18px] border border-line bg-white px-[18px] py-3 transition-all duration-400 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_30px_rgba(5,47,58,.08)] sm:block sm:px-[22px] sm:py-[18px] lg:px-2.5 lg:py-3.5 nav:px-[22px] nav:py-[18px]">
      <b className="block text-[30px] leading-[1.2] font-semibold text-fire sm:text-[40px]">
        <CountUp to={value} />
      </b>
      <span className="text-[15px] font-semibold wrap-anywhere text-navy-900 sm:text-[14.5px] lg:text-[12px] nav:text-[14.5px]">{label}</span>
    </div>
  );
}
