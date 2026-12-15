import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

type Props = {
  lang: "ru" | "en" | "kg";

  data: {
    title: string;
    description: string;

    links: {
      href: string;
      label: string;
    }[];

    more: string;
  };

  photos: string[];
};

export default function AdditionalSectionPage({
  lang,
  data,
  photos,
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-20">
      <header className="rounded-[2rem] bg-[#304C9C] p-7 text-white md:p-12">
        <h1 className="text-3xl font-extrabold md:text-5xl">
          {data.title}
        </h1>

        <p className="mt-5 max-w-3xl leading-8 text-white/90">
          {data.description}
        </p>
      </header>

      {photos.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {photos.map((src, i) => (
            <a
              key={src}
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={src}
                alt={data.title + " " + (i + 1)}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </a>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {data.links.map((link) => (
          <Link
            key={link.href}
            href={"/" + lang + link.href}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6 font-bold text-primary hover:bg-primary/5"
          >
            <span>{link.label}</span>

            <ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  );
}
