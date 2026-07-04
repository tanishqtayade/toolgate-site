import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SocialProof } from "./components/SocialProof";

import { Problem } from "./components/Problem";
import { HowItWorks } from "./components/HowItWorks";
import { ProbeVisualization } from "./components/ProbeVisualization";
import { Playground } from "./components/Playground";
import { TauDial } from "./components/TauDial";
import { Quickstart } from "./components/Quickstart";
import { Features } from "./components/Features";
import { BenchmarksSection } from "./components/Benchmarks";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";
import { MouseGlow } from "./components/MouseGlow";
import { fetchStats } from "./lib/api";
import type { Benchmarks, StatsResponse } from "./lib/api";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [benchmarks, setBenchmarks] = useState<Benchmarks | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  useEffect(() => {
    fetchStats()
      .then((res: any) => {
        // Extract dynamically whether the backend returned nested properties or direct values
        const targetStats = res?.stats || res;
        const targetBenchmarks = res?.benchmarks || res;

        if (targetStats && typeof targetStats === "object") {
          setStats(targetStats);
        }
        if (
          targetBenchmarks &&
          typeof targetBenchmarks === "object" &&
          ("headline" in targetBenchmarks || "comparisonTable" in targetBenchmarks)
        ) {
          setBenchmarks(targetBenchmarks);
        }
      })
      .catch((err) => {
        console.error("Data load failed:", err);
      });
  }, []);

  return (
    <div className="min-h-screen">
      <MouseGlow />
      <Navbar
        stars={stats?.stars ?? null}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />
      <main>
        <Hero />
        <SocialProof />
      
        <Problem />
        <HowItWorks />
        <ProbeVisualization />
        <Playground />
        <TauDial />
        <Quickstart />
        <Features />
        <BenchmarksSection data={benchmarks} />
        <Testimonials />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
