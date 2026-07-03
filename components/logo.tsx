import Image from "next/image";
import { LOGO_ONLY_DIMENSIONS, LOGO_ONLY_PATH } from "@/lib/brand";

export function DocsLogo() {
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src={LOGO_ONLY_PATH}
        alt=""
        width={LOGO_ONLY_DIMENSIONS.width}
        height={LOGO_ONLY_DIMENSIONS.height}
        priority
        className="h-8 w-auto shrink-0"
        style={{ width: "auto" }}
      />
      <span className="font-semibold tracking-tight">Buxmate Help</span>
    </span>
  );
}
