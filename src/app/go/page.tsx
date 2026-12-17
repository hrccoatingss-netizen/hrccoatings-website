import type { Metadata } from "next";
import { Archivo_Black } from "next/font/google";
import StepForm from "@/components/StepForm";

const display = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Get Your Quote | HRCCoatings",
  description:
    "Tell us what you need painted. We come out, measure it, and leave you a real number the same visit. HRCCoatings, San Diego County. CSLB #1158346.",
  alternates: { canonical: "/go" },
  robots: { index: false, follow: false },
};

// This route is printed on the van. Never rename or delete it.
export default function GoPage() {
  return (
    <div className={display.variable}>
      <StepForm source="Van QR" message="Scanned the QR code on the van" />
    </div>
  );
}
