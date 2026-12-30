import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { toEnglishTime } from "./english-time";
import { translator } from "./i18n";
import { buildSchedule, toChurchTime } from "./schedule";

export const CONTENT_TAG = "content";

const { API_URL = "http://127.0.0.1:5000", SITE_SECRET = "" } = process.env;

/** Calls the backend (mjc-api). */
export const callApi = (path, { headers, ...options } = {}) =>
  fetch(API_URL + path, { ...options, headers: { "x-site-secret": SITE_SECRET, ...headers }, signal: AbortSignal.timeout(10_000) });

/** Changes when something else is live. `live` is as the backend sends it. */
export const liveKey = ({ now, video }) => video?.id ?? (now ? "on" : "off");

/** All website content in `lang` ("ta" or "en"), in the shape the components use. Cached until the admin panel saves a change. */
export async function getContent(lang) {
  "use cache";
  cacheTag(CONTENT_TAG);
  // Hourly refresh is the safety net for a missed update; old content stays up for 30 days if the API is down
  cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 });

  let response;
  try {
    response = await callApi("/api/content");
  } catch (cause) {
    throw new Error(`Cannot reach the backend at ${API_URL}. Start it with "npm run dev" in the mjc-api folder.`, { cause });
  }
  if (!response.ok) throw new Error(`The backend answered ${response.status} for /api/content.`);
  return toContent(await response.json(), lang);
}

/** The id in a YouTube video link, or null. */
function youtubeId(link) {
  if (!URL.canParse(link)) return null;
  const { hostname, pathname, searchParams } = new URL(link);
  const host = hostname.replace(/^(www|m)\./, "");
  const id = host === "youtu.be" ? pathname.slice(1) : host === "youtube.com" ? (searchParams.get("v") ?? pathname.match(/^\/(?:live|embed|shorts)\/([^/]+)/)?.[1]) : null;
  return /^[\w-]{11}$/.test(id ?? "") ? id : null;
}

/** Puts the text for `lang` in each key. Without English (key "titleEn" for "title") the Tamil stays. */
const pick = (item, keys, lang) => ({
  ...item,
  ...Object.fromEntries(keys.map((key) => [key, (lang === "en" && item[key] && item[`${key}En`]) || item[key]])),
});

/** The main video: the stream found on YouTube, or else the one from the admin panel. videoId = can play on the site. */
function toLive(s, { now, video }, t) {
  if (video) {
    return {
      now,
      title: video.title,
      text: t("இப்போது நேரலையில்", "Live now"),
      image: video.image || s.liveImage,
      href: `https://www.youtube.com/watch?v=${video.id}`,
      videoId: video.embeddable ? video.id : null,
    };
  }
  return { now, title: s.liveTitle, text: s.liveText, image: s.liveImage, href: s.liveUrl || s.youtube || "#", videoId: youtubeId(s.liveUrl) };
}

const toVideo = ({ url, ...video }) => ({ ...video, href: url || "#" });

const videoLabel = (category, t) =>
  ({
    sunday: t("ஞாயிறு ஆராதனை", "Sunday worship"),
    prayer: t("ஜெபக் கூடுகை", "Prayer meeting"),
    bible: t("வேத ஆராய்ச்சி", "Bible study"),
  })[category] ?? t("செய்தி", "Sermon");

/** The admin's own videos first, then the channel's newest. Without channel videos: only the admin's. */
function mergeSermons(own, channelVideos, t) {
  if (!channelVideos.length) return own;
  const linked = own.filter((x) => x.href !== "#");
  const used = new Set(linked.map((x) => youtubeId(x.href)));
  const fromChannel = channelVideos
    .filter((x) => !used.has(x.id))
    .map(({ id, ...video }) => ({ ...video, label: videoLabel(video.category, t), href: `https://www.youtube.com/watch?v=${id}`, showOn: "both" }));
  return [...linked, ...fromChannel];
}

/** Title lines of a slide. The English site uses the English subtitle when the English lines are empty. */
function slideTitle(x, lang) {
  const english = lang === "en" && [x.line1En, x.line2En].filter(Boolean);
  if (english?.length) return english;
  if (lang === "en" && x.subtitle) return [x.subtitle];
  return [x.line1, x.line2].filter(Boolean);
}

function toContent({ settings, ...data }, lang) {
  const t = translator(lang);
  const s = pick(settings, ["address", "shortAddress", "office", "liveTitle", "liveText", "pastorName", "pastorBio"], lang);
  const own = data.sermons.map((x) => toVideo(pick(x, ["title", "label", "note"], lang)));
  const sermons = mergeSermons(own, data.channelVideos, t);
  return {
    church: {
      name: t(s.nameTa, s.nameEn),
      tagline: t(s.nameEn, "Pudukkottai"), // small line under the name
      en: s.nameEn,
      address: s.address,
      shortAddress: s.shortAddress,
      office: s.office,
      phone: s.phone,
      officePhone: s.officePhone,
      email: s.email,
      mapUrl: s.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`,
      social: { youtube: s.youtube || "#", facebook: s.facebook || "#", whatsapp: s.whatsapp || "#" },
    },
    live: toLive(s, data.live, t),
    liveKey: liveKey(data.live),
    pastor: { name: s.pastorName, photo: s.pastorPhoto, bio: s.pastorBio },
    schedule: buildSchedule(data.worship, toChurchTime(Date.now()), lang),
    slides: data.slides.map((x) => pick(x, ["eyebrow", "text", "button1Label", "button2Label"], lang)).map((x) => ({
      image: x.image,
      imageClassName: x.imageStyle === "tinted" ? "object-right hue-rotate-[-12deg] saturate-120" : "",
      icon: x.icon,
      eyebrow: x.eyebrow,
      title: slideTitle(x, lang),
      subtitle: t(x.subtitle, ""),
      text: x.text,
      actions: [
        { label: x.button1Label, href: x.button1Href },
        { label: x.button2Label, href: x.button2Href },
      ].filter((action) => action.label && action.href),
    })),
    recordings: sermons.filter((x) => x.showOn !== "home"),
    homeSermons: sermons.filter((x) => x.showOn !== "sermons").slice(0, 3),
    streams: data.streams.map((x) => pick(x, ["label", "title", "text"], lang)),
    testimonies: data.testimonies.map((x) => ({
      ...pick(x, ["title", "text", "author", "note"], lang),
      initial: t(x.initial, x.authorEn ? "" : x.initial),
    })),
    branches: data.branches.map((x) => pick(x, ["address", "pastorName"], lang)).map(({ ta, en, services, mapX, mapY, pastorName, pastorPhoto, ...branch }) => ({
      ...branch,
      name: t(ta, en || ta),
      nameEn: en,
      services: services.map((x) => ({
        when: t(x.day, toEnglishTime(x.day)),
        title: t(x.ta, x.en || x.ta),
        subtitle: t(x.en, ""),
        time: t(x.t, x.tEn || toEnglishTime(x.t)),
      })),
      node: [mapX, mapY],
      pastor: { name: pastorName, photo: pastorPhoto },
    })),
  };
}
