import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { siteConfig } from "@/lib/site";

const profiles = [
  { label: "LinkedIn", href: siteConfig.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", href: siteConfig.github, icon: FaGithub },
];

// The two icons used to be decoration inside one link to /contact, so clicking
// the GitHub mark opened the contact form. Each is now its own link.
export default function InterfaceConnect({ t }) {
  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <ul className="flex flex-1 items-center justify-around gap-2 rounded-3xl border-[0.5px] border-primary p-5">
        {profiles.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.profileLabel.replace("{site}", label)}
              className="block rounded-full border-[0.5px] border-primary p-5 text-2xl transition-colors duration-300 hover:bg-white hover:text-black"
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-1">
        <p className="text-primary">{t.profilesKicker}</p>
        <h2 className="font-heading text-lg font-semibold">{t.profiles}</h2>
      </div>
    </div>
  );
}
