import { Card } from "@/components/ui/card";
import { BarChart3, PlayCircle, Webhook, Workflow } from "lucide-react";

const steps = [
  {
    icon: Webhook,
    title: "Trigger",
    description: "Start workflows from webhooks, shedules, forms or any event",
    details: [
      "Webhooks",
      "Cron Jobs",
      "Stripe Events",
      "Gmail",
      "HTTP Requests",
    ],
  },
  {
    icon: Workflow,
    title: "Build Workflow",
    description: "Drag-and-drop visual editor woth 200+ integrations",
    details: [
      "Visusl Editor",
      "AI Nodes",
      "Code Blocks",
      "Conditions",
      "Loops",
    ],
  },
  {
    icon: PlayCircle,
    title: "Run & Monitor",
    description: "Execute workflows with real-time logs and error handling",
    details: [
      "Live Execution",
      "Error Retry",
      "Debug Logs",
      "Performance",
      "Alerts",
    ],
  },
  {
    icon: BarChart3,
    title: "Scale & Optimize",
    description: "Monitor performance and scale workflows automatically",
    details: [
      "Analytics",
      "Auto-Scale",
      "Load Balancing",
      "Team Collaboration",
      "API Access",
    ],
  },
];

const HowItWorksSection = () => {
  return (
    <section className="from-background to-secondary/20 bg-gradient-to-b px-6 py-24">
      <div className="container mx-auto max-w-7xl">
        <div className="animate-fade-in mb-16 text-center">
          <h2 className="bg-gradient-secondary mb-6 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            How It Works
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
            Build powerful automation workflows in minutes, not hours. No code
            required.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className="animate-fade-in style={{ animationDelay: `${index * 0.2}s` }}"
          >
            <Card className="bg-gradient-card border-primary/20 hover:shadow-glow-primary group relative h-full p-8 backdrop-blur-sm transition-all duration-300">
              <div className="mb-6">
                <div className="bg-primary/10 text-primary group-hover:bg-primary/20 mb-4 flex h-16 w-16 items-center justify-center rounded-2xl transition-colors">
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="text-primary mb-2 text-sm font-semibold">
                  Step {index + 1}
                </div>
                <h3 className="mb-3 text-2xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground mb-4">{step.description}</p>
              </div>
              <div className="space-y-2">
                {step.details.map((detail, detailIndex) => (
                  <div key={detailIndex} className="flex items-center gap-2">
                    <div className="bg-primary animate-glow-pulse h-1.5 w-1.5 rounded-full"></div>
                    <span className="text-muted-foreground text-sm">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="absolute top-1/2 -right-4 hidden h-0.5 w-8 bg-gradient-to-r from-primary/50 to-transparent lg:block"></div>
              )}
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorksSection;
