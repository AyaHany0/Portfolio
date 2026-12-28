import React from "react";
import Hero from "./smallComp/Hero";
import FeaturedWork from "./smallComp/FeaturedWork";
import OwnProducts from "./smallComp/OwnProducts";
import InfiniteScroll from "./smallComp/InfiniteScroll";
import InterfaceComp from "./smallComp/InterfaceComp";
import InterfaceServices from "./smallComp/InterfaceServices";
import InterfaceConnect from "./smallComp/InterfaceConnect";
import WorkTogether from "./smallComp/WorkTogether";
import signature from "../../assets/signature.png";
import Reveal from "../Reveal/Reveal";
import { getDictionary } from "@/i18n/dictionaries";

// The hero is above the fold and is never revealed: GSAP loads asynchronously,
// so an on-load reveal could only paint, blank and then animate. Everything here
// is genuinely below it.
const rise = {
  start: "top 85%",
  from: { opacity: 0, y: 40 },
  to: {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.12,
    clearProps: "all",
  },
};

const revealGroups = [{ ...rise, selector: ".animate-more", trigger: ".more" }];

export default function Home({ locale }) {
  const t = getDictionary(locale);

  return (
    <Reveal groups={revealGroups} id="home" className="page-shell pb-4">
      <Hero locale={locale} t={t.hero} common={t.common} name={t.name} />

      <div className="com-card overflow-hidden">
        <InfiniteScroll />
      </div>

      <FeaturedWork locale={locale} t={t.home} />

      <OwnProducts locale={locale} t={t.home} />

      <section aria-labelledby="more" className="more mt-24">
        <h2
          id="more"
          className="font-heading text-3xl font-semibold md:text-4xl"
        >
          {t.home.more}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="animate-more com-card group">
            <InterfaceComp
              title={t.cards.credentials}
              locale={locale}
              about={t.cards.credentialsKicker}
              path="credentials"
              img={signature}
            />
            <div className="shine-effect"></div>
          </div>
          <div className="animate-more com-card group order-last md:col-span-2 lg:order-none">
            <InterfaceServices locale={locale} t={t.cards} />
            <div className="shine-effect"></div>
          </div>
          <div className="animate-more com-card group">
            <InterfaceConnect t={t.cards} />
          </div>
        </div>
        <div className="animate-more com-card group mt-5 overflow-hidden">
          <WorkTogether locale={locale} t={t.cards} />
          <div className="shine-effect"></div>
        </div>
      </section>
    </Reveal>
  );
}
