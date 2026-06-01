import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type TrustBoxProps = {
  messages: any;
  lang: Lang;
};

export default function TrustBox({ messages }: TrustBoxProps) {
  const dict = messages.Students.NewTrustBox;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Hero.Eyebrow}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {dict.Hero.Title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Hero.Description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-8">
              <div className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
                  <MessageSquareHeart className="h-8 w-8" />
                </div>

                <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                  {dict.Main.Title}
                </h2>

                <p className="text-base leading-8 text-white/85 md:text-lg">
                  {dict.Main.Description}
                </p>
              </div>

              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-8 w-8" />
                </div>

                <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.Safety.Title}
                </h2>

                <p className="text-base leading-8 text-muted-foreground md:text-lg">
                  {dict.Safety.Description}
                </p>
              </div>

              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Mail className="h-7 w-7" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                      Email
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">
                      {dict.Email.Title}
                    </h2>
                  </div>
                </div>

                <p className="mb-6 text-base leading-8 text-muted-foreground">
                  {dict.Email.Description}
                </p>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="mailto:bimi.edu.kg@gmail.com"
                    className="inline-flex items-center justify-center rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg"
                  >
                    bimi.edu.kg@gmail.com
                  </Link>

                  <Link
                    href="mailto:bimi@bimi.edu.kg"
                    className="inline-flex items-center justify-center rounded-2xl border border-primary/20 bg-background px-5 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
                  >
                    bimi@bimi.edu.kg
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm">
                <div className="relative aspect-[4/3] w-full bg-primary/5">
                  <Image
                    src="/images/trust-box.png"
                    alt={dict.ImageAlt}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <Users className="h-8 w-8" />
                </div>

                <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.Dialogue.Title}
                </h2>

                <p className="text-base leading-8 text-muted-foreground md:text-lg">
                  {dict.Dialogue.Description}
                </p>
              </div>

              <div className="rounded-[2rem] border border-border bg-primary/5 p-6 shadow-sm md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    {dict.Final.Title}
                  </h2>
                </div>

                <p className="text-base leading-8 text-muted-foreground">
                  {dict.Final.Description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// OLD VERSION

// "use client";

// import { useState } from "react";
// import emailjs from "emailjs-com";
// import { format } from "date-fns";

// export default function TrustBox({ messages }: { messages: any }) {
//   const data = messages.Students.TrustBox;

//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const [isSending, setIsSending] = useState(false);
//   const [status, setStatus] = useState<null | "success" | "error">(null);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setStatus(null);

//     if (!form.message.trim()) {
//       alert("Message is required.");
//       return;
//     }

//     setIsSending(true);
//     const now = new Date();
//     const formattedTime = format(now, "dd MMMM yyyy HH:mm");

//     const templateParams = {
//       ...form,
//       time: formattedTime,
//     };

//     try {
//       await emailjs.send(
//         process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
//         process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
//         templateParams,
//         process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
//       );
//       setForm({ name: "", email: "", message: "" });
//       setStatus("success");
//     } catch (error) {
//       console.error("EmailJS error:", error);
//       setStatus("error");
//     } finally {
//       setIsSending(false);
//     }
//   };

//   return (
//     <section className="w-full px-4 sm:px-10 py-10 font-pt-sans">
//       <h1 className="text-[36px] font-bold font-pt-serif text-[#1c41b0] border-b border-[#1c41b0] pb-4 mb-6">
//         {data.Title}
//       </h1>

//       <p className="text-[16px] mb-4">{data.Text1}</p>
//       <p className="text-[16px] mb-4">{data.Text2}</p>

//       <p className="text-[16px] mb-6">
//         E-mail:{" "}
//         <a
//           href="mailto:trust.box@bimi.edu.kg"
//           className="text-bimi-blue hover:underline"
//         >
//           trust.box@bimi.edu.kg
//         </a>
//       </p>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label htmlFor="name" className="block text-sm font-medium mb-1">
//             {data.Name}
//           </label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             className="w-full h-[6vh] px-3 border border-[#c4c4c4] rounded-[5px] shadow-inner bg-[rgba(206,217,255,0.2)]"
//           />
//         </div>

//         <div>
//           <label htmlFor="email" className="block text-sm font-medium mb-1">
//             {data.Email}
//           </label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             className="w-full h-[6vh] px-3 border border-[#c4c4c4] rounded-[5px] shadow-inner bg-[rgba(206,217,255,0.2)]"
//           />
//         </div>

//         <div>
//           <label htmlFor="message" className="block text-sm font-medium mb-1">
//             {data.Message}
//           </label>
//           <textarea
//             id="message"
//             name="message"
//             required
//             value={form.message}
//             onChange={handleChange}
//             className="w-full min-h-[12vh] px-3 py-2 border border-[#c4c4c4] rounded-[5px] shadow-inner bg-[rgba(206,217,255,0.2)] resize-none"
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={isSending}
//           className="bg-bimi-hover-blue hover:bg-bimi-dark-blue transition duration-300 text-white px-6 py-2 rounded-[10px]"
//         >
//           {isSending ? "Sending..." : data.Button}
//         </button>

//         {status === "success" && (
//           <p className="text-green-600 mt-2">{data.MessageSuccess}</p>
//         )}
//         {status === "error" && (
//           <p className="text-red-600 mt-2">
//             {data.MessageFail}
//           </p>
//         )}
//       </form>
//     </section>
//   );
// }
