"use client";

import { useEffect } from "react";
import Link from "next/link";
import ProgramsCatalog from "../Abiturients/ProgramsCatalog";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import NewsList from "../News/NewsList";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "aos/dist/aos.css";


export default function HomePageMain({
  messages,
  lang,
}: {
  messages: any;
  lang: "en" | "ru" | "kg";
}) {

  const dict = messages.HomePageMain;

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
      href: `/${lang}/abiturients/`,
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
      <section className="bg-[#0F2149]">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            navigation
            pagination={{ clickable: true }}
            a11y={{
              prevSlideMessage: dict.Visual.Previous,
              nextSlideMessage: dict.Visual.Next,
              paginationBulletMessage: dict.Visual.GoToSlide,
            }}
            className="[--swiper-navigation-color:white] [--swiper-pagination-color:white] [--swiper-pagination-bullet-inactive-color:white]"
          >
            {[
              {
                src: "/images/home-page/car2.png",
                href: "/university/about/",
              },
              {
                src: "/images/home-page/car1.png",
                href: "/abiturients/programs/",
              },
              {
                src: "/images/home-page/insNewsGrid1.png",
                href: "/student-life/",
              },
              {
                src: "/images/graduates/_MG_7953.jpg",
                href: "/graduates/",
              },
            ].map(({ src, href }, index) => {
              const slide = dict.Visual.Slides[index];
              const Heading = index === 0 ? "h1" : "h2";
  
              return (
                <SwiperSlide key={href}>
                  <div className="relative isolate grid min-h-[520px] items-center overflow-hidden px-12 py-16 text-white sm:px-20 lg:min-h-[580px]">
                    <Image
                      src={src}
                      alt=""
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
  
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F2149]/95 via-[#0F2149]/80 to-[#0F2149]/40" />
  
                    <div className="relative mx-auto w-full max-w-7xl">
                      <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-100">
                        {dict.Visual.Eyebrow}
                      </p>
  
                      <Heading className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                        {slide.Title}
                      </Heading>
  
                      <p className="mt-5 max-w-2xl text-base leading-8 text-white/90 sm:text-xl">
                        {slide.Description}
                      </p>
  
                      <Link
                        href={"/" + lang + href}
                        className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-bold text-[#304C9C] hover:bg-blue-50"
                      >
                        {slide.Button}
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </section>
  
        <div className="bg-[#F3F7FD] py-6">
          {renderButtons()}
        </div>
  
        <section className="bg-gradient-to-b from-primary/5 via-background to-background px-4 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {dict.Middle.Title}
              </h2>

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

      <section className="bg-[#F3F7FD] px-4 py-16 sm:px-6 lg:py-20">
          <ProgramsCatalog
            lang={lang}
            data={messages.Abiturients.Rebuild.Programs}
          />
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
              href={`/${lang}/abiturients/`}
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
