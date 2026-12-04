"use client";

import { processData } from "@/data/homeData";

export default function HowWeWorkSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        {/* =========================
            HEADER
        ========================== */}

        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#4a2917]">
            {processData.eyebrow}
          </p>

          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.02em] text-[#4a2917] sm:text-5xl">
            {processData.title}
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg">
            {processData.description}
          </p>
        </div>

        {/* =========================
            DESKTOP PROCESS
        ========================== */}

        <div className="relative mt-16 hidden lg:block">
          {/* Connecting Line */}

          <div className="absolute left-[12.5%] right-[12.5%] top-9 h-[3px] bg-gray-200" />

          {/* Steps */}

          <div className="relative grid grid-cols-4">
            {processData.steps.map((step) => (
              <div
                key={step.id}
                className="flex flex-col items-center text-center"
              >
                {/* Number */}

                <div
                  className="
                    relative
                    z-10
                    flex
                    h-[72px]
                    w-[72px]
                    items-center
                    justify-center
                    rounded-full
                    bg-[#fbd8bd]
                    text-3xl
                    font-medium
                    text-[#4a2917]
                  "
                >
                  {step.id}
                </div>

                {/* Content */}

                <div className="mt-10 max-w-[290px]">
                  <h3 className="text-2xl font-medium leading-tight text-[#4a2917]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-base leading-7 text-[#4a2917]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================
            MOBILE / TABLET PROCESS
        ========================== */}

        <div className="relative mt-14 lg:hidden">
          {/* Vertical Line */}

          <div className="absolute bottom-10 left-[27px] top-10 w-[2px] bg-gray-200" />

          <div className="space-y-10">
            {processData.steps.map((step) => (
              <div
                key={step.id}
                className="relative flex gap-6"
              >
                {/* Number */}

                <div
                  className="
                    relative
                    z-10
                    flex
                    h-14
                    w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-[#fbd8bd]
                    text-2xl
                    font-medium
                    text-[#4a2917]
                  "
                >
                  {step.id}
                </div>

                {/* Content */}

                <div className="pt-1">
                  <h3 className="text-xl font-medium leading-tight text-[#4a2917] sm:text-2xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}