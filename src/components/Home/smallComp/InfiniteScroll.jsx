import React from "react";
import Image from "next/image";
import style from "./InfiniteScroll.module.css";
import star from "../../../assets/star-2.png";

const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "TanStack Query",
  "ArcGIS Maps",
  "SignalR",
  "Node.js",
  "PostgreSQL",
  "Playwright",
];

// The marquee translates by -50%, which only loops seamlessly if the track is
// two identical halves, so one half is built and rendered twice.
function MarqueeHalf({ hidden = false }) {
  return (
    <ul className={style.marqueeHalf} aria-hidden={hidden || undefined}>
      {tools.map((tool) => (
        <li key={tool} className="flex items-center text-lg text-darkWhite">
          {tool}
          <span className={style.separator}>
            <Image src={star} alt="" />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function InfiniteScroll() {
  // Tool names are Latin, and the loop moves left in both languages.
  return (
    <div className={style.scrollContainer} dir="ltr">
      <div className={style.scrollContent}>
        <MarqueeHalf />
        <MarqueeHalf hidden />
      </div>
    </div>
  );
}
