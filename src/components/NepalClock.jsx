import { useEffect, useState } from "react";
import { siteProfile } from "../content.js";

/** Live local time display for Biratnagar, Nepal. */
export function NepalClock({ className = "clock" }) {
  const [time, setTime] = useState(siteProfile.timezoneLabel);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: siteProfile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()) + " NPT",
      );
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);

  return <span className={className}>{time}</span>;
}
