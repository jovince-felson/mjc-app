"use client";

import { useEffect, useState, useTransition } from "react";
import { useT } from "@/components/LangProvider";
import { submitPrayer } from "@/app/actions";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Toast from "@/components/ui/Toast";
import { cn } from "@/lib/cn";

// The admin panel always gets both languages; the English page shows only the second part
const NEEDS = [
  ["சுகம்", "Healing"],
  ["குடும்பம்", "Family"],
  ["வேலை", "Job"],
  ["படிப்பு", "Studies"],
  ["திருமணம்", "Marriage"],
  ["மற்றவை", "Other"],
].map(([ta, en]) => ({ value: `${ta} · ${en}`, en }));

/** Labelled input, select or textarea, chosen with `as`. */
function Field({ label, as: Tag = "input", full = false, className, ...props }) {
  return (
    <label className={cn("flex min-w-0 flex-col gap-2", full && "sm:col-span-full")}>
      <span className="text-[14px] font-semibold text-navy-900">{label}</span>
      <Tag
        className={cn(
          "w-full min-w-0 rounded-[14px] border-[1.5px] border-line bg-paper px-4 py-3.5 text-[15.5px] text-ink transition-all duration-300 outline-none focus:border-fire focus:bg-white focus:shadow-[0_0_0_4px_rgba(184,35,43,.12)]",
          className,
        )}
        {...props}
      />
    </label>
  );
}

export default function PrayerForm({ phone }) {
  const t = useT();
  const errors = {
    limited: t("சற்று நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.", "Please try again after some time."),
    failed: t("விண்ணப்பத்தை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.", "Your request could not be sent. Please try again."),
  };
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 3500);
    return () => clearTimeout(timer);
  }, [sent]);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    startTransition(async () => {
      // A failed call (no internet) rejects; treat it like a refused one
      const result = await submitPrayer(new FormData(form)).catch(() => "failed");
      setError(result === "ok" ? null : errors[result]);
      if (result !== "ok") return; // keep what the visitor typed
      form.reset();
      setSent(true);
    });
  };

  return (
    <>
      <Reveal
        as="form"
        variant="right"
        onSubmit={onSubmit}
        className="grid min-w-0 gap-[18px] rounded-[28px] bg-white p-[26px] shadow-[0_30px_60px_-20px_rgba(5,47,58,.18)] sm:grid-cols-2 sm:p-10"
      >
        <Field label={t("பெயர் *", "Name *")} name="name" required maxLength={100} autoComplete="name" placeholder={t("உங்கள் பெயர்", "Your name")} />
        <Field label={t("தொலைபேசி", "Phone")} name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+91" />
        <Field label={t("ஜெபத் தேவை", "Prayer need")} name="need" as="select" full>
          {NEEDS.map(({ value, en }) => (
            <option key={value} value={value}>
              {t(value, en)}
            </option>
          ))}
        </Field>
        <Field
          label={t("உங்கள் விண்ணப்பம் *", "Your request *")}
          name="request"
          as="textarea"
          full
          required
          maxLength={3000}
          placeholder={t("உங்கள் ஜெபத் தேவையை இங்கே எழுதுங்கள்", "Write your prayer need here")}
          className="min-h-[120px] resize-y"
        />
        <label className="flex items-center gap-2.5 text-[14px] text-muted sm:col-span-full">
          <input type="checkbox" name="private" className="size-[18px] shrink-0 accent-fire" />
          {t("என் விண்ணப்பத்தை ரகசியமாக வைக்கவும்", "Keep my request private")}
        </label>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {error && (
          <p role="alert" className="text-[14px] font-semibold text-fire sm:col-span-full">
            {error} {t("அவசரத்துக்கு", "If it is urgent")}: {phone}
          </p>
        )}
        <Button type="submit" icon="arrow" disabled={pending} className="justify-self-start disabled:opacity-60">
          {pending ? t("அனுப்பப்படுகிறது…", "Sending…") : t("விண்ணப்பத்தை அனுப்பு", "Send request")}
        </Button>
      </Reveal>
      <Toast show={sent}>{t("உங்கள் ஜெப விண்ணப்பம் பெறப்பட்டது. நாங்கள் ஜெபிக்கிறோம்.", "We have received your prayer request. We are praying for you.")}</Toast>
    </>
  );
}
