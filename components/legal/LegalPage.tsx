import Nav from "@/components/home/Nav";
import { Footer } from "@/components/home/Content";
import { EYEBROW } from "@/components/home/ui";
import { EMAILS, asset } from "@/lib/constants";

// The Privacy Policy and the Terms share this layout: the home page's look, with one readable column.
export default function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: [string, string][] }) {
  const home = asset("/");
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-espresso focus:px-4 focus:py-3 focus:text-linen">
        Skip to content
      </a>
      <Nav home={home} />
      <main id="main" className="relative overflow-hidden pt-28 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(199,154,69,0.16),transparent_70%)]" />
        <div className="relative mx-auto max-w-3xl px-5 md:px-8">
          <p className={EYEBROW}>SPEAR OS website</p>
          <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.03em]">{title}</h1>
          <p className="mt-5 text-[15px] text-taupe">Last updated {updated}</p>
          <ol className="mt-12 border-t border-line md:mt-16">
            {sections.map(([heading, text], i) => (
              <li key={heading} className="border-b border-line py-8 md:grid md:grid-cols-[3rem_1fr] md:py-10">
                <span aria-hidden="true" className="text-[13px] font-semibold leading-8 tabular-nums text-brass-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-[22px] font-semibold leading-8 tracking-[-0.01em] md:text-[24px]">{heading}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-taupe md:text-[17px]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[17px] leading-relaxed">
            Questions? Email{" "}
            <a href={`mailto:${EMAILS.enquiries}`} className="font-semibold underline decoration-brass underline-offset-4 hover:decoration-espresso">
              {EMAILS.enquiries}
            </a>
            .
          </p>
        </div>
      </main>
      <Footer home={home} />
    </>
  );
}
