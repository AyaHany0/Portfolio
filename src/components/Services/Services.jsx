import React from "react";
import Image from "next/image";

import {
  MdDashboard,
  MdDeveloperMode,
  MdOutlineDesignServices,
  MdTranslate,
} from "react-icons/md";
import { FaLaptopCode, FaMapMarkedAlt } from "react-icons/fa";
import { CiPlug1 } from "react-icons/ci";
import { AiFillThunderbolt } from "react-icons/ai";
import { BsMagic } from "react-icons/bs";
import { GiMagnifyingGlass } from "react-icons/gi";
import star from "../../assets/star-2.png";
import WorkTogether from "../Home/smallComp/WorkTogether";
import InterfaceComp from "../Home/smallComp/InterfaceComp";
import signature from "../../assets/signature.png";
import Reveal from "../Reveal/Reveal";
import { getDictionary } from "@/i18n/dictionaries";

import InterfaceConnect from "../Home/smallComp/InterfaceConnect";
const revealGroups = [
  {
    selector: ".icon",
    start: "top 80%",
    from: { opacity: 0, x: -50, scale: 0.8 },
    to: {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 1,
      ease: "power3.out",
      stagger: 0.2,
    },
  },
  {
    selector: ".headings",
    start: "top 80%",
    from: { opacity: 0, x: 50, scale: 0.8 },
    to: {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 1,
      ease: "power3.out",
      stagger: 0.2,
    },
  },
  {
    selector: ".card",
    start: "top 85%",
    from: { opacity: 0, y: 50, scale: 0.8 },
    to: {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: "back.out",
      stagger: 0.3,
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

// In the order of `services.items` in the dictionaries.
const icons = [
  MdDeveloperMode,
  FaLaptopCode,
  MdDashboard,
  FaMapMarkedAlt,
  CiPlug1,
  MdOutlineDesignServices,
  MdTranslate,
  BsMagic,
  AiFillThunderbolt,
  GiMagnifyingGlass,
];

export default function Services({ locale }) {
  const t = getDictionary(locale);
  const services = t.services.items.map(([title, description], index) => ({
    icon: icons[index],
    title,
    description,
  }));

  return (
    <Reveal groups={revealGroups} className="page-shell space-y-5 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 justify-between">
        <div className="col-span-1 md:col-span-1 gap-5  ">
          <aside className="com-card col-span-1 lg:sticky lg:top-24 lg:h-fit">
            <ul className="flex flex-col justify-between  gap-10">
              {services.map(({ icon: Icon, title }) => (
                <li key={title} className=" flex justify-between gap-3">
                  <Icon className="text-3xl icon shrink-0" />
                  <p className="text-md font-medium headings text-end">
                    {title}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="col-span-1 md:col-span-2 gap-5 ">
          {/* heading */}
          <div className="text-center m-5">
            <div className="flex gap-3 justify-between items-center">
              <Image src={star} alt="" />
              <h1 className="font-heading xl:text-7xl lg:text-6xl md:text-5xl text-4xl font-semibold">
                {t.services.title}
              </h1>
              <Image src={star} alt="" />
            </div>
          </div>
          <div className="com-card col-span-1 grid grid-cols-2 gap-5">
            {services.map(({ title, description }) => (
              <div
                key={title}
                className="com-revcard col-span-2 md:col-span-1 flex flex-col gap-3 card"
              >
                <h2 className="text-primary font-medium font-heading">
                  {title}
                </h2>
                <p className="text-darkWhite font-body">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 row3  ">
        <div className="com-card animate-late col-span-1  xl:col-span-1 group">
          <InterfaceComp
            title={t.cards.credentials}
            locale={locale}
            about={t.cards.credentialsKicker}
            path="credentials"
            img={signature}
          />
          <div className="shine-effect"></div>
        </div>
        <div className="com-card col-span-1 md:col-span-1 xl:col-span-2 overflow-hidden animate-late group">
          <WorkTogether locale={locale} t={t.cards} />
          <div className="shine-effect"></div>
        </div>
        <div className="com-card h-full animate-late col-span-1 md:col-span-2 xl:col-span-1 group">
          <InterfaceConnect t={t.cards} />
          <div className="shine-effect"></div>
        </div>
      </div>
    </Reveal>
  );
}
