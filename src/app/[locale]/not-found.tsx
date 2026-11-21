"use client";

import Link from "next/link";

import { ROUTES } from "@/constants";
import { useDictionary } from "@/hooks";

export default function NotFound() {
  const { dict, locale } = useDictionary();

  return (
    <section className="grid min-h-svh place-items-center bg-[linear-gradient(180deg,#2a6de0_0%,#8cc0f6_70%,#f3f6f1_100%)] px-4 text-center">
      <div>
        <p className="text-[28vw] leading-none font-bold tracking-[-0.06em] text-white/80 sm:text-[12rem]">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{dict.notFound.title}</h1>
        <p className="mt-3 text-white/80">{dict.notFound.description}</p>
        <Link
          href={ROUTES.home(locale)}
          className="mt-8 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
        >
          {dict.notFound.back}
        </Link>
      </div>
    </section>
  );
}
