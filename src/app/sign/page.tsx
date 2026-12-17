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
  title: "Free Painting Quote | HRCCoatings",
  description:
    "Three quick taps and your number. HRCCoatings, San Diego County. CSLB #1158346.",
  alternates: { canonical: "/sign" },
  robots: { index: false, follow: false },
};

// This route is printed on yard signs. Never rename or delete it.
export default function SignPage() {
  return (
    <div className={display.variable}>
      <StepForm source="Yard Sign QR" message="Scanned the QR code on a yard sign" />
    </div>
  );
}
