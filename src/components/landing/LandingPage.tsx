import { instrumentSerif, manrope } from "@/app/fonts";
import "./landing.css";
import { Capabilities } from "./Capabilities";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Insights } from "./Insights";
import { Navbar } from "./Navbar";
import { PartnerAccess } from "./PartnerAccess";
import { PortalTour } from "./PortalTour";
import { PrivacySafety } from "./PrivacySafety";
import { Why } from "./Why";

export function LandingPage({ dashboardHref }: { dashboardHref: string }) {
  return (
    <div
      className={`remed-landing ${manrope.variable} ${instrumentSerif.variable} min-h-screen`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary focus:shadow-lg"
      >
        Skip to content
      </a>

      <Navbar dashboardHref={dashboardHref} />

      <main id="main">
        <Hero dashboardHref={dashboardHref} />
        <Why />
        <PrivacySafety />
        <Capabilities />
        <PortalTour dashboardHref={dashboardHref} />
        <Insights />
        <PartnerAccess dashboardHref={dashboardHref} />
        <Faq />
      </main>

      <Footer dashboardHref={dashboardHref} />
    </div>
  );
}
