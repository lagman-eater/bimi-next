"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  X,
} from "lucide-react";
import styles from "./Institute.module.css";

const items = [
  {
    icon: "/images/bimiBotIcon1.svg",
    textKey: "Item1",
  },
  {
    icon: "/images/bimiBotIcon2.svg",
    textKey: "Item2",
  },
  {
    icon: "/images/bimiBotIcon3.svg",
    textKey: "Item3",
  },
  {
    icon: "/images/bimiBotIcon4.svg",
    textKey: "Item4",
  },
  {
    icon: "/images/bimiBotIcon5.svg",
    textKey: "Item5",
  },
  {
    icon: "/images/bimiBotIcon6.svg",
    textKey: "Item6",
  },
];

export default function BIMISection({
  messages,
  lang,
}: {
  messages: any;
  lang: "en" | "ru" | "kg";
}) {
  const [activeItem, setActiveItem] = useState<number | null>(null);

  const dict = messages.Institute.BIU;
  

  const mainVideoSrc =
    lang === "ru"
      ? "/videos/main/vid1RU.mp4"
      : lang === "kg"
      ? "/videos/main/vid1KG.mp4"
      : "/videos/main/vid1EN.mp4";

  const closeModal = () => setActiveItem(null);

  const renderItem = (item: any, index: number) => (
    <button
      key={item.textKey}
      type="button"
      className="group flex w-full items-center gap-4 rounded-[2rem] border border-white/15 bg-white/10 p-4 text-left shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md"
      data-aos="fade-up"
      onClick={() => setActiveItem(index)}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 transition-colors duration-200 group-hover:border-primary/20 group-hover:bg-primary/10">
        <img src={item.icon} alt="" className="h-7 w-7" />
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
        <p className="min-w-0 text-sm font-semibold leading-6 text-white transition-colors duration-200 group-hover:text-foreground md:text-base">
          {dict.Bot.List[item.textKey]}
        </p>

        <ArrowRight className="h-5 w-5 shrink-0 text-white/70 transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary" />
      </div>
    </button>
  );

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
          style={{ backgroundImage: "url('/images/instituteBimi.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2149] via-[#304C9C]/90 to-[#304C9C]/20" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-[0.95fr_1.05fr]">
          <div data-aos="fade-down" data-aos-delay="200">
            <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 shadow-sm backdrop-blur">
              BIMI
            </p>

            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              {dict.Main.Title}
            </h1>

            <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-white/80 md:text-lg">
              <p>{dict.Main.Text1}</p>
              <p>{dict.Main.Text2}</p>
              <p>{dict.Main.Text3}</p>
            </div>
          </div>

          <div
            className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl shadow-black/20 backdrop-blur"
            data-aos="fade-down"
            data-aos-delay="250"
          >
            <video
              controls
              preload="metadata"
              playsInline
              className="aspect-video w-full rounded-[1.5rem] bg-black object-cover"
            >
              <source src={mainVideoSrc} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F6FF] py-16 font-pt-sans">
        <div
          className="max-w-7xl mx-auto px-4"
          data-aos="fade-down"
          data-aos-delay="300"
        >
          <div className="mb-14 text-center md:text-left">
            <h2 className="text-[36px] font-bold text-bimi-dark-blue">
              {dict.Section.Top.Title}
            </h2>
            <p className="mt-6 text-[16px] font-normal leading-[24px]">
              {dict.Section.Top.Text}
            </p>
          </div>

          <div className="flex flex-col items-center gap-12 md:gap-16">
            <div
              className="flex flex-col items-center gap-6 max-w-md text-center"
              data-aos="fade-down"
              data-aos-delay="100"
            >
              <div className="min-w-[52px] min-h-[52px]">
                <Image
                  src="/images/bimiIcon1.svg"
                  alt="Mission Icon"
                  width={52}
                  height={52}
                />
              </div>
              <p className="text-[16px] leading-[24px]">
                <span className="font-bold text-[#2857FE]">
                  {dict.Section.Top.LeftBlue}{" "}
                </span>
                {dict.Section.Top.Left}
              </p>
            </div>

            <div className="w-full max-w-md mx-auto">
              <div className={styles["gradient-line"]} />
            </div>

            <div className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-10 md:mb-12">
                <div
                  className="flex flex-col items-center gap-4 text-center max-w-md mx-auto"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="min-w-[52px] min-h-[52px]">
                    <Image
                      src="/images/bimiIcon2.svg"
                      alt="Aim 1 Icon"
                      width={52}
                      height={52}
                    />
                  </div>
                  <p className="text-[16px] leading-[24px]">
                    <span className="font-bold text-[#000000]">
                      {dict.Section.Top.RightBlue} №1:{" "}
                    </span>
                    {dict.Section.Bot.Item1}
                  </p>
                </div>

                <div
                  className="flex flex-col items-center gap-4 text-center max-w-md mx-auto"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="min-w-[52px] min-h-[52px]">
                    <Image
                      src="/images/bimiIcon2.svg"
                      alt="Aim 2 Icon"
                      width={52}
                      height={52}
                    />
                  </div>
                  <p className="text-[16px] leading-[24px]">
                    <span className="font-bold text-[#000000]">
                      {dict.Section.Top.RightBlue} №2:{" "}
                    </span>
                    {dict.Section.Bot.Item2}
                  </p>
                </div>
              </div>

              <div
                className="flex justify-center"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="flex flex-col items-center gap-4 text-center max-w-md">
                  <div className="min-w-[52px] min-h-[52px]">
                    <Image
                      src="/images/bimiIcon2.svg"
                      alt="Aim 3 Icon"
                      width={52}
                      height={52}
                    />
                  </div>
                  <p className="text-[16px] leading-[24px]">
                    <span className="font-bold text-[#000000]">
                      {dict.Section.Top.RightBlue} №3:{" "}
                    </span>
                    {dict.Section.Bot.Item3}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-16 font-pt-sans">
          <div className="max-w-7xl mx-auto px-4">
            <h2
              className="text-[32px] font-bold text-bimi-dark-blue mb-12 text-center md:text-left"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {dict.Section.Bot.Title}
            </h2>

            <div className="flex flex-col gap-10 px-10">
              <div
                className="relative bg-white shadow-[0px_0px_15px_0px_rgba(40,87,254,0.1)] p-6 rounded-2xl md:self-end md:max-w-[70%] transition-colors duration-300 ease-in-out hover:bg-[#5177FE] group"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <div className="absolute top-2 -left-8">
                  <Image
                    src="/images/bimiIcon3.svg"
                    alt="Check Icon"
                    width={60}
                    height={60}
                    className="transition-colors duration-300 ease-in-out"
                  />
                </div>
                <p className="text-[16px] leading-[24px] pl-8 text-black group-hover:text-white transition-colors duration-300 ease-in-out">
                  {dict.Section.Bot.Item4}
                </p>
              </div>

              <div
                className="relative bg-white shadow-[0px_0px_15px_0px_rgba(40,87,254,0.1)] p-6 rounded-2xl md:max-w-[70%] transition-colors duration-300 ease-in-out hover:bg-[#5177FE] group"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <div className="absolute top-2 -left-8">
                  <Image
                    src="/images/bimiIcon3.svg"
                    alt="Check Icon"
                    width={60}
                    height={60}
                    className="transition-colors duration-300 ease-in-out"
                  />
                </div>
                <p className="text-[16px] leading-[24px] pl-8 text-black group-hover:text-white transition-colors duration-300 ease-in-out">
                  {dict.Section.Bot.Item5}
                </p>
              </div>

              <div
                className="relative bg-white shadow-[0px_0px_15px_0px_rgba(40,87,254,0.1)] p-6 rounded-2xl md:self-end md:max-w-[70%] transition-colors duration-300 ease-in-out hover:bg-[#5177FE] group"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <div className="absolute top-2 -left-8">
                  <Image
                    src="/images/bimiIcon3.svg"
                    alt="Check Icon"
                    width={60}
                    height={60}
                    className="transition-colors duration-300 ease-in-out"
                  />
                </div>
                <p className="text-[16px] leading-[24px] pl-8 text-black group-hover:text-white transition-colors duration-300 ease-in-out">
                  {dict.Section.Bot.Item6}
                </p>
              </div>
            </div>

            <div className="mt-12 space-y-6">
              <p
                className="text-[16px] leading-[24px]"
                data-aos="fade-down"
                data-aos-delay="200"
              >
                {dict.Section.Bot.Text1}
              </p>

              <p
                className="text-[16px] leading-[24px]"
                data-aos="fade-down"
                data-aos-delay="200"
              >
                {dict.Section.Bot.Text2}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-20 font-pt-sans"
        style={{ backgroundImage: "url(/images/bimiBg.png)" }}
      >
        <div className="absolute inset-0 bg-[#0F2149]/40" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 max-w-4xl">
            <h2
              className="text-3xl font-extrabold tracking-tight text-white md:text-5xl"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {dict.Bot.Title}
            </h2>

            <p
              className="mt-6 max-w-4xl text-base leading-8 text-white/80 md:text-lg"
              data-aos="fade-down"
              data-aos-delay="300"
            >
              {dict.Bot.Text}
            </p>
          </div>

          <div className="grid gap-5 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-3">
            {items.map((item, index) => renderItem(item, index))}
          </div>
        </div>

        {activeItem !== null && (
          <div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
            onClick={closeModal}
          >
            <div
              className="relative z-50 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-background p-6 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                onClick={closeModal}
                aria-label="Close Modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="pr-8">
                {(() => {
                  const itemKey = `Item${activeItem + 1}`;
                  const modalContent = dict.Bot.ListModal[itemKey];

                  if (!modalContent) return null;

                  return Object.entries(modalContent).map(([key, value]) => {
                    if (key.startsWith("TextBlue")) {
                      return (
                        <p
                          key={key}
                          className="mb-4 text-xl font-extrabold text-primary"
                        >
                          {value as string}
                        </p>
                      );
                    }

                    if (key.startsWith("TextBlack")) {
                      return (
                        <p
                          key={key}
                          className="mb-3 text-base font-bold leading-7 text-foreground"
                        >
                          {value as string}
                        </p>
                      );
                    }

                    return (
                      <p
                        key={key}
                        className="mb-3 text-base leading-8 text-muted-foreground"
                      >
                        {value as string}
                      </p>
                    );
                  });
                })()}
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
