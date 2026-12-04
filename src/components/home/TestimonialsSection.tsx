"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { testimonialsData } from "@/data/homeData";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial =
    testimonialsData.testimonials[activeIndex];

  return (
    <section className="bg-[#f6f2ee]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        {/* =================================
            HEADER
        ================================= */}

        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#4a2917]">
            {testimonialsData.eyebrow}
          </p>

          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.02em] text-[#4a2917] sm:text-5xl">
            {testimonialsData.title}
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg">
            {testimonialsData.description}
          </p>
        </div>

        {/* =================================
            TESTIMONIAL CARD
        ================================= */}

        <div className="mt-12 rounded-[28px] bg-white p-5 sm:p-8 lg:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-[520px_1fr] lg:gap-16">
            {/* =================================
                IMAGE
            ================================= */}

            <div className="relative h-[420px] overflow-hidden rounded-2xl sm:h-[520px] lg:h-[560px]">
              <Image
                src={activeTestimonial.image}
                alt={activeTestimonial.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 520px"
                className="object-cover transition-opacity duration-500"
              />
            </div>

            {/* =================================
                CONTENT
            ================================= */}

            <div className="flex flex-col">
              {/* Rating */}

              <div className="flex items-center gap-1">
                {Array.from({
                  length: activeTestimonial.rating,
                }).map((_, index) => (
                  <span
                    key={index}
                    className="text-2xl leading-none text-[#4a2917]"
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}

              <blockquote className="mt-8 max-w-2xl text-2xl font-medium leading-[1.35] text-[#4a2917] sm:text-3xl lg:text-[32px]">
                {activeTestimonial.quote}
              </blockquote>

              {/* Client */}

              <div className="mt-8">
                <h3 className="text-lg font-semibold text-[#4a2917]">
                  {activeTestimonial.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {activeTestimonial.role}
                </p>
              </div>

              {/* Bottom Actions */}

              <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                {/* Dots */}

                <div className="flex items-center gap-4">
                  {testimonialsData.testimonials.map(
                    (testimonial, index) => (
                      <button
                        key={testimonial.id}
                        type="button"
                        aria-label={`View testimonial ${index + 1}`}
                        onClick={() =>
                          setActiveIndex(index)
                        }
                        className={`
                          rounded-full
                          border
                          transition-all
                          duration-300
                          ${
                            activeIndex === index
                              ? "h-4 w-4 border-[#4a2917] bg-[#4a2917]"
                              : "h-3 w-3 border-[#4a2917] bg-transparent"
                          }
                        `}
                      />
                    )
                  )}
                </div>

                {/* Read More */}

                <Link
                  href="/testimonials"
                  className="
                    inline-flex
                    items-center
                    gap-3
                    text-sm
                    font-semibold
                    text-[#4a2917]
                    transition
                    hover:gap-4
                  "
                >
                  Read More Stories

                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================
              STATISTICS
          ================================= */}

          <div className="mt-10 border-t border-gray-200 pt-10">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {testimonialsData.stats.map(
                (stat, index) => (
                  <div
                    key={stat.label}
                    className={`
                      px-5 py-4
                      lg:px-10
                      ${
                        index !== 0
                          ? "border-gray-200 lg:border-l"
                          : ""
                      }
                    `}
                  >
                    <p className="text-4xl font-medium tracking-tight text-[#4a2917] sm:text-5xl">
                      {stat.value}
                    </p>

                    <p className="mt-3 text-base text-[#4a2917]">
                      {stat.label}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}