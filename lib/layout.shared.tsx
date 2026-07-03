import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { DocsLogo } from "@/components/logo";
import { appUrl, marketingUrl } from "./shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <DocsLogo />,
      url: "/",
    },
    links: [
      {
        text: "Open Buxmate",
        url: appUrl,
        external: true,
      },
      {
        text: "buxmate.com",
        url: marketingUrl,
        external: true,
      },
    ],
  };
}
