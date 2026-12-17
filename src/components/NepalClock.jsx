import { useEffect, useState } from "react";
import { getContent } from "../content.js";

const NEPALI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
const toNepaliDigits = (str) =>
  str.replace(/\d/g, (digit) => NEPALI_DIGITS[Number(digit)]);

/** Live local time display for Biratnagar, Nepal. */
export function NepalClock({ className = "clock", lang = "en" }) {
  const { siteProfile, ui } = getContent(lang);
  const [rawTime, setRawTime] = useState(null);

  useEffect(() => {
    const tick = () =>
      setRawTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: siteProfile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, [siteProfile.timezone]);

  const display = rawTime
    ? `${lang === "ne" ? toNepaliDigits(rawTime) : rawTime} ${ui.clock.suffix}`
    : siteProfile.timezoneLabel;

  return <span className={className}>{display}</span>;
}
