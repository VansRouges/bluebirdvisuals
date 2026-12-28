"use client";
import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { VideoClip } from "@/lib/projects";
const validDriveId = (id?: string): id is string => Boolean(id && /^[A-Za-z0-9_-]{10,100}$/.test(id));
const safeVideoUrl = (url?: string) => { try { return url && new URL(url).protocol === "https:" ? url : null; } catch { return null } };
export function VideoPlayer({ clip }: { clip: VideoClip }) {
  const [active, setActive] = useState(false);
  const driveId = validDriveId(clip.driveFileId) ? clip.driveFileId : null;
  const video = safeVideoUrl(clip.videoUrl);
  const source = video || (driveId ? `https://drive.google.com/file/d/${driveId}/preview` : null);
  if (!source) return null;
  return <article className="overflow-hidden rounded-[1.65rem] bg-[#f6f6f6]">
    <div className="relative aspect-video overflow-hidden bg-[#171717]">
      {active ? video ? <video className="size-full object-contain" src={video} controls playsInline autoPlay preload="metadata" poster={clip.poster?.url} /> : <iframe className="size-full border-0" title={`Play ${clip.title}`} src={source} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> :
      <button type="button" onClick={() => setActive(true)} aria-label={`Play ${clip.title}`} className="group absolute inset-0 grid w-full cursor-pointer place-items-center">
        {clip.poster?.url && <Image className="object-contain opacity-85 transition-opacity group-hover:opacity-100" src={clip.poster.url} alt={clip.poster.alt ?? ""} fill sizes="(min-width: 768px) 40vw, 90vw" />}
        <span className="relative z-10 grid size-14 place-items-center rounded-full bg-white text-black shadow-lg transition-transform group-hover:scale-110"><Play className="ml-0.5" size={25} fill="currentColor" /></span>
      </button>}
    </div>
    <div className="p-5"><h2 className="text-xl font-medium tracking-[-0.05em]">{clip.title}</h2>{clip.description && <p className="mt-2 text-sm leading-relaxed text-[#68707d]">{clip.description}</p>}
      {driveId && !video && <a className="mt-3 inline-block text-sm underline" href={`https://drive.google.com/file/d/${driveId}/view`} target="_blank" rel="noopener noreferrer">Open video separately</a>}
    </div>
  </article>;
}
