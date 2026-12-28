import React, { Fragment } from "react";

/**
 * The drawings in a case study. Plain HTML on the server: the text stays
 * selectable, translatable and readable by a screen reader in order, and the
 * layout mirrors itself in Arabic because every offset is logical.
 */

/** Points along the reading direction from `md` up, and down on a phone. */
function Arrow({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      className={`mx-auto shrink-0 rotate-90 text-primary md:mx-0 md:rotate-0 md:rtl:rotate-180 ${className}`}
    >
      <path
        d="M4 12h15M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TONES = {
  neutral: "border-border bg-subprimary text-white",
  accent: "border-secondary bg-[#1a2040] text-white",
  muted: "border-dashed border-primary bg-transparent text-darkWhite",
};

function Steps({ steps, tone }) {
  return (
    <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-3">
      {steps.map((step, index) => (
        <Fragment key={step}>
          {index > 0 && (
            <li aria-hidden="true" className="flex items-center">
              <Arrow />
            </li>
          )}
          <li
            className={`flex items-center justify-center rounded-xl border px-4 py-3 text-center leading-snug md:max-w-[15rem] md:flex-1 ${TONES[tone]}`}
          >
            {step}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

function Paths({ lead, paths, labels }) {
  return (
    <div className="space-y-4">
      {lead && (
        <>
          <Steps steps={lead} tone="neutral" />
          <Arrow className="!mx-auto !rotate-90" />
        </>
      )}
      <div className="space-y-6">
        {paths.map(({ label, tone, steps }) => (
          <div key={label}>
            <p
              className={`mb-3 font-semibold ${
                tone === "accent" ? "text-white" : "text-darkWhite"
              }`}
            >
              {labels[label] ?? label}
            </p>
            <Steps steps={steps} tone={tone} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two bars per row on one shared scale; every value is printed beside its bar. */
function Bars({ rows, unit, note, labels }) {
  const max = Math.max(...rows.flatMap(([, before, after]) => [before, after]));
  const format = (value) => `${value.toLocaleString("en-US")} ${unit}`;

  return (
    <div>
      <ul className="mb-6 flex gap-6 text-darkWhite" aria-hidden="true">
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-primary" /> {labels.before}
        </li>
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-secondary" /> {labels.after}
        </li>
      </ul>
      <dl className="space-y-6">
        {rows.map(([name, before, after]) => (
          <div
            key={name}
            className="grid gap-2 md:grid-cols-[11rem_1fr] md:items-center md:gap-6"
          >
            <dt className="font-medium">
              {name}
              <span className="ms-3 text-darkWhite md:ms-0 md:block">
                <bdi dir="ltr">−{Math.floor((1 - after / before) * 100)}%</bdi>
              </span>
            </dt>
            <dd className="space-y-0.5">
              {[
                [labels.before, before, "bg-primary"],
                [labels.after, after, "bg-secondary"],
              ].map(([label, value, color]) => (
                <span key={label} className="flex items-center gap-3">
                  <span className="sr-only">{label}</span>
                  {/* The track leaves room for the longest label. */}
                  <span className="flex w-[calc(100%-5.5rem)] shrink-0 grow-0 basis-auto">
                    <span
                      className={`block h-4 rounded-e ${color}`}
                      style={{ width: `${(value / max) * 100}%` }}
                    />
                  </span>
                  <span className="whitespace-nowrap text-sm" dir="ltr">
                    {format(value)}
                  </span>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-3xl text-sm text-darkWhite">{note}</p>
    </div>
  );
}

export default function Diagram({ diagram, labels }) {
  const Body = diagram.type === "bars" ? Bars : Paths;
  return (
    <div className="com-card">
      <h3 className="mb-6 font-heading text-xl font-semibold">
        {diagram.title}
      </h3>
      <Body {...diagram} labels={labels} />
    </div>
  );
}
