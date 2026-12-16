import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

const DESCRIPTION = "The terms for using the SPEAR OS website, including what its previews, prices and launch dates mean.";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: DESCRIPTION,
  alternates: { canonical: "/terms/" },
  openGraph: { url: "/terms/", title: "Terms of Use | SPEAR OS", description: DESCRIPTION, images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "SPEAR OS" }] },
};

const SECTIONS: [string, string][] = [
  ["About these terms", "These terms cover the website at spear-os.com, run by The Code Consortium (\"we\", \"us\"). By using the site you agree to them. If you don't agree, please don't use the site."],
  ["The SPEAR OS product", "The site describes a product in development. Features, targets, prices and launch dates show what we plan and may change. They are not a guarantee or an offer. If you become a customer, a separate agreement will cover your use of SPEAR OS. Where it differs from these terms, that agreement applies."],
  ["Previews and sample data", "The app screens on this site show sample hotels, guests, bookings and amounts."],
  ["Other companies' names", "Names such as Booking.com, Expedia, Agoda, Apple and Google belong to their owners. Showing them does not mean those companies endorse SPEAR OS."],
  ["Our content", "The text, design, logos and images on this site belong to The Code Consortium or its licensors. You may view and share links to the site. Please ask before copying or reusing its content."],
  ["Using the site fairly", "Don't try to break into, overload or damage the site, or use the form to send spam."],
  ["Our responsibility", "We try to keep the site accurate and available, but can't promise that it always will be. As far as the law allows, we are not responsible for losses caused by using the site or being unable to use it."],
  ["Law", "These terms follow the laws of Sri Lanka, and its courts will deal with any dispute."],
];

export default function TermsPage() {
  return <LegalPage title="Terms of Use" updated="17 December 2026" sections={SECTIONS} />;
}
