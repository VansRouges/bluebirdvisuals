import Image from "next/image";
import Link from "next/link";
import type { MediaImage } from "@/lib/projects";
export function HeroParallax({ image, heading, description }: { image?: MediaImage; heading: string; description: string }) {
  return <section className="relative mx-auto min-h-[85svh] overflow-hidden bg-white text-[#111] md:min-h-[92svh]">
    {image?.url && <div className="relative mx-auto mt-3 aspect-[4/3] w-[min(95vw,55rem)] overflow-hidden rounded-[2.5rem] bg-[#efece8] md:mt-0 md:w-[min(59vw,68rem)] md:rounded-[3.5rem]"><Image className="object-cover object-center" src={image.url} alt={image.alt || "Rukevwe, Bluebird Visuals"} fill sizes="(min-width: 768px) 59vw, 95vw" priority /></div>}
    <div className="relative z-10 mx-auto -mt-8 flex max-w-[100rem] flex-col gap-7 bg-linear-to-t from-white via-white/95 to-white/80 px-6 pt-8 pb-14 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:flex-row md:items-end md:justify-between md:gap-14 md:bg-linear-to-t md:from-white md:via-white/85 md:to-white/0 md:px-[5.5vw] md:pt-36 md:pb-14">
      <h1 className="max-w-[13ch] text-[clamp(2.6rem,4vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.075em]">{heading}</h1>
      <div className="max-w-[33rem]"><p className="text-[clamp(1.03rem,1.35vw,1.52rem)] leading-[1.4] tracking-[-0.045em]">{description}</p><Link className="mt-6 inline-flex h-12 items-center rounded-[18px] bg-[#111] px-6 font-medium text-white shadow-[0_15px_20px_rgba(0,0,0,0.2)]" href="/works">Explore our work</Link></div>
    </div>
  </section>;
}
