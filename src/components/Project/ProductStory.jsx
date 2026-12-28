import React from "react";
import Image from "next/image";

const H3 = ({ children }) => (
  <h3 className="font-heading text-xl font-semibold">{children}</h3>
);

/** Idea, personas, brand and marketing plan for a product Aya started herself. */
export default function ProductStory({ product, images, t }) {
  return (
    <section aria-labelledby="product-story" className="mt-24 space-y-16">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-secondary">{t.kicker}</p>
          <h2
            id="product-story"
            className="mt-2 font-heading text-3xl font-semibold md:text-4xl"
          >
            {t.title}
          </h2>
          <p className="mt-8 text-darkWhite">{t.promise}</p>
          <p className="mt-2 font-heading text-2xl font-medium leading-relaxed">
            {product.promise}
          </p>
        </div>
        <div>
          <H3>{t.idea}</H3>
          <p className="mt-3 text-lg leading-relaxed text-darkWhite">
            {product.idea}
          </p>
          <div className="mt-8">
            <H3>{t.positioning}</H3>
            <p className="mt-3 text-lg leading-relaxed text-darkWhite">
              {product.positioning}
            </p>
          </div>
        </div>
      </div>

      <div>
        <H3>{t.personas}</H3>
        <p className="mt-2 max-w-3xl text-darkWhite">{product.personasNote}</p>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {product.personas.map(({ name, role, need, answer }) => (
            <li key={name} className="com-card flex flex-col">
              <h4 className="font-heading text-lg font-semibold">{name}</h4>
              <p className="text-darkWhite">{role}</p>
              <dl className="mt-5 space-y-4 leading-relaxed">
                <div>
                  <dt className="text-sm text-darkWhite">{t.needs}</dt>
                  <dd>{need}</dd>
                </div>
                <div>
                  <dt className="text-sm text-secondary">{t.answer}</dt>
                  <dd>{answer}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <H3>{t.brand}</H3>
          <p className="mt-3 text-lg leading-relaxed text-darkWhite">
            {product.brandNote}
          </p>
        </div>
        <ul
          className="flex h-32 overflow-hidden rounded-2xl border border-border"
          dir="ltr"
        >
          {product.palette.map((color, index) => (
            <li
              key={color}
              className={`flex items-end p-3 text-sm ${
                index === 0 ? "flex-[2]" : "flex-1"
              }`}
              style={{
                backgroundColor: color,
                color: isDark(color) ? "#fff" : "#101010",
              }}
            >
              {color}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <H3>{t.marketing}</H3>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {product.marketing.map(([label, text]) => (
              <div
                key={label}
                className="grid gap-1 py-4 leading-relaxed sm:grid-cols-[8rem_1fr] sm:gap-4"
              >
                <dt className="font-semibold">{label}</dt>
                <dd className="text-darkWhite">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 leading-relaxed text-darkWhite">{product.extra}</p>
        </div>
        <div>
          <H3>{t.samples}</H3>
          <ul className="mt-4 grid grid-cols-3 items-start gap-3">
            {images.map((image, index) => (
              <li key={image.src}>
                <Image
                  src={image}
                  alt={product.samplesAlt[index]}
                  className="h-auto w-full rounded-xl border border-border"
                  sizes="(min-width: 1024px) 180px, 30vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function isDark(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 < 140;
}
