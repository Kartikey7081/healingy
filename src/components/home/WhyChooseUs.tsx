"use client";

import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";

import { whyChooseUsData } from "@/data/homeData";
import Button from "../common/Button";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        <div
          className="
            grid
            grid-cols-1
            gap-10
            py-12
            sm:gap-12
            sm:py-16
            lg:grid-cols-2
            lg:items-center
            lg:gap-14
            lg:py-20
            xl:gap-20
          "
        >
          {/* =========================
              LEFT CONTENT
          ========================== */}

          <div className="flex min-w-0 flex-col justify-center">
            {/* Eyebrow */}

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4a2917] sm:text-sm">
              {whyChooseUsData.eyebrow}
            </p>

            {/* Heading */}

            <h2
              className="
                mt-4
                max-w-2xl
                text-3xl
                font-medium
                leading-[1.15]
                tracking-[-0.02em]
                text-[#4a2917]
                sm:mt-5
                sm:text-4xl
                md:text-5xl
              "
            >
              {whyChooseUsData.title}
            </h2>

            {/* Description */}

            <p
              className="
                mt-4
                max-w-2xl
                text-sm
                leading-6
                text-gray-600
                sm:mt-5
                sm:text-base
                sm:leading-7
                md:text-lg
                md:leading-8
              "
            >
              {whyChooseUsData.description}
            </p>

            {/* Divider */}

            <div className="my-6 h-px w-full bg-gray-200 sm:my-8" />

            {/* Benefits */}

            <div className="space-y-5 sm:space-y-7">
              {whyChooseUsData.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex min-w-0 items-start gap-3"
                >
                  {/* Check Icon */}

                  <div
                    className="
                      mt-1
                      flex
                      h-[22px]
                      w-[22px]
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#fbd5bb]
                      sm:h-[23px]
                      sm:w-[23px]
                    "
                  >
                    <Check
                      size={14}
                      strokeWidth={2.5}
                      className="text-[#4a2917]"
                    />
                  </div>

                  {/* Benefit Content */}

                  <div className="min-w-0">
                    <h3
                      className="
                        text-lg
                        font-medium
                        leading-6
                        text-[#4a2917]
                        sm:text-xl
                        sm:leading-7
                      "
                    >
                      {benefit.title}
                    </h3>

                    <p
                      className="
                        mt-1.5
                        max-w-2xl
                        text-sm
                        leading-6
                        text-[#4a2917]
                        sm:mt-2
                        sm:text-base
                        sm:leading-7
                      "
                    >
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}

            <div className="mt-7 sm:mt-9">
              <Button
                href="/contact"
                className="
                  !h-11
                  inline-flex
                  items-center
                  gap-2.5
                  rounded-full
                  border-2
                  border-[#4a2917]
                  !px-6
                  !py-2.5
                  !text-sm
                  font-semibold
                  text-[#4a2917]
                  sm:!h-12
                  sm:gap-3
                  sm:!px-7
                  sm:!py-3
                  sm:!text-base
                "
              >
                Contact Us Now
                <ArrowRight size={19} />
              </Button>
            </div>
          </div>

          {/* =========================
              RIGHT IMAGE
          ========================== */}
<div
  className="
    group
    relative
    w-full
    h-[350px]
    overflow-hidden
    rounded-[20px]
    sm:h-[450px]
    md:h-[550px]
    lg:h-[620px]
    xl:h-[680px]
  "
>
  <Image
    src={whyChooseUsData.image}
    alt="Psychologist providing professional counseling"
    fill
    priority
    sizes="(max-width: 1023px) 100vw, 50vw"
    className="
      object-cover
      object-[center_15%]
      lg:object-center
    "
  />

  {/* Vertical shadow 1 — moves top → bottom */}
<div
  className="
    pointer-events-none
    absolute
    left-[35%]
    top-0
    h-[120px]
    w-[18px]
    -translate-y-[150px]
    bg-black/15
    blur-[6px]
    opacity-0
    transition-all
    duration-[1400ms]
    ease-in-out
    group-hover:translate-y-[450px]
    group-hover:opacity-100
    md:h-[160px]
    md:w-[22px]
    md:group-hover:translate-y-[550px]
    lg:h-[180px]
    lg:w-[24px]
    lg:group-hover:translate-y-[620px]
    xl:group-hover:translate-y-[680px]
  "
/>

{/* Vertical shadow 2 — moves bottom → top */}
<div
  className="
    pointer-events-none
    absolute
    left-[60%]
    bottom-0
    h-[120px]
    w-[18px]
    translate-y-[150px]
    bg-black/15
    blur-[6px]
    opacity-0
    transition-all
    duration-[1400ms]
    ease-in-out
    group-hover:-translate-y-[450px]
    group-hover:opacity-100
    md:h-[160px]
    md:w-[22px]
    md:group-hover:-translate-y-[550px]
    lg:h-[180px]
    lg:w-[24px]
    lg:group-hover:-translate-y-[620px]
    xl:group-hover:-translate-y-[680px]
  "
/>
</div>
        </div>
      </div>
    </section>
  );
}