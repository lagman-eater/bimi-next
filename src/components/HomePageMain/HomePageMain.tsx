"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import dynamic from "next/dynamic";
import AOS from "aos";
import { PlayCircle } from "lucide-react";
import NewsList from "../News/NewsList";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "aos/dist/aos.css";

import styles from "./HomePageMain.module.css";

const GeneralMedicineCarousel = dynamic(
  () => import("./GeneralMedicineCarousel"),
  { ssr: false }
);

export default function HomePageMain({
  messages,
  lang,
}: {
  messages: any;
  lang: "en" | "ru" | "kg";
}) {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);

  const dict = messages.HomePageMain;
  const slideSuffix = lang === "en" ? "Eng" : "Ru";

  const mainVideoSrc =
    lang === "ru"
      ? "/videos/main/vid1RU.mp4"
      : lang === "kg"
      ? "/videos/main/vid1KG.mp4"
      : "/videos/main/vid1EN.mp4";

  // const mainVideoDict = dict.MainVideo || {
  //   Eyebrow:
  //     lang === "ru"
  //       ? "Видео о БММИ"
  //       : lang === "kg"
  //       ? "БММИ жөнүндө видео"
  //       : "BMMI Video",
  //   Title:
  //     lang === "ru"
  //       ? "Бишкекский международный медицинский институт"
  //       : lang === "kg"
  //       ? "Бишкек эл аралык медициналык институту"
  //       : "Bishkek International Medical Institute",
  //   Description:
  //     lang === "ru"
  //       ? "Короткое видео о жизни института, образовательной среде и возможностях для студентов БММИ."
  //       : lang === "kg"
  //       ? "Институттун жашоосу, билим берүү чөйрөсү жана БММИ студенттери үчүн мүмкүнчүлүктөр тууралуу кыска видео."
  //       : "A short video about institute life, the educational environment, and opportunities for BMMI students.",
  //   Items:
  //     lang === "ru"
  //       ? [
  //           "Современная образовательная среда",
  //           "Практическая подготовка студентов",
  //           "Активная студенческая жизнь",
  //           "Международное медицинское образование",
  //         ]
  //       : lang === "kg"
  //       ? [
  //           "Заманбап билим берүү чөйрөсү",
  //           "Студенттердин практикалык даярдыгы",
  //           "Активдүү студенттик жашоо",
  //           "Эл аралык медициналык билим берүү",
  //         ]
  //       : [
  //           "Modern educational environment",
  //           "Practical student training",
  //           "Active student life",
  //           "International medical education",
  //         ],
  // };

  const viewAllNewsLabel = {
    ru: "Посмотреть все новости",
    en: "View all news",
    kg: "Бардык жаңылыктарды көрүү",
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("aos").then((AOS) => {
        AOS.init();
      });
    }
  }, []);

  const buttonItems = [
    {
      label: dict.Upper.List.Item1,
      href: `/${lang}/university/normative-documents`,
    },
    {
      label: dict.Upper.List.Item2,
      href: `/${lang}/abiturients/rules-for-docs`,
    },
    {
      label: dict.Upper.List.Item3,
      href: `/${lang}/hrc/main`,
    },
    {
      label: dict.Upper.List.Item4,
      href: "http://ebilim.bimi.edu.kg/Account/Login",
      external: true,
    },
  ];

  const renderButtons = () => (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
      {buttonItems.map(({ label, href, external }) => (
        <a
          key={label}
          href={href}
          className="group flex min-h-[104px] items-center justify-center rounded-[2rem] border border-border bg-background px-5 py-5 text-center text-base font-bold leading-6 text-[#17395F] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-[#304C9C] hover:text-white hover:shadow-md"
          {...(external && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
        >
          {label}
        </a>
      ))}
    </div>
  );

  return (
    <>
      <div className="relative lg:min-h-[300px]">
        <Swiper
          className={`${styles.mySwiper} swiper`}
          modules={[Navigation, Autoplay]}
          speed={1000}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            if (
              typeof swiper.params.navigation === "object" &&
              swiper.params.navigation !== null
            ) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          data-aos="fade-down"
          data-aos-duration="500"
          data-aos-delay="200"
        >
          <SwiperSlide>
            <Image
              src={`/images/1Slide${slideSuffix}.png`}
              alt="BIU slide"
              width={1200}
              height={500}
              className="h-full w-full object-cover transition-opacity duration-200"
              priority
            />
          </SwiperSlide>     

          <SwiperSlide>
            <Image
              src={`/images/3Slide${slideSuffix}.png`}
              alt="BIU admission slide"
              width={1200}
              height={500}
              className="h-full w-full object-cover transition-opacity duration-200"
              priority
            />
          </SwiperSlide>

          <div ref={nextRef} className="swiper-button-next">
            <Image
              src="/images/slider-btn-right.png"
              alt="Next"
              width={27}
              height={44}
            />
          </div>

          <div ref={prevRef} className="swiper-button-prev">
            <Image
              src="/images/slider-btn-left.png"
              alt="Previous"
              width={27}
              height={44}
            />
          </div>
        </Swiper>

        <div
          className="absolute bottom-[-52px] left-0 z-10 hidden w-full justify-center lg:flex"
          data-aos="fade-down"
          data-aos-duration="500"
          data-aos-delay="300"
        >
          {renderButtons()}
        </div>
      </div>

      <section className="bg-gradient-to-b from-primary/5 via-background to-background px-4 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="order-2 lg:order-1">
              <div className="block lg:hidden">{renderButtons()}</div>

              <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {dict.Middle.Title}
              </h1>

              <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
                <p>{dict.Middle.Text1}</p>
                <p>{dict.Middle.Text2}</p>
                <p>{dict.Middle.Text3}</p>
                <p>{dict.Middle.Text4}</p>
              </div>
            </div>

            <div className="order-1 overflow-hidden rounded-[2rem] border border-border bg-background p-3 shadow-sm lg:order-2">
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
        </div>
      </section>

      {/* <section className="relative overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background px-4 py-16 md:py-20">
        <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {mainVideoDict.Eyebrow}
              </p>

              <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {mainVideoDict.Title}
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {mainVideoDict.Description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {mainVideoDict.Items.map((item: string) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl bg-background p-4 text-sm leading-6 text-muted-foreground shadow-sm"
                  >
                    <PlayCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-border bg-background p-3 shadow-sm">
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
        </div>
      </section> */}

      <section className="w-full bg-[#F0F4FA] bg-[url('/images/third-slide-bg.png')] bg-center bg-no-repeat bg-[length:20%_24%] py-10">
        <div className="px-4 sm:px-10">
          <div
            className="col-12 mb-8"
            data-aos="fade-down"
            data-aos-duration="500"
            data-aos-delay="300"
          >
            <h1 className="ml-2 font-[PT_Serif] text-[30px] font-bold text-[#023072] sm:ml-6 sm:text-[36px]">
              {dict.Info.Title1}
              <br className="hidden sm:block" />
              {dict.Info.Title2}
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div
              data-aos="fade-down"
              data-aos-duration="500"
              data-aos-delay="200"
            >
              <img
                src="/images/car1.png"
                alt="BIMI"
                className="h-auto w-full rounded-[2rem] shadow-md"
              />
            </div>

            <div
              className="space-y-4 text-justify font-[PT_Sans] text-[16px] leading-7 text-[#3F3F3F] sm:text-[20px]"
              data-aos="fade-down"
              data-aos-duration="500"
              data-aos-delay="200"
            >
              <p>{dict.Info.Text1}</p>
              <p>{dict.Info.Text2}</p>
              <p>{dict.Info.Text3}</p>
            </div>

            <div
              className="space-y-4 text-justify font-[PT_Sans] text-[16px] leading-7 text-[#3F3F3F] sm:text-[20px]"
              data-aos="fade-down"
              data-aos-duration="500"
              data-aos-delay="0"
            >
              <p>{dict.Info.Text4}</p>
              <p>{dict.Info.Text5}</p>
            </div>

            <div
              data-aos="fade-down"
              data-aos-duration="500"
              data-aos-delay="0"
            >
              <img
                src="/images/car3.png"
                alt="BIMI"
                className="h-auto w-full rounded-[2rem] shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="w-full bg-[#F0F4FA] py-12"
        data-aos="fade-down"
        data-aos-duration="500"
        data-aos-delay="300"
      >
        <div className="mx-auto px-4 sm:px-10">
          <GeneralMedicineCarousel />
        </div>
      </section>

      <section
        className="w-full bg-white"
        data-aos="fade-up"
        data-aos-duration="500"
        data-aos-delay="300"
      >
        <NewsList
          labelBIMI={messages.Header.HeaderList.List1.Item4}
          labelNews={messages.HomePageMain.News.Title}
          more={messages.Institute.News.ListMain.More}
          lang={lang}
          limit={3}
          withHero={false}
          showViewAll
          viewAllLabel={viewAllNewsLabel[lang]}
        />
      </section>

      <section
        className="mb-24 mt-12 flex h-[53vh] w-full items-center justify-center bg-[url('/images/8sllideBG.png')] bg-cover bg-center bg-no-repeat"
        data-aos="fade-down"
        data-aos-duration="500"
        data-aos-delay="300"
      >
        <div className="flex w-[90%] max-w-7xl flex-row items-center justify-between">
          <div className="w-[55%] text-white sm:w-[60%] md:w-[65%]">
            <p className="mb-6 font-montserrat text-[28px] font-bold leading-tight sm:text-[36px] md:text-[44px] lg:text-[48px]">
              {dict.Enrollment.Title1}
              <br />
              {dict.Enrollment.Title2}
            </p>

            <a
              href={`/${lang}/abiturients/rules-for-docs`}
              className="inline-flex h-[50px] w-[220px] items-center justify-center rounded-[15px] bg-white text-[16px] font-semibold text-[#1C41B0] shadow-[0_4px_20px_rgba(107,139,175,0.25)] transition-all duration-300 hover:bg-[#1C41B0] hover:text-white sm:h-[55px]"
            >
              {dict.Enrollment.More}
            </a>
          </div>

          <div className="flex w-[40%] justify-end sm:w-[35%] md:w-[30%]">
            <img
              src="/images/eight-slide-img.png"
              alt="Admission visual"
              className="w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] xl:w-[360px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
