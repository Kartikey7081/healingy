"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { consultationData } from "@/data/homeData";
import type { ConsultationFormValues } from "@/types/consultation";
import Button from "../common/Button";

/* =========================================================
   VALIDATION
========================================================= */

const consultationSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your name"),

  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(
      /^[0-9+\-\s()]+$/,
      "Please enter a valid phone number"
    ),

  service: z
    .string()
    .min(1, "Please select a service"),

  message: z
    .string()
    .min(10, "Please enter at least 10 characters"),
});

/* =========================================================
   COMPONENT
========================================================= */

export default function ConsultationSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),

    defaultValues: {
      name: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  /* =======================================================
     SUBMIT
  ======================================================== */

  const onSubmit = async (
    data: ConsultationFormValues
  ) => {
    console.log("Consultation Form:", data);

    // Later:
    // await consultationApi.create(data);

    reset();
  };

  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <div
        className="
          mx-auto
          max-w-[1290px]
          rounded-[24px]
          bg-[#f5f1ed]
          px-6
          py-10
          sm:px-10
          sm:py-12
          lg:px-[60px]
          lg:py-[60px]
        "
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_470px] lg:items-center lg:gap-16">

          {/* =================================================
              LEFT CONTENT
          ================================================== */}

          <div>

            {/* Eyebrow */}

            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4a2917] sm:text-sm">
              {consultationData.eyebrow}
            </p>

            {/* Title */}

            <h2
              className="
                mt-4
                max-w-[570px]
                text-3xl
                font-medium
                leading-[1.12]
                tracking-[-0.02em]
                text-[#4a2917]
                sm:text-4xl
                lg:text-[46px]
              "
            >
              {consultationData.title}
            </h2>

            {/* Description */}

            <p
              className="
                mt-6
                max-w-[570px]
                text-sm
                leading-6
                text-gray-600
                sm:text-base
                sm:leading-7
              "
            >
              {consultationData.description}
            </p>

            {/* Divider */}

            <div className="my-7 h-px w-full max-w-[540px] bg-[#ddd7d1]" />

            {/* Contact Information */}

            <div className="space-y-5">

              {/* Email */}

              <div className="flex items-start gap-3">
                <Mail
                  size={20}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#4a2917]"
                />

                <span className="text-sm text-[#4a2917] sm:text-base">
                  {consultationData.email}
                </span>
              </div>

              {/* Phone */}

              <div className="flex items-start gap-3">
                <Phone
                  size={20}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#4a2917]"
                />

                <span className="text-sm text-[#4a2917] sm:text-base">
                  {consultationData.phone}
                </span>
              </div>

              {/* Address */}

              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#4a2917]"
                />

                <span className="text-sm leading-6 text-[#4a2917] sm:text-base">
                  {consultationData.address}
                </span>
              </div>
            </div>

            {/* Open Map */}

            <button
              type="button"
              className="
                mt-7
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-[#4a2917]
                transition-all
                duration-300
                hover:gap-3
              "
            >
              Open map

              <ArrowRight size={18} />
            </button>
          </div>

          {/* =================================================
              FORM CARD
          ================================================== */}

          <div
            className="
              rounded-[20px]
              bg-white
              p-6
              shadow-sm
              sm:p-8
            "
          >

            <h3
              className="
                text-2xl
                font-medium
                text-[#4a2917]
                sm:text-3xl
              "
            >
              Get A Free Consultation
            </h3>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 space-y-4"
            >

              {/* =================================================
                  NAME
              ================================================== */}

              <div>
                <input
                  type="text"
                  placeholder="Your Name*"
                  {...register("name")}
                  className={`
                    h-12
                    w-full
                    rounded-md
                    border
                    bg-white
                    px-4
                    text-sm
                    text-[#4a2917]
                    outline-none
                    transition
                    placeholder:text-gray-400
                    focus:border-[#4a2917]
                    ${
                      errors.name
                        ? "border-red-400"
                        : "border-gray-200"
                    }
                  `}
                />

                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* =================================================
                  PHONE
              ================================================== */}

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  {...register("phone")}
                  className={`
                    h-12
                    w-full
                    rounded-md
                    border
                    bg-white
                    px-4
                    text-sm
                    text-[#4a2917]
                    outline-none
                    transition
                    placeholder:text-gray-400
                    focus:border-[#4a2917]
                    ${
                      errors.phone
                        ? "border-red-400"
                        : "border-gray-200"
                    }
                  `}
                />

                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* =================================================
                  SERVICE
              ================================================== */}

              <div>
                <select
                  {...register("service")}
                  className={`
                    h-12
                    w-full
                    rounded-md
                    border
                    bg-white
                    px-4
                    text-sm
                    outline-none
                    transition
                    focus:border-[#4a2917]
                    ${
                      errors.service
                        ? "border-red-400"
                        : "border-gray-200"
                    }
                    ${
                      errors.service
                        ? "text-red-500"
                        : "text-[#4a2917]"
                    }
                  `}
                  defaultValue=""
                >
                  <option
                    value=""
                    disabled
                  >
                    Choose Services
                  </option>

                  {consultationData.services.map(
                    (service) => (
                      <option
                        key={service}
                        value={service}
                      >
                        {service}
                      </option>
                    )
                  )}
                </select>

                {errors.service && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.service.message}
                  </p>
                )}
              </div>

              {/* =================================================
                  MESSAGE
              ================================================== */}

              <div>
                <textarea
                  rows={4}
                  placeholder="Your message"
                  {...register("message")}
                  className={`
                    min-h-[100px]
                    w-full
                    resize-none
                    rounded-md
                    border
                    bg-white
                    px-4
                    py-3
                    text-sm
                    text-[#4a2917]
                    outline-none
                    transition
                    placeholder:text-gray-400
                    focus:border-[#4a2917]
                    ${
                      errors.message
                        ? "border-red-400"
                        : "border-gray-200"
                    }
                  `}
                />

                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* =================================================
                  SUBMIT
              ================================================== */}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="
                  h-12
                  w-full
                  rounded-md
                  bg-[#f8d3b8]
                  px-6
                  text-sm
                  font-semibold
                  text-[#4a2917]
                  transition
                  duration-300
                  hover:bg-[#f4c5a4]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Submit"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}