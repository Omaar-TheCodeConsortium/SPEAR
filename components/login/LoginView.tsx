import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { asset, COMPANY, LAUNCH } from "@/lib/constants";
import Stage from "@/components/app/Stage";
import AppShell from "@/components/app/AppShell";
import { OverviewScreen } from "@/components/app/screens";
import { BUTTON_DARK, EYEBROW, SpearMeaning } from "@/components/home/ui";

// Accounts open at launch, so there is no sign-in form yet. The earlier form is in this file's git history.
export default function LoginView() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <main className="flex flex-col px-5 py-6 md:px-12">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label="SPEAR OS home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/brand/emblem.webp")} alt="" width={32} height={32} className="h-8 w-8" />
            <span className="text-[15px] font-bold tracking-[0.08em]">SPEAR OS</span>
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-[14px] font-medium text-taupe transition-colors hover:text-espresso">
            <ArrowLeft size={16} aria-hidden="true" /> Back to the site
          </Link>
        </header>

        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-14">
          <p className={EYEBROW}>Client login</p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.025em]">Client login opens at launch.</h1>
          <p className="mt-4 text-[17px] leading-relaxed text-taupe">SPEAR OS is planned to launch in {LAUNCH.month}. Customers will sign in here.</p>
          <p className="mt-9 border-t border-line pt-8">
            <Link href="/#contact" className={`${BUTTON_DARK} w-full`}>
              Contact us
            </Link>
          </p>
        </div>

        <footer className="text-[13px] text-taupe">
          © 2026{" "}
          <a href={COMPANY.url} className="underline decoration-brass/60 underline-offset-4 hover:text-espresso">
            {COMPANY.name}
          </a>
        </footer>
      </main>

      {/* A glimpse of the system behind the sign-in, on wide screens only */}
      <aside aria-hidden="true" className="relative hidden overflow-hidden bg-parchment lg:block">
        <div className="absolute inset-x-12 top-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/brand/wordmark.webp")} alt="" width={1280} height={143} className="h-auto w-64" />
          <p className="mt-4">
            <SpearMeaning className="text-[12px] tracking-[0.14em]" />
          </p>
        </div>
        <div className="absolute -right-24 bottom-[-6%] left-16 [perspective:1800px]">
          <div className="overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_40px_80px_-24px_rgba(34,27,22,0.35)] [transform:rotateX(8deg)_rotateY(-10deg)]">
            <Stage label="">
              <AppShell active="overview">
                <OverviewScreen />
              </AppShell>
            </Stage>
          </div>
        </div>
      </aside>
    </div>
  );
}
