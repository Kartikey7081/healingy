"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { servicesData } from "@/data/homeData";
import Button from "../common/Button";

export default function ServicesSection() {
  return (
    <section className="bg-[#f6f2ee]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        {/* =========================
            SECTION HEADER
        ========================== */}

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#4a2917]">
              {servicesData.eyebrow}
            </p>

            <h2 className="mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#4a2917] sm:text-5xl">
              {servicesData.title}
            </h2>

            <p className="mt-4 text-base text-gray-600 sm:text-lg">
              {servicesData.description}
            </p>
          </div>

          <Button
            href="/services"
            className="
              inline-flex
              shrink-0
              items-center
              justify-center
              gap-3
              rounded-full
              border-2
              border-[#4a2917]
             !px-5
             !py-4
              !h-11
              text-sm
              font-semibold
              text-[#4a2917]
              transition-all
              duration-300
              hover:bg-[#4a2917]
              hover:text-white
            "
          >
            {servicesData.buttonText}

            <ArrowRight size={18} />
          </Button>
        </div>

        {/* =========================
            SERVICES GRID
        ========================== */}

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="
                group
                relative
                min-h-[280px]
                overflow-hidden
                rounded-2xl
                bg-white
              "
            >
              {/* =========================
                  BACKGROUND IMAGE
              ========================== */}

              <div
                className="
                  absolute
                  inset-0
                  z-0
                  overflow-hidden
                "
              >
                <Image
                  src={servicesData.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="
                    object-cover
                    object-center
                  "
                />

                {/* Dark overlay */}

                <div className="absolute inset-0 bg-black/45" />
              </div>

              {/* =========================
                  COVER
              ========================== */}

              <div
                className="
                  absolute
                  inset-0
                  z-10
                  origin-left
                  bg-white
                  transition-transform
                  duration-700
                  ease-[cubic-bezier(0.77,0,0.175,1)]
                  group-hover:scale-x-0
                "
              />

              {/* =========================
                  CONTENT
              ========================== */}

              <div
                className="
                  relative
                  z-20
                  flex
                  min-h-[280px]
                  flex-col
                  p-7
                  text-[#4a2917]
                  transition-colors
                  duration-300
                  group-hover:text-white
                "
              >
                {/* Title */}

                <h3 className="text-2xl font-medium leading-tight">
                  {service.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    mt-4
                    max-w-sm
                    text-base
                    leading-7
                    text-[#4a2917]
                    transition-colors
                    duration-300
                    group-hover:text-white/90
                  "
                >
                  {service.description}
                </p>

                {/* Read More */}

                <div className="mt-auto flex items-center gap-3 pt-8 text-sm font-semibold">
                  Read More

                  <ArrowRight
                    size={20}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}