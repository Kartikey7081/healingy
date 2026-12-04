"use client";

import Image from "next/image";

import { heroData } from "@/data/homeData";

export default function HeroSection() {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        aspect-video
        lg:aspect-auto
        lg:h-[600px]
      "
    >
      <Image
        src={heroData.image}
        alt="Healingy"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    </section>
  );
}