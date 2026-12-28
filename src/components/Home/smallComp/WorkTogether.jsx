import React from "react";
import Image from "next/image";
import Link from "next/link";
import icon from "../../../assets/icon2.png";
import Button from "../../Button/Button";
import { localePath } from "@/i18n/config";

export default function WorkTogether({ locale, t }) {
  return (
    <Link
      href={localePath(locale, "/contact")}
      className="flex flex-col justify-between group"
    >
      <div className="-mt-6 mb-6">
        <Image src={icon} alt="" />
      </div>
      <div className="flex justify-between items-end mb-4">
        <div className="font-heading text-4xl font-semibold">
          <p>{t.togetherStart}</p>
          <p>
            {t.togetherMiddle}{" "}
            <span className="text-secondary">{t.togetherAccent}</span>
          </p>
        </div>
        <Button className="group" />
      </div>
    </Link>
  );
}
