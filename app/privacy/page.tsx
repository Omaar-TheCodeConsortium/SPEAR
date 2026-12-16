import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

const DESCRIPTION = "What the SPEAR OS website collects when you visit or contact us, who handles it and how to have it deleted.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy/" },
  openGraph: { url: "/privacy/", title: "Privacy Policy | SPEAR OS", description: DESCRIPTION, images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "SPEAR OS" }] },
};

// Keep this true to what the site does: name every service that handles visitors' details.
const SECTIONS: [string, string][] = [
  ["Who we are", "SPEAR OS is a product of The Code Consortium, based in Kandy, Sri Lanka (\"we\", \"us\"). This policy covers the website at spear-os.com. It does not cover the SPEAR OS product itself, which is in development. Hotels and restaurants that use SPEAR OS will have their own agreement with us, including how guest data is handled."],
  ["What we collect", "When you use our contact form, we receive your name, work email, property name, type of property and anything you write in the message. If you email us, we receive what you send. The companies that host and protect the site also receive basic technical information, such as your IP address and browser type."],
  ["How we use it", "We use what you send to reply to you and to discuss SPEAR OS with you. We do not sell, rent or trade it."],
  ["Cookies and visitor counts", "We count visits with Cloudflare Web Analytics, which does not use cookies. It shows us which pages are opened, where visitors came from, their country, and the type of device and browser. Cloudflare's check on our form may use cookies or similar technology to tell people from bots. If we ever use analytics that needs cookies, we will ask you first."],
  ["Who handles it for us", "Cloudflare hosts the site, receives the form, checks that the sender is a person, emails the form to us and counts visits. Zoho and Spacemail provide our mailboxes. They may process data outside Sri Lanka. If this list changes, we will update this page."],
  ["How long we keep it", "The form does not store your message. It passes it to us by email. We keep emails for as long as we need them to deal with your enquiry and any work that follows, and delete them when you ask, unless the law requires us to keep them."],
  ["Security", "The site and the form use encrypted connections, and we limit who can open our mailboxes. No way of sending information over the internet is completely secure."],
  ["Your rights", "Depending on where you live, you may have the right to see the information we hold about you, correct it or have it deleted. Email us and we will help."],
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="17 December 2026" sections={SECTIONS} />;
}
