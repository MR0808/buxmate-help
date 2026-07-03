import type { Metadata } from "next";
import { OG_IMAGE_DIMENSIONS, OG_IMAGE_PATH } from "@/lib/brand";
import { getSiteUrl } from "@/lib/env";

export const SITE_TITLE = "Buxmate Help";

export const SITE_DESCRIPTION =
  "Help centre for Buxmate — plan private events, track RSVPs and payments, and guide guests through the hub.";

export const SITE_KEYWORDS = [
  "Buxmate help",
  "event planning guide",
  "bucks party organiser",
  "hens weekend planning",
  "RSVP tracking",
  "guest invite link",
  "group trip payments",
  "private event hub",
  "Australia",
] as const;

function buildOgImages(alt: string) {
  return [
    {
      url: OG_IMAGE_PATH,
      width: OG_IMAGE_DIMENSIONS.width,
      height: OG_IMAGE_DIMENSIONS.height,
      alt,
    },
  ];
}

export function createSiteMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const ogImages = buildOgImages(
    "Buxmate Help — guides for organisers and guests",
  );

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SITE_TITLE,
      template: "%s · Buxmate Help",
    },
    description: SITE_DESCRIPTION,
    keywords: [...SITE_KEYWORDS],
    applicationName: "Buxmate",
    appleWebApp: {
      title: "Buxmate",
    },
    alternates: { canonical: siteUrl },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_TITLE,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      locale: "en_AU",
      url: siteUrl,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: ogImages.map((image) => image.url),
    },
  };
}

export function createDocMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description?: string;
  path: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path}`;
  const pageDescription = description ?? SITE_DESCRIPTION;
  const ogImages = buildOgImages(`${title} — Buxmate Help`);

  return {
    title,
    description: pageDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: SITE_TITLE,
      title,
      description: pageDescription,
      locale: "en_AU",
      url,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: pageDescription,
      images: ogImages.map((image) => image.url),
    },
  };
}
