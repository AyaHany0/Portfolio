import React from "react";
import Image from "next/image";
import profile from "../../assets/profile.webp";
import icon from "../../assets/icon2.png";
import star from "../../assets/star-2.png";
import InterfaceConnect from "../Home/smallComp/InterfaceConnect";
import InterfaceServices from "../Home/smallComp/InterfaceServices";
import InterfaceComp from "../Home/smallComp/InterfaceComp";
import signature from "../../assets/signature.png";
import Reveal from "../Reveal/Reveal";
import { getDictionary } from "@/i18n/dictionaries";

// The profile and summary cards are above the fold and their reveal was triggered
// off the page container, so it fired on load. That reveal is gone: with GSAP
// loaded asynchronously it could only flash, and it held up the first paint. The
// experience/education row and row 3 are genuinely below the fold, so they keep
// real scroll triggers.
const revealGroups = [
  {
    selector: ".animate-mid",
    trigger: ".row2",
    start: "top 90%",
    from: { opacity: 0, y: 50, scale: 0.8 },
    to: {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: "power3.out",
      stagger: 0.2,
    },
  },
  {
    selector: ".animate-late",
    trigger: ".row3",
    start: "top 90%",
    from: { opacity: 0, y: 150 },
    to: { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.2 },
  },
];

/** Dates, title and place, for a job or a course. */
function Entry({ entry: [date, title, place] }) {
  return (
    <div>
      <p className="text-primary">{date}</p>
      <h3 className="text-lg">{title}</h3>
      <p className="text-primary">{place}</p>
    </div>
  );
}

export default function About({ locale }) {
  const t = getDictionary(locale);

  return (
    <Reveal groups={revealGroups} className="page-shell space-y-5 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 justify-between">
        <div className="com-card col-span-1">
          <Image
            src={profile}
            alt={t.name}
            className=" h-full object-cover bg-card-blue rounded-2xl text-center"
            priority
          />
        </div>

        <div className="text-center space-y-3 col-span-2">
          <div className="flex gap-3 justify-between items-center">
            <Image src={star} alt="" />
            <h1 className="lg:text-7xl text-4xl font-semibold">
              {t.about.title}
            </h1>
            <Image src={star} alt="" />
          </div>
          <div className="com-card items-center  ">
            <div className=" -mt-5 md:-mt-6 ps-5">
              <Image src={icon} alt="" />
            </div>

            <div className="flex justify-between items-end mt-6">
              <div className="font-heading text-4xl font-semibold text-start space-y-3 p-5">
                <h2>{t.name}</h2>
                <p className="font-body text-base font-normal leading-relaxed text-darkWhite md:pe-10">
                  {t.about.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row2 grid grid-cols-1 md:grid-cols-2 justify-between gap-5 text-start">
        <div className="animate-mid flex flex-col gap-5 com-card">
          <h2 className="font-heading font-semibold text-xl">
            {t.about.experience}
          </h2>
          {t.about.jobs.map((entry) => (
            <Entry key={entry.join()} entry={entry} />
          ))}
        </div>
        <div className="animate-mid flex flex-col gap-5 com-card">
          <h2 className="font-heading font-semibold text-xl">
            {t.about.education}
          </h2>
          {t.about.studies.map((entry) => (
            <Entry key={entry.join()} entry={entry} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 row3 ">
        <div className="animate-late  com-card col-span-1  xl:col-span-1 group">
          <InterfaceConnect t={t.cards} />
          <div className="shine-effect"></div>
        </div>
        <div className="animate-late  com-card col-span-1 md:col-span-1 xl:col-span-2  h-full group">
          <InterfaceServices locale={locale} t={t.cards} />
          <div className="shine-effect"></div>
        </div>
        <div className="animate-late com-card col-span-1 md:col-span-2 xl:col-span-1 group">
          <InterfaceComp
            title={t.cards.credentials}
            locale={locale}
            about={t.cards.credentialsKicker}
            path="credentials"
            img={signature}
          />
          <div className="shine-effect"></div>
        </div>
      </div>
    </Reveal>
  );
}
