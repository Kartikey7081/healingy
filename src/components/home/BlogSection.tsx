"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { blogData } from "@/data/homeData";

export default function BlogSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">

        {/* =========================
            SECTION HEADER
        ========================== */}

        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4a2917] sm:text-sm">
            {blogData.eyebrow}
          </p>

          <h2 className="mt-4 text-3xl font-medium leading-tight tracking-[-0.02em] text-[#4a2917] sm:mt-5 sm:text-5xl">
            {blogData.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 sm:mt-5 sm:text-lg sm:leading-7">
            {blogData.description}
          </p>
        </div>

        {/* =====================================================
            DESKTOP / TABLET
        ====================================================== */}

        <div className="mt-10 hidden sm:block lg:mt-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {blogData.posts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
              />
            ))}
          </div>
        </div>

        {/* =====================================================
            MOBILE SLIDER
        ====================================================== */}

        <div className="mt-8 block sm:hidden">
          <Swiper
            modules={[Pagination]}
            slidesPerView={1}
            spaceBetween={20}
            pagination={{
              clickable: true,
            }}
            className="blog-mobile-slider"
          >
            {blogData.posts.map((post) => (
              <SwiperSlide key={post.id}>
                <BlogCard post={post} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   BLOG CARD
========================================================= */

function BlogCard({
  post,
}: {
  post: (typeof blogData.posts)[number];
}) {
  return (
    <article className="group">
      {/* Image */}

      <Link
        href={`/blogs/${post.slug}`}
        className="relative block overflow-hidden rounded-xl"
      >
        <div className="relative aspect-[0.72] w-full">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="
              (max-width: 639px) 100vw,
              (max-width: 1023px) 50vw,
              25vw
            "
            className="
              object-cover
              transition-transform
              duration-500
              ease-out
              group-hover:scale-105
            "
          />
        </div>

        {/* Date Badge */}

        <div
          className="
            absolute
            left-0
            top-0
            flex
            h-[62px]
            w-[58px]
            flex-col
            items-center
            justify-center
            rounded-br-xl
            bg-[#4a2917]
            text-white
            sm:h-[68px]
            sm:w-[60px]
          "
        >
          <span className="text-sm font-semibold leading-none sm:text-base">
            {post.day}
          </span>

          <span className="mt-1 text-xs font-semibold sm:text-sm">
            {post.month}
          </span>
        </div>
      </Link>

      {/* Content */}

      <div className="mt-5 sm:mt-6">
        <p className="text-[11px] font-medium tracking-[0.08em] text-gray-500 sm:text-sm">
          {post.category}
        </p>

        <Link
          href={`/blogs/${post.slug}`}
          className="
            mt-2
            block
            text-xl
            font-medium
            leading-[1.25]
            text-[#4a2917]
            transition-colors
            duration-300
            hover:text-[#7a492c]
            sm:mt-3
            sm:text-2xl
          "
        >
          {post.title}
        </Link>

        {/* Read More */}

        <Link
          href={`/blogs/${post.slug}`}
          className="
            mt-4
            inline-flex
            items-center
            gap-2
            text-sm
            font-semibold
            text-[#4a2917]
            transition-all
            duration-300
            hover:gap-3
            sm:mt-5
          "
        >
          Read More

          <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}