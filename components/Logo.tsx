import Image from "next/image";

// The logo artwork is extracted from the practice's own branding and is never stretched:
// width is fixed and height follows the original 1536 × 345 aspect ratio.
export function Logo({ variant = "light", width = 172 }: { variant?: "light" | "dark"; width?: number }) {
  return (
    <Image
      src={variant === "light" ? "/images/myhealth-logo.png" : "/images/myhealth-logo-dark.png"}
      alt="MyHealth Medical Centre & Clinic logo"
      width={width}
      height={Math.round((width * 345) / 1536)}
      priority
      style={{ width, height: "auto" }}
    />
  );
}
