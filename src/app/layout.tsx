import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Renal Academy — A Professor-Track Curriculum in Renal Pathology",
  description:
    "A complete, textbook-depth curriculum in medical renal pathology and renal tumour pathology: 12 modules, interactive atlases, motion graphics, sign-out cases, and four gated board examinations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
