import React from "react";
import Image from "next/image";
import Link from "next/link";
import profile from "../../assets/profile.webp";
import { FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import CopyButton from "./CopyButton";
import Reveal from "../Reveal/Reveal";
import { siteConfig } from "@/lib/site";
import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// These used to be built in `forEach` loops, one ScrollTrigger per element: 2 + 7
// + 11 plus the profile image came to 25 instances on this single page, and the
// paragraph group used `scrub: true` so it recomputed on every scroll frame. That
// was the forced-reflow source. One trigger per group, staggered, looks the same.
const revealGroups = [
  {
    selector: ".icon",
    start: "top 85%",
    from: { x: -100, opacity: 0, rotation: 0, borderRadius: 0 },
    to: {
      x: 0,
      opacity: 1,
      rotation: 360,
      borderRadius: "50%",
      duration: 1,
      stagger: 0.2,
    },
  },
  {
    selector: ".header",
    start: "top 85%",
    from: { opacity: 0, y: 50 },
    to: { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.2 },
  },
  {
    selector: ".paragraph",
    start: "top 90%",
    from: { opacity: 0, scale: 0.8, x: 50 },
    to: {
      opacity: 1,
      scale: 1,
      x: 0,
      duration: 1,
      ease: "power2.inOut",
      stagger: 0.3,
    },
  },
  {
    selector: ".skill",
    start: "top 90%",
    from: { scale: 0.8, opacity: 0 },
    to: {
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
      stagger: 0.08,
    },
  },
];

/** One job or course: date, title, place, then a list or a paragraph. */
function Entry({ date, title, place, points, text }) {
  return (
    <div className="flex flex-col gap-3 paragraph">
      <p className="text-primary">{date}</p>
      <h3 className="text-secondary font-medium text-xl">{title}</h3>
      <p className="text-primary">{place}</p>
      {points && (
        <ul className="list-disc ps-5 space-y-2 text-darkWhite">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {text && <p className="text-darkWhite leading-relaxed">{text}</p>}
    </div>
  );
}

export default function Credentials({ locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.credentials;
  const profileLabel = (site) =>
    dictionary.cards.profileLabel.replace("{site}", site);
  const { phone, email } = siteConfig;

  return (
    <Reveal groups={revealGroups} className="page-shell py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[350px_auto] gap-10">
        <aside className="card bg-card-dark w-full shadow-2xl flex flex-col items-center rounded-3xl p-10 border-border border-[0.5px] lg:sticky lg:top-24 lg:h-fit space-y-8">
          <div className="bg-card-blue rounded-3xl">
            <Image src={profile} alt={dictionary.name} priority />
          </div>
          <div className="text-center flex flex-col gap-2">
            <h1 className="text-3xl font-bold font-heading">
              {dictionary.name}
            </h1>
            <p className="text-primary font-body" dir="ltr">
              @ayah28603
            </p>
          </div>
          <div>
            <ul className="flex gap-3 justify-between items-center">
              <li className="icon p-4 bg-card-reverseDark rounded-full text-2xl hover:text-black hover:bg-white transition-colors duration-300">
                <a
                  href="https://github.com/AyaHany0"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={profileLabel("GitHub")}
                >
                  <FaGithub aria-hidden="true" />
                </a>
              </li>
              <li className=" icon p-4 bg-card-reverseDark rounded-full text-2xl hover:text-black hover:bg-white transition-colors duration-300">
                <a
                  href="https://www.linkedin.com/in/aya-hany-web-developer"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={profileLabel("LinkedIn")}
                >
                  <FaLinkedin aria-hidden="true" />
                </a>
              </li>
              <li className="icon  p-4 bg-card-reverseDark rounded-full text-2xl cursor-pointer hover:text-black hover:bg-white transition-colors duration-300">
                <CopyButton
                  value={phone}
                  label={t.copyPhone}
                  copiedLabel={t.phoneCopied}
                >
                  <FaPhoneAlt aria-hidden="true" />
                </CopyButton>
              </li>
              <li className=" icon p-4 bg-card-reverseDark rounded-full text-2xl cursor-pointer hover:text-black hover:bg-white transition-colors duration-300">
                <CopyButton
                  value={email}
                  label={t.copyEmail}
                  copiedLabel={t.emailCopied}
                >
                  <SiGmail aria-hidden="true" />
                </CopyButton>
              </li>
            </ul>
          </div>
          <Link
            href={localePath(locale, "/contact")}
            className="font-heading text-xl bg-subprimary p-3 rounded-full w-full text-center hover:text-black hover:bg-primary transition-colors duration-300"
          >
            {t.contactMe}
          </Link>
          <a
            href={siteConfig.cv}
            download
            className="font-heading text-xl bg-white text-subprimary p-3 rounded-full w-full text-center hover:text-white hover:bg-subprimary transition-colors duration-300"
          >
            {dictionary.common.downloadCv}
          </a>
        </aside>

        <div className="flex flex-col gap-20">
          <section className="flex flex-col gap-5">
            <h2 className="font-heading font-semibold text-2xl header">
              {t.about}
            </h2>
            <p className="text-darkWhite leading-relaxed">{t.bio}</p>
          </section>
          <section className="flex flex-col gap-8">
            <h2 className="font-heading font-semibold text-2xl header">
              {t.experience}
            </h2>
            {t.jobs.map((job) => (
              <Entry key={job.title + job.place} {...job} />
            ))}
          </section>
          <section className="flex flex-col gap-8">
            <h2 className="font-heading font-semibold text-2xl header">
              {t.education}
            </h2>
            {t.studies.map((study) => (
              <Entry key={study.title + study.place} {...study} />
            ))}
          </section>
          <section className="flex flex-col gap-6">
            <h2 className="font-heading font-semibold text-2xl header">
              {t.skills}
            </h2>
            {t.skillGroups.map(([group, ...rows]) => (
              <div key={group} className="flex flex-col gap-3">
                <h3 className="text-secondary font-medium text-xl">{group}</h3>
                <ul className="space-y-1">
                  {rows.map(([label, sets]) => (
                    <li key={label} className="text-darkWhite skill">
                      <span className="text-white font-semibold font-heading me-2 text-lg">
                        {label}:
                      </span>
                      {sets.map(([items, level], index) => (
                        <span key={items}>
                          {index > 0 && (locale === "ar" ? "، " : ", ")}
                          {/* A sentence that opens with a Latin name is still Arabic. */}
                          <bdi
                            dir={/[\u0600-\u06ff]/.test(items) ? "rtl" : "ltr"}
                          >
                            {items}
                          </bdi>
                          {level && (
                            <span className="text-primary ms-1">({level})</span>
                          )}
                        </span>
                      ))}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </div>
    </Reveal>
  );
}
