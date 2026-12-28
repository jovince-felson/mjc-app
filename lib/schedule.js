import { toEnglishTime } from "./english-time";
import { translator } from "./i18n";

/* The worship schedule. Categories and times come from the admin panel (through lib/api.js).
   Each time has: title and subtitle, t = text shown on the site, s = [hour, minute] start time or null, repeats = one of
   daily, monsat, weekly, nth, day, last, once. */

const TA_MONTH = ["ஜன", "பிப்", "மார்", "ஏப்", "மே", "ஜூன்", "ஜூலை", "ஆக", "செப்", "அக்", "நவ", "டிச"];
const TA_DAY = ["ஞாயிறு", "திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி"];

const IST_OFFSET_MIN = 330;

/** A Date whose local fields read as India time, so visitors abroad see the right service. */
export function toChurchTime(ms) {
  return new Date(ms + (IST_OFFSET_MIN + new Date(ms).getTimezoneOffset()) * 60_000);
}

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const EN_DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TA_WEEKDAY = ["ஞாயிற்றுக்கிழமை", "திங்கட்கிழமை", "செவ்வாய்க்கிழமை", "புதன்கிழமை", "வியாழக்கிழமை", "வெள்ளிக்கிழமை", "சனிக்கிழமை"];
const TA_ORDINAL = ["முதல்", "இரண்டாம்", "மூன்றாம்", "நான்காம்"];
const EN_ORDINAL = ["First", "Second", "Third", "Fourth"];

const dayName = (dow, lang) => (lang === "en" ? EN_DAY : TA_DAY)[dow];
const shortDay = (dow) => EN_DAY[dow].slice(0, 3);

/** "27 Dec" */
const dayMonth = (date, lang) => `${date.getDate()} ${(lang === "en" ? EN_MONTH : TA_MONTH)[date.getMonth()]}`;

/** "Dec · Sunday", under the day number on an event card. */
export const monthAndDay = (date, lang) => `${(lang === "en" ? EN_MONTH : TA_MONTH)[date.getMonth()]} · ${dayName(date.getDay(), lang)}`;

/** 1st, 2nd, 3rd, 4th, 11th, 21st */
const nth = (n) => n + ((n % 100 > 10 && n % 100 < 14 ? "" : ["", "st", "nd", "rd"][n % 10]) || "th");

/** Which part of the website a time belongs to. */
const kindOf = ({ repeats, dow }) => {
  if (repeats === "weekly") return dow === 0 ? "sunday" : "weekly";
  if (repeats === "daily" || repeats === "monsat") return "daily";
  return repeats === "once" ? "once" : "monthly";
};

const parseDay = (text) => {
  const [year, month, day] = text.split("-").map(Number);
  return new Date(year, month - 1, day);
};

/** The day text when the admin left it empty. */
function dayText({ repeats, dow, week, date, onDate }, lang) {
  const t = translator(lang);
  switch (repeats) {
    case "daily":
      return t("தினமும்", "Every day");
    case "monsat":
      return t("திங்கள் – சனி", "Monday – Saturday");
    case "weekly":
      return dayName(dow, lang);
    case "nth":
      return t(`${TA_ORDINAL[week - 1]} ${TA_WEEKDAY[dow]}`, `${EN_ORDINAL[week - 1]} ${EN_DAY[dow]}`);
    case "day":
      return t(`மாதத்தின் ${date}-ஆம் தேதி`, `${nth(date)} of every month`);
    case "last":
      return t("மாதத்தின் கடைசி நாள்", "Last day of the month");
    default: {
      const day = parseDay(onDate);
      return `${dayMonth(day, lang)} ${day.getFullYear()}`;
    }
  }
}

/** Two short lines for the coloured day tile. */
function dayTile({ repeats, dow, onDate }, lang) {
  const t = translator(lang);
  if (repeats === "weekly") return { day: t(TA_DAY[dow], shortDay(dow)), dayNote: t(shortDay(dow), "Every") };
  if (repeats !== "once") return { day: t("தினமும்", "Day"), dayNote: t("Daily", "Every") };
  const day = parseDay(onDate);
  return { day: dayMonth(day, lang), dayNote: shortDay(day.getDay()) };
}

