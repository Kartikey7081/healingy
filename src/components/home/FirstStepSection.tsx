import { ArrowRight } from "lucide-react";

import Button from "../common/Button";

export default function FirstStepSection() {
  return (
    <section className="bg-[#f6f2ee]">
      <div
        className="
          mx-auto
          grid
          max-w-[1440px]
          gap-10
          px-6
          py-20
          sm:px-10
          lg:grid-cols-2
          lg:px-16
          lg:py-24
        "
      >
        {/* Heading */}

        <div>
          <h2
            className="
              max-w-3xl
              text-4xl
              font-medium
              leading-tight
              text-[#4a2917]
              sm:text-5xl
              lg:text-6xl
            "
          >
            Take The First Step Towards A Balanced & Fulfilling Life.
          </h2>
        </div>

        {/* Content */}

        <div className="flex flex-col justify-center">
          <p
            className="
              max-w-2xl
              text-lg
              leading-8
              text-gray-700
            "
          >
            With a team of highly qualified psychologists, we
            offer effective therapy tailored to your needs.
            Trust us to support you every step of the way.
          </p>

          {/* Divider */}

          <div className="my-7 border-t border-gray-300" />

          {/* Actions */}

          <div className="flex flex-wrap items-center gap-8">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              
              className="rounded-full bg-[#f0efee] px-7 py-4 font-semibold text-[#4a2917]"
            >
              Book a Consultation
              <ArrowRight size={18} />
            </Button>

            <a
              href="tel:15556788888"
              className="
                font-semibold
                text-[#4a2917]
                transition-colors
                hover:text-[#7a4729]
              "
            >
              Or Call Us: 1-555-678-8888
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}