"use client";

import React from "react";
import Image from "next/image";
import { BsTelephone } from "react-icons/bs";
import { CiMail } from "react-icons/ci";
import { FaLinkedinIn } from "react-icons/fa";
import { LuGithub } from "react-icons/lu";
import { SlLocationPin } from "react-icons/sl";
import icon from "../../assets/icon2.png";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useSnackbar } from "notistack";
import { siteConfig } from "@/lib/site";

export default function Contact({ t, newTab }) {
  const { enqueueSnackbar } = useSnackbar();

  const sendEmail = async (values, { setSubmitting, resetForm }) => {
    // Loaded on demand: nothing about this form needs the emailjs client until
    // the visitor presses Send.
    const { default: emailjs } = await import("emailjs-com");

    // Sending email to the intended recipient (you)
    emailjs
      .send("service_ekbumd9", "template_u43am0v", values, "gHavnqOTeI7VGtZ5N")
      .then(
        (result) => {
          enqueueSnackbar(t.sent, {
            autoHideDuration: 3000,
          });

          emailjs
            .send(
              "service_ekbumd9",
              "template_xoxdsgy",
              {
                sender_email: values.email,
                sender_name: values.name,
                subject: values.subject,
                message: values.message,
              },
              "gHavnqOTeI7VGtZ5N",
            )
            .then(
              (confirmationResult) => {
                enqueueSnackbar(t.confirmed, {
                  variant: "success",
                  autoHideDuration: 3000,
                });
              },
              (confirmationError) => {
                enqueueSnackbar(t.confirmFailed, {
                  variant: "warning",
                  autoHideDuration: 3000,
                });
              },
            );

          setSubmitting(false);
          resetForm();
        },
        (error) => {
          enqueueSnackbar(t.failed, {
            variant: "error",
            autoHideDuration: 3000,
          });
          setSubmitting(false);
        },
      );
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .required(t.errors.nameRequired)
      .min(3, t.errors.nameMin)
      .max(20, t.errors.nameMax),
    email: Yup.string()
      .required(t.errors.emailRequired)
      .email(t.errors.emailInvalid),
    subject: Yup.string()
      .required(t.errors.subjectRequired)
      .min(5, t.errors.subjectMin),
    message: Yup.string()
      .required(t.errors.messageRequired)
      .min(5, t.errors.messageMin),
  });

  return (
    <div className="page-shell space-y-5 py-10 md:py-16">
      {/* Contact and Social Info Section */}
      <h1 className="sr-only">{t.title}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-5 justify-between">
        <div className="col-span-1 md:col-span-1 grid gap-10">
          <div className="flex flex-col justify-between gap-5">
            <h2 className="font-heading font-semibold text-2xl">{t.info}</h2>
            <div className="flex gap-5">
              <div className="p-3 bg-card-reverseDark rounded-lg">
                <CiMail className="text-3xl" aria-hidden="true" />
              </div>
              <div>
                <p className="text-primary font-body">{t.mail}</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-secondary transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="p-3 bg-card-reverseDark rounded-lg">
                <BsTelephone className="text-3xl" aria-hidden="true" />
              </div>
              <div>
                <p className="text-primary font-body">{t.call}</p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  dir="ltr"
                  className="hover:text-secondary transition-colors"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="p-3 bg-card-reverseDark rounded-lg">
                <SlLocationPin className="text-3xl" aria-hidden="true" />
              </div>
              <div>
                <p className="text-primary font-body">{t.location}</p>
                <p>{t.country}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="font-heading font-semibold text-2xl">{t.social}</h2>
            <ul className="flex gap-5">
              <li className="p-5 rounded-full bg-card-reverseDark hover:bg-card-light hover:text-black transition-colors duration-200">
                <a
                  href="https://github.com/AyaHany0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub, ${newTab}`}
                >
                  <LuGithub className="text-3xl" aria-hidden="true" />
                </a>
              </li>
              <li className=" p-5 rounded-full bg-card-reverseDark hover:bg-card-light hover:text-black transition-colors duration-200">
                <a
                  href="https://www.linkedin.com/in/aya-hany-web-developer"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn, ${newTab}`}
                >
                  <FaLinkedinIn className="text-3xl" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="col-span-1 md:col-span-2 gap-5">
          <div className="com-card  space-y-8">
            <div className="flex justify-between">
              <h2 className="text-3xl font-heading font-semibold">
                {t.headingStart}{" "}
                <span className="text-secondary">{t.headingAccent}</span>
              </h2>
              <Image src={icon} alt="" className="md:-mt-6 -mt-5" />
            </div>

            <Formik
              initialValues={{ name: "", email: "", subject: "", message: "" }}
              validationSchema={validationSchema}
              onSubmit={sendEmail}
            >
              {({ isSubmitting }) => (
                // Yup shows every error in the page's language; the browser's own
                // bubble would add one in the browser's language on top.
                <Form noValidate>
                  <div className="space-y-5 py-8">
                    <div className="relative">
                      <Field
                        type="text"
                        id="name"
                        name="name"
                        className="block rounded-t-md px-2.5 pb-2.5 pt-5 w-full text-sm text-white bg-card-reverseDark border-2 border-subprimary border-b-primary outline-none focus:border-secondary peer"
                        placeholder=" "
                      />
                      <label
                        htmlFor="name"
                        className="absolute text-lg text-primary duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-top-left rtl:origin-top-right start-2.5 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
                      >
                        {t.fields.name}
                      </label>
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-red-400 text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Field
                        type="email"
                        id="email"
                        name="email"
                        className="block rounded-t-md px-2.5 pb-2.5 pt-5 w-full text-sm text-white bg-card-reverseDark border-2 border-subprimary border-b-primary outline-none focus:border-secondary peer"
                        placeholder=" "
                      />
                      <label
                        htmlFor="email"
                        className="absolute text-lg text-primary duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-top-left rtl:origin-top-right start-2.5 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
                      >
                        {t.fields.email}
                      </label>
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-400 text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Field
                        type="text"
                        id="subject"
                        name="subject"
                        className="block rounded-t-md px-2.5 pb-2.5 pt-5 w-full text-sm text-white bg-card-reverseDark border-2 border-subprimary border-b-primary outline-none focus:border-secondary peer"
                        placeholder=" "
                      />
                      <label
                        htmlFor="subject"
                        className="absolute text-lg text-primary duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-top-left rtl:origin-top-right start-2.5 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
                      >
                        {t.fields.subject}
                      </label>
                      <ErrorMessage
                        name="subject"
                        component="div"
                        className="text-red-400 text-sm"
                      />
                    </div>

                    <div className="relative">
                      <Field
                        as="textarea"
                        rows="4"
                        id="message"
                        name="message"
                        className="block rounded-t-md px-2.5 pb-2.5 pt-5 w-full text-sm text-white bg-card-reverseDark border-2 border-subprimary border-b-primary outline-none focus:border-secondary peer"
                        placeholder=" "
                      />
                      <label
                        htmlFor="message"
                        className="absolute text-lg text-primary duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-top-left rtl:origin-top-right start-2.5 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
                      >
                        {t.fields.message}
                      </label>
                      <ErrorMessage
                        name="message"
                        component="div"
                        className="text-red-400 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 w-full cursor-pointer text-black bg-white hover:bg-secondary rounded-lg font-semibold disabled:opacity-60 transition-colors duration-300"
                    >
                      {isSubmitting ? t.sending : t.send}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
