import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { translator } from "@/lib/i18n";

export default function CtaBand({ lang }) {
  const t = translator(lang);
  return (
    <Reveal className="relative z-2 mx-pad overflow-hidden rounded-[32px] bg-navy-900 px-7 py-10 text-white sm:p-[70px]">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25 transition-transform duration-6000 ease-[ease] group-hover/reveal:scale-108"
      />
      <div className="relative flex flex-wrap items-center justify-between gap-[30px]">
        <div>
          <h3 className="text-[26px] leading-[1.4] font-bold sm:text-[36px]">
            {t("இந்த ஞாயிறு எங்களுடன் ஆராதிக்க வாருங்கள்", "Come and worship with us this Sunday")}
          </h3>
          <p className="mt-1.5 text-[17px] opacity-75">
            {t("முதல் ஆராதனை காலை 5.00 மணிக்கு. உங்கள் குடும்பத்தோடு வருக!", "The first service is at 5:00 AM. Bring your family!")}
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button href="/worship" icon="arrow">
            {t("ஆராதனை நேரங்கள்", "Worship times")}
          </Button>
          <Button href="/contact" variant="ghost" icon="pin">
            {t("வழி காட்டு", "Get directions")}
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
