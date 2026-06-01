// src/components/Students/PointRating.tsx

interface Props {
  messages: any;
  lang: "en" | "ru" | "kg";
}

export default function PointRating({ messages }: Props) {
  const content = messages.Students.PointRating;

  return (
    <section className="text-gray-800 leading-relaxed">
      <h1 className="text-[36px] font-bold font-[PT_Sans] text-[#1c41b0] border-b border-[#1c41b0] pb-4 mb-6">
        {content.Title}
      </h1>
      <div className="flex flex-col gap-8">
        <a
          href="/pdf/Таблица ECTS.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[20px] font-bold text-[#2857fe] hover:underline"
        >
          {content.Text1}
        </a>
        <a
          href="/pdf/РЕЙТИНГОВАЯ_СИСТЕМА_ОЦЕНКИ_УСПЕВАЕМОСТИ_СТУДЕНТОВ.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[20px] font-bold text-[#2857fe] hover:underline"
        >
          {content.Text2}
        </a>
        <a
          href="/pdf/Рейтинг план.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[20px] font-bold text-[#2857fe] hover:underline"
        >
          {content.Text3}
        </a>
      </div>
    </section>
  );
}
