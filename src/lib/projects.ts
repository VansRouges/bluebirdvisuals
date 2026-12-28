export type MediaImage = { url?: string; alt?: string; width?: number; height?: number };
export type VideoClip = { _key: string; title: string; description?: string; driveFileId?: string; videoUrl?: string; poster?: MediaImage };
export type Project = {
  slug: string; title: string; category: string; summary?: string; tags?: string[];
  featured?: boolean; coverImage?: MediaImage; clips?: VideoClip[]; coverVideoUrl?: string;
};
