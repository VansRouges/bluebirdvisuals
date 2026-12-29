import { client } from "./client";
import type { Project, MediaImage } from "@/lib/projects";
export type FaqItem = { _id: string; question: string; answer: string };
export type Testimonial = { _id: string; name: string; role: string; quote: string; order: number };
export type Experience = { _id: string; role: string; company: string; period: string; location?: string; responsibilities?: string[]; highlighted?: boolean; order: number };
export type Stack = { _id: string; name: string; description: string; logo?: MediaImage; highlighted?: boolean; order: number };
export type AboutPageContent = { eyebrow?: string; heading?: string; body?: string[]; visionHeading?: string; visionBody?: string; enabled?: boolean; stageVideoUrl?: string; selfieVideoUrl?: string; stageImage?: MediaImage; selfieImage?: MediaImage };
export type SiteSettings = { name?: string; contactEmail?: string; heroHeading?: string; heroDescription?: string; studioDescription?: string; heroImage?: MediaImage };
export const studioIntro = "At Bluebird Visuals, we transform ideas into compelling visual stories through professional videography and creative video editing.";
const imageProjection = '{"url":asset->url,"alt":alt,"width":asset->metadata.dimensions.width,"height":asset->metadata.dimensions.height}';
const verified = 'verifiedContent == true && enabled != false';
const opts = { next: { revalidate: 60 } };
export async function getProjects(): Promise<Project[]> {
  return client.fetch<Project[]>(`*[_type == "project" && ${verified}] | order(order asc){"slug":slug.current,title,category,summary,tags,featured,coverVideoUrl,"coverImage":coverImage${imageProjection},clips[]{_key,title,description,driveFileId,"videoUrl":coalesce(videoFile.asset->url,videoUrl),"poster":poster${imageProjection}}}`, {}, opts);
}
export async function getFaqs() { return client.fetch<FaqItem[]>(`*[_type=="faq" && ${verified}]|order(order asc){_id,question,answer}`, {}, opts); }
export async function getTestimonials() { return client.fetch<Testimonial[]>(`*[_type=="testimonial" && ${verified}]|order(order asc){_id,name,role,quote,order}`, {}, opts); }
export async function getExperiences() { return client.fetch<Experience[]>(`*[_type=="experience" && ${verified}]|order(order asc){_id,role,company,period,location,responsibilities,highlighted,order}`, {}, opts); }
export async function getStacks() { return client.fetch<Stack[]>(`*[_type=="stack" && ${verified}]|order(order asc){_id,name,description,highlighted,order,"logo":logo${imageProjection}}`, {}, opts); }
export async function getAboutPage() { return client.fetch<AboutPageContent|null>(`*[_type=="aboutPage" && ${verified}][0]{eyebrow,heading,body,visionHeading,visionBody,enabled,stageVideoUrl,selfieVideoUrl,"stageImage":stageImage${imageProjection},"selfieImage":selfieImage${imageProjection}}`, {}, opts); }
export async function getSiteSettings() { return client.fetch<SiteSettings|null>(`*[_type=="siteSettings" && verifiedContent == true][0]{name,contactEmail,heroHeading,heroDescription,studioDescription,"heroImage":heroImage${imageProjection}}`, {}, opts); }

export type FooterLink = { label: string; url: string; enabled?: boolean };
export type FooterSettings = { enabled?: boolean; heading?: string; buttonLabel?: string; buttonUrl?: string; primaryLinks?: FooterLink[]; socialLinks?: FooterLink[]; copyrightText?: string; creditText?: string };
export async function getFooterSettings() { return client.fetch<FooterSettings|null>(`*[_type=="footerSettings" && verifiedContent == true][0]{enabled,heading,buttonLabel,buttonUrl,primaryLinks,socialLinks,copyrightText,creditText}`, {}, opts); }
