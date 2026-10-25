/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { PROFILE } from "../lib/constants";

const format = (date) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: PROFILE.timezone,
  }).format(date);

// Local time in Guwahati — a small, honest "where am I" signal.
const Clock = ({ className = "text-muted" }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={`font-mono text-[11px] tracking-[0.08em] tabular-nums ${className}`}
    >
      GUW {format(now)} IST
    </span>
  );
};
export default Clock;
