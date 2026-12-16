// The one real address of the site. Canonical tags, the sitemap and structured data all use it.
export const SITE_URL = "https://spear-os.com";

// Set when the site is built for the preview fork: it lives in a sub-folder and must not be indexed.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const IS_PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

// Plain <img> tags are not given the base path by Next, so local files go through this.
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const COMPANY = {
  name: "The Code Consortium",
  url: "https://thecodeconsortium.com",
};

// Social accounts shown in the footer. url: null shows the icon without a link, for accounts not set up yet.
export const SOCIALS: { id: "linkedin" | "instagram" | "facebook" | "x" | "youtube"; name: string; url: string | null }[] = [
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/the-code-consortium" },
  { id: "instagram", name: "Instagram", url: null },
  { id: "facebook", name: "Facebook", url: null },
  { id: "x", name: "X", url: null },
  { id: "youtube", name: "YouTube", url: null },
];

// The only address shown on the site.
export const EMAILS = { enquiries: "james@spear-os.com" };

// Shown until launch. Change the wording here, in the FAQ and on the login page when SPEAR OS goes live.
export const LAUNCH = { line: "In development. Launching in February 2027.", month: "February 2027" };

export const FOUNDERS = [
  { name: "Bhagya Ekanayake", url: "https://www.linkedin.com/in/bhagyaekanayake/" },
  { name: "Omaar Fazey", url: "https://www.linkedin.com/in/omaar-fazey-b7504726a" },
  { name: "Manuka Yashan", url: "https://www.linkedin.com/in/manukayashan/" },
];

// The contact form goes to The Code Consortium's own forms service on Cloudflare, which emails it on.
// The Turnstile site key is public by design; its secret lives only in that service.
export const FORMS_URL = process.env.NEXT_PUBLIC_FORMS_URL || "https://forms.thecodeconsortium.com";
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAGy8eNI4z64ReyTm";
