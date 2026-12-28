"use client";
import type { Testimonial } from "@/sanity/lib/queries";
export function TestimonialsScroller({ testimonials }: { testimonials: Testimonial[] }) {
  return <div className="grid max-h-[32rem] gap-4 overflow-y-auto rounded-[2rem] bg-[#f6f6f6] p-5">{testimonials.map(t=><article key={t._id} className="rounded-[1.45rem] bg-white p-5"><p className="mb-2 text-sm font-medium">{t.name} · {t.role}</p><blockquote className="text-sm leading-relaxed">&quot;{t.quote}&quot;</blockquote></article>)}</div>;
}
