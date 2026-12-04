"use client";

import Link from "next/link";
import {
  
  Send,
  Mail,

} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  
  FaTwitter,
} from "react-icons/fa";
import { footerData } from "@/data/footerData";

const socialIcons = {
  FaFacebook,
  X: FaTwitter,
  FaInstagram,
  Skype: Mail,
  Telegram: Send,
};

export default function Footer() {
  return (
    <footer className="bg-[#28231f] text-white">

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-16 lg:py-14">

        {/* ===================================================
            TOP
        ==================================================== */}

        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center sm:justify-between">

          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center">
              <span className="text-3xl text-[#f8d3b8]">
                ♧
              </span>
            </div>

            <span className="text-3xl font-medium tracking-tight">
              Healingy
            </span>
          </Link>

          {/* Social */}

          {/* Social */}

<div className="flex flex-wrap items-center gap-3">
  <span className="mr-1 text-sm font-semibold">
    Follow Us On:
  </span>

  {footerData.socialLinks.map((social) => {
    const Icon =
      socialIcons[
        social.label as keyof typeof socialIcons
      ];

    if (!Icon) {
      return null;
    }

    return (
      <Link
        key={social.label}
        href={social.href}
        aria-label={social.label}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          border
          border-white/15
          text-white
          transition-all
          duration-300
          hover:border-[#f8d3b8]
          hover:bg-[#f8d3b8]
          hover:text-[#4a2917]
        "
      >
        <Icon size={17} />
      </Link>
    );
  })}
</div>
        </div>

        {/* ===================================================
            LINKS + NEWSLETTER
        ==================================================== */}

        <div
          className="
            grid
            gap-10
            py-10
            sm:grid-cols-2
            lg:grid-cols-[1fr_1.15fr_1fr_1.5fr]
            lg:gap-12
          "
        >

          {/* Company */}

          <FooterColumn
            title="Our Company"
            links={footerData.companyLinks}
          />

          {/* Services */}

          <FooterColumn
            title="Our Services"
            links={footerData.serviceLinks}
          />

          {/* Therapists */}

          <FooterColumn
            title="Our Therapists"
            links={footerData.therapistLinks}
          />

          {/* Newsletter */}

          {/* <Newsletter /> */}
        </div>

        {/* ===================================================
            BOTTOM
        ==================================================== */}

        <div
          className="
            flex
            flex-col
            gap-4
            border-t
            border-white/10
            pt-5
            text-sm
            text-gray-400
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p>{footerData.copyright}</p>

          <div className="flex items-center gap-4">
            {footerData.legalLinks.map(
              (link, index) => (
                <div
                  key={link.label}
                  className="flex items-center gap-4"
                >
                  {index > 0 && (
                    <span className="text-white/20">
                      |
                    </span>
                  )}

                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   FOOTER COLUMN
========================================================= */

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}) {
  return (
    <div>
      <h3 className="text-lg font-medium text-white">
        {title}
      </h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="
                text-sm
                text-gray-400
                transition
                hover:text-[#f8d3b8]
              "
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================
   NEWSLETTER
========================================================= */

function Newsletter() {
  return (
    <div>
      <h3 className="text-lg font-medium text-white">
        {footerData.newsletterTitle}
      </h3>

      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
        className="mt-5"
      >
        <div className="flex overflow-hidden rounded-lg bg-[#403a36]">
          <input
            type="email"
            placeholder="Your email address"
            className="
              min-w-0
              flex-1
              bg-transparent
              px-5
              py-4
              text-sm
              text-white
              outline-none
              placeholder:text-gray-400
            "
          />

          <button
            type="submit"
            aria-label="Subscribe"
            className="
              flex
              w-16
              shrink-0
              items-center
              justify-center
              bg-[#f8d3b8]
              text-[#4a2917]
              transition
              hover:bg-[#f4c5a4]
            "
          >
            <Send size={19} />
          </button>
        </div>
      </form>

      <p className="mt-5 max-w-[390px] text-sm leading-6 text-gray-400">
        {footerData.newsletterDescription}
      </p>
    </div>
  );
}