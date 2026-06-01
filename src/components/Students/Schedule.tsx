export default function Schedule({ messages }: { messages: any }) {
  const data = messages.Students.Schedule;

  return (
    <section className="w-full px-4 sm:px-10 py-10 font-pt-sans">
      {/* Title */}
      <h1 className="text-[36px] font-bold font-pt-serif text-[#1c41b0] border-b border-[#1c41b0] pb-4 mb-6">
        {data.Title}
      </h1>

      {/* Text1 - 32px regular */}
      <h2 className="text-[32px] font-normal mb-5">{data.Text1}</h2>

      {/* Text2 - 20px regular */}
      <p className="text-[20px] font-normal mb-10">{data.Text2}</p>

      {/* Text3 - 20px bold, link */}
      <ul className="list-disc pl-5">
        {data.pdf ? (
          <li>
            <a
              href={data.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[20px] font-bold text-bimi-blue hover:underline hover:text-bimi-dark-blue cursor-pointer"
            >
              {data.Text3}
            </a>
          </li>
        ) : (
          <li>
            <p
              rel="noopener noreferrer"
              className="text-[20px] font-bold text-bimi-blue hover:underline hover:text-bimi-dark-blue cursor-pointer"
            >
              {data.Text3}
            </p>
          </li>
        )}
      </ul>
    </section>
  );
}
