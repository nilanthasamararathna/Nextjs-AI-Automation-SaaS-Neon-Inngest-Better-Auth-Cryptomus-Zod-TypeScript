import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";
import { Arrow } from "@radix-ui/react-context-menu";
import { ArrowRight, Play, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      {/* Aimated Background */}
      <div
        className="bg-gradient-hero absolute inset-0 opacity-95"
        style={{
          backgroundImage: `url(${heroBg.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      />
      {/* Dark Overlay */}
      <div className="bg-background/60 absolute inset-0" />
      <div className="absolute inset-0">
        <div
          className="bg-neon-green absolute top-1/4 left-1/4 h-4 w-4 animate-ping rounded-full"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="bg-neon-blue animate-float absolute top-1/3 right-1/3 h-3 w-3 rounded-full"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="animation-pulse absolute top-[28%] right-1/2 h-4 w-4 rounded-full bg-[#fca71a]"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="bg-neon-purple absolute bottom-1/3 left-1/3 h-5 w-5 animate-bounce rounded-full"
          style={{ animationDelay: "3s" }}
        ></div>
        <div
          className="absolute top-1/2 right-1/4 h-2 w-2 animate-pulse rounded-full bg-[#e829c2]"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <div className="animate-fade-in">
          <div className="bg-secondary/50 border-primary/20 mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 backdrop-blur-sm">
            <Zap className="text-primary h-4 w-4" />
            <span className="text-sm font-medium">
              Next-Gen Workflow Automation
            </span>
          </div>
          <h1 className="bg-gradient-primary mb-6 bg-clip-text text-6xl leading-tight font-bold text-transparent md:text-8xl">
            Automate Everything.
            <br />
            <span className="text-accent">Smarter.</span>
          </h1>
          <p className="text-muted-foreground mx-auto mb-12 max-w-3xl text-xl md:text-2xl">
            FlowX is the next-gen open SaaS to build and run workflows with AI
            superpowers. Integrate, automate, and innovate faster than ever
            before.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="hero" className="px-8 py-6 text-lg">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="secondary" size="lg" className="px-8 py-6 text-lg">
              <Play className="mr-2 h-5 w-5" />
              View Templates
            </Button>
          </div>
          <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-glow-pulse"></div>
              <span>Free Forever Plan</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-glow-pulse" style={{ animationDelay: '0.5s'}}></div>
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-glow-pulse" style={{ animationDelay: '1s'}}></div>
              <span>Setup in 2 Minutes</span>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default HeroSection;