/** The name in the page's language; the Tamil site also shows the English name in small letters. */
const names = ({ ta, en }, lang) => (lang === "en" ? { title: en || ta, subtitle: "" } : { title: ta, subtitle: en });

/**
 * Prepares the admin's categories for the website. `groups` has everything, by category; the other
 * lists hold the times with a start time, by how they repeat, for the home and events pages.
 */
export function buildSchedule(categories, now, lang) {
  const t = translator(lang);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const groups = categories
    .map(({ ta, en, short, photo, times }, i) => ({
      id: `times-${i + 1}`,
      ...names({ ta, en }, lang),
      short: t(short, en) || ta,
      photo,
      times: times
        .filter((time) => !time.hidden && (time.repeats !== "once" || parseDay(time.onDate) >= today))
        .map(({ ta, en, startTime, whenEn, tEn, ...time }) => ({
          ...time,
          ...names({ ta, en }, lang),
          ...dayTile(time, lang),
          t: t(time.t, tEn || toEnglishTime(time.t)),
          kind: kindOf(time),
          when: t(time.when, whenEn) || dayText(time, lang),
          s: startTime ? startTime.split(":").map(Number) : null,
          image: time.photo || photo,
        })),
    }))
    .filter((group) => group.times.length > 0);

  const times = groups.flatMap((group) => group.times);
  const timed = (kind) => times.filter((time) => time.kind === kind && time.s);
  return {
    groups,
    sunday: timed("sunday"),
    // Listed without a start time, e.g. the children's service held during two others
    sundayNotes: times.filter((time) => time.kind === "sunday" && !time.s),
    daily: timed("daily"),
    weekly: timed("weekly"),
    monthly: timed("monthly"),
    once: timed("once"),
  };
}

function eventDate({ repeats, date, dow, week }, year, month) {
  if (repeats === "day") return new Date(year, month, date);
  if (repeats === "last") return new Date(year, month + 1, 0);
  const offset = (dow - new Date(year, month, 1).getDay() + 7) % 7;
  return new Date(year, month, 1 + offset + 7 * (week - 1));
}

/** Monthly and one-time meetings from `from` to the end of the month `months` ahead, soonest first. */
export function upcomingEvents({ monthly, once }, from, months = 2) {
  const end = new Date(from.getFullYear(), from.getMonth() + months + 1, 1);
  const events = once.map((event) => ({ ...event, date: parseDay(event.onDate) })).filter((event) => event.date < end);
  for (let k = 0; k <= months; k++) {
    for (const event of monthly) events.push({ ...event, date: eventDate(event, from.getFullYear(), from.getMonth() + k) });
  }
  for (const event of events) event.date.setHours(...event.s);
  return events.filter((event) => event.date >= from).sort((a, b) => a.date - b.date);
}

/** The next service or meeting of any kind after `now`. */
export function nextService(schedule, now) {
  const list = upcomingEvents(schedule, now, 1).map((e) => ({ name: e.title, special: true, date: e.date }));
  for (let k = 0; k < 8; k++) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
    const dow = day.getDay();
    const services = [
      ...schedule.sunday.filter(() => dow === 0),
      ...schedule.weekly.filter((x) => x.dow === dow),
      ...schedule.daily.filter((x) => x.repeats === "daily" || dow !== 0),
    ];
    for (const service of services) {
      const date = new Date(day);
      date.setHours(...service.s);
      if (date > now) list.push({ name: service.title, date });
    }
  }
  return list.sort((a, b) => a.date - b.date)[0];
}

function formatTime(date, lang) {
  const h = date.getHours();
  const hour = h % 12 || 12;
  const minutes = String(date.getMinutes()).padStart(2, "0");
  if (lang === "en") return `${hour}:${minutes} ${h < 12 ? "AM" : "PM"}`;
  const period = h < 12 ? "காலை" : h < 16 ? "மதியம்" : h < 19 ? "மாலை" : "இரவு";
  return `${period} ${hour}.${minutes}`;
}

export function formatService({ special, date }, lang) {
  const label = special ? translator(lang)("சிறப்பு", "Special") : dayName(date.getDay(), lang);
  return `${label} · ${dayMonth(date, lang)} · ${formatTime(date, lang)}`;
}
