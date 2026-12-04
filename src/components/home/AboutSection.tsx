"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { aboutData } from "@/data/homeData";
import Button from "../common/Button";

export default function AboutSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="relative flex min-h-[560px] flex-col items-center justify-center overflow-hidden border-b border-gray-200 py-24 text-center sm:py-28 lg:py-32">
          {/* Healingy Logo Background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              z-0
              -translate-x-1/2
              -translate-y-1/2
            "
          >
            <Image
            src={aboutData.image}
              alt=""
              width={300}
              height={300}
              className="h-[220px] w-[220px] object-contain opacity-[0.045] sm:h-[260px] sm:w-[260px] lg:h-[300px] lg:w-[300px]"
            />
          </div>

          {/* Content */}

          <div className="relative z-10 mx-auto max-w-5xl">
            {/* Eyebrow */}

            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4a2917]">
              {aboutData.eyebrow}
            </p>

            {/* Heading */}

            <h2
              className="
                mx-auto
                mt-6
                max-w-4xl
                text-4xl
                font-medium
                leading-[1.12]
                tracking-[-0.02em]
                text-[#4a2917]
                sm:text-5xl
                lg:text-[48px]
                xl:text-[52px]
              "
            >
              {aboutData.title}
            </h2>

            {/* Description */}

            <p
              className="
                mx-auto
                mt-7
                max-w-4xl
                text-base
                leading-7
                text-gray-500
                sm:text-lg
                sm:leading-8
              "
            >
              {aboutData.description}
            </p>

            {/* Button */}

            <div className="mt-9">
              <Button
                href="/about"
                className="
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  border-2
                  border-[#4a2917]
                  !px-7
                  !py-3.5
                  !h-12
                  text-sm
                  font-semibold
                  text-[#4a2917]
                  transition-all
                  duration-300
                  hover:bg-[#4a2917]
                  hover:text-white
                "
              >
                {aboutData.buttonText}

                <ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}