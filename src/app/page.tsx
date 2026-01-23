import Header from "@/components/header";
import HowItWorksSection from "@/modules/howitworks";
import HeroSection from "@/modules/hero";

const Page = () => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <HeroSection />
      <HowItWorksSection />
    </div>
  );
};

export default Page;
