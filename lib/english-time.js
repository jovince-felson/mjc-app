/* Turns the Tamil day and time texts of the admin panel into English: "காலை 5.00 – 7.30" -> "5:00 AM – 7:30 AM". */

const NOON = 12 * 60;
const DAY = 24 * 60;
const TAMIL = /[\u0B80-\u0BFF]/;

const TIME = /(?:(அதிகாலை|முற்பகல்|காலை|நண்பகல்|மதியம்|பிற்பகல்|மாலை|இரவு)\s*)?(\d{1,2})(?:[.:](\d{2}))?(?:\s*மணி(?:க்கு)?)?/g;

const WORDS = [
  [/ஞாயிற்றுக்கிழமை|ஞாயிறு/g, "Sunday"],
  [/திங்கட்கிழமை|திங்கள்/g, "Monday"],
  [/செவ்வாய்க்கிழமை|செவ்வாய்/g, "Tuesday"],
  [/புதன்கிழமை|புதன்/g, "Wednesday"],
  [/வியாழக்கிழமை|வியாழன்/g, "Thursday"],
  [/வெள்ளிக்கிழமை|வெள்ளி/g, "Friday"],
  [/சனிக்கிழமை|சனி/g, "Saturday"],
  [/தினமும்/g, "Every day"],
];

/** Minutes after midnight. Without a word like "காலை" the time follows the previous one. */
function toMinutes(period, hour, minute, previous) {
  const base = (hour % 12) * 60 + minute;
  if (!period) {
    const same = base + (previous >= NOON ? NOON : 0);
    return same > previous ? same : (same + NOON) % DAY;
  }
  if (/காலை|முற்பகல்/.test(period)) return base;
  if (period === "இரவு") return hour === 12 || hour < 5 ? base : base + NOON;
  if (/மதியம்|நண்பகல்/.test(period) && (hour === 10 || hour === 11)) return base;
  return base + NOON;
}

const toText = (minutes) => {
  if (minutes === 0) return "midnight";
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
};

/** Returns the Tamil text unchanged when it has words this file does not know. */
export function toEnglishTime(text) {
  if (!TAMIL.test(text)) return text;
  let previous = null;
  let result = text.replace(TIME, (match, period, hour, minute) => {
    if (Number(hour) > 12 || (!period && (previous === null || (!minute && !match.includes("மணி"))))) return match;
    previous = toMinutes(period, Number(hour), Number(minute ?? 0), previous);
    return toText(previous);
  });
  result = result.replace(/([AP]M|midnight)\s*முதல்\s*/g, "$1 – ").replace(/([AP]M|midnight)\s*வரை/g, "$1");
  for (const [tamil, english] of WORDS) result = result.replace(tamil, english);
  return TAMIL.test(result) ? text : result;
}
