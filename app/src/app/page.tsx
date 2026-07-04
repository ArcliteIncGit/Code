import dynamic from "next/dynamic";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";

const Problem = dynamic(() => import("@/components/sections/problem").then((m) => m.Problem));
const Solution = dynamic(() => import("@/components/sections/solution").then((m) => m.Solution));
const Features = dynamic(() => import("@/components/sections/features").then((m) => m.Features));
const Walkthrough = dynamic(() => import("@/components/sections/walkthrough").then((m) => m.Walkthrough));
const AISection = dynamic(() => import("@/components/sections/ai-section").then((m) => m.AISection));
const Pricing = dynamic(() => import("@/components/sections/pricing").then((m) => m.Pricing));
const CTA = dynamic(() => import("@/components/sections/cta").then((m) => m.CTA));

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="min-t-screen">
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <Walkthrough />
        <AISection />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
