"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().optional(),
  message: z.string().min(10, "Tell me a bit more about the project"),
});

type FormData = z.infer<typeof schema>;

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setState("sent");
      reset();
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" className="py-[clamp(56px,8vw,96px)]">
        <Reveal className="glass p-8 text-center sm:p-14 lg:p-[72px]">
          <div className="eyebrow justify-center">06 — Contact</div>
          <h2 className="mx-auto mb-7 max-w-[780px] text-[clamp(2.2rem,5vw,4rem)] leading-[1.08]">
            Let&apos;s build something worth the details.
          </h2>
          <p className="mx-auto mb-10 max-w-[520px] text-[1.05rem] text-white/75">
            Open to freelance work, full-time roles and international remote opportunities. Tell me about
            what you&apos;re building.
          </p>
          <div className="mb-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-3 border-b border-brass/30 pb-2.5 font-display text-[clamp(1.3rem,3vw,2rem)] text-brass"
            >
              {profile.email}
              <ArrowUpRight size={26} />
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-5 py-2.5 text-[0.86rem] text-white/75 transition-colors hover:border-brass hover:text-brass"
            >
              WhatsApp
            </a>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mx-auto grid max-w-[560px] gap-[18px] text-left">
            <div className="grid gap-[18px] sm:grid-cols-2">
              <div>
                <input
                  {...register("name")}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/[0.14] bg-white/[0.03] px-[18px] py-4 text-[0.92rem] transition-colors focus:border-brass focus:bg-brass/[0.04] focus:outline-none"
                />
                {errors.name && <p className="mt-1.5 text-xs text-brass">{errors.name.message}</p>}
              </div>
              <div>
                <input
                  {...register("email")}
                  placeholder="Email address"
                  className="w-full rounded-xl border border-white/[0.14] bg-white/[0.03] px-[18px] py-4 text-[0.92rem] transition-colors focus:border-brass focus:bg-brass/[0.04] focus:outline-none"
                />
                {errors.email && <p className="mt-1.5 text-xs text-brass">{errors.email.message}</p>}
              </div>
            </div>
            <input
              {...register("subject")}
              placeholder="Project type"
              className="w-full rounded-xl border border-white/[0.14] bg-white/[0.03] px-[18px] py-4 text-[0.92rem] transition-colors focus:border-brass focus:bg-brass/[0.04] focus:outline-none"
            />
            <div>
              <textarea
                {...register("message")}
                placeholder="Tell me a bit about the project…"
                rows={5}
                className="w-full resize-y rounded-xl border border-white/[0.14] bg-white/[0.03] px-[18px] py-4 text-[0.92rem] transition-colors focus:border-brass focus:bg-brass/[0.04] focus:outline-none"
              />
              {errors.message && <p className="mt-1.5 text-xs text-brass">{errors.message.message}</p>}
            </div>
            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-1 inline-flex w-fit items-center justify-center rounded-full bg-gradient-to-br from-brass-soft to-brass px-[30px] py-[15px] text-[0.84rem] font-semibold text-brass-text shadow-[0_8px_30px_-8px_rgba(212,175,55,0.55)] disabled:opacity-60"
            >
              {state === "sending" ? "Sending…" : "Send Message"}
            </button>
            <div className="min-h-[18px] text-[0.82rem] text-brass">
              {state === "sent" && "Message sent — thank you. I'll reply within 48 hours."}
              {state === "error" && "Something went wrong — please email me directly instead."}
            </div>
          </form>
        </Reveal>
    </section>
  );
}
