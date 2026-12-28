export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-10";
// This site uses its dedicated public Content Lake dataset. Explicit environment
// values can still select a different dataset for development or preview.
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "9rgpclbt";
