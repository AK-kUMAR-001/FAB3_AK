/**
 * HowItWorks Component
 * Step-by-step process explanation
 * Features animated timeline with icons
 */

import {
  Beaker,
  Microscope,
  Cog,
  PackageCheck,
  Smartphone
} from "lucide-react";

const HowItWorks = () => {
  // Process steps configuration
  const steps = [
    {
      icon: Beaker,
      step: "01",
      title: "Book Water Test",
      description: "Schedule a free water quality test at your convenience. Our technician visits your home.",
    },
    {
      icon: Microscope,
      step: "02",
      title: "Get Analysis",
      description: "Receive detailed analysis of your water quality including pH, TDS, hardness, and contaminants.",
    },
    {
      icon: Cog,
      step: "03",
      title: "Custom Design",
      description: "We design a custom 4-layer filtration system optimized for your specific water conditions.",
    },
    {
      icon: PackageCheck,
      step: "04",
      title: "Installation",
      description: "Expert technicians install your filter system with seamless plumbing integration.",
    },
    {
      icon: Smartphone,
      step: "05",
      description: "Track water quality, usage, and savings in real-time through our IoT dashboard.",
    },
  ];

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-aqua-accent/5 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-leaf-green/5 rounded-full blur-[100px] animate-float delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-leaf-green/10 border border-leaf-green/10 text-leaf-green text-xs font-black uppercase tracking-widest mb-6 animate-fade-in">
            <div className="h-1.5 w-1.5 rounded-full bg-leaf-green animate-pulse" />
            The Process
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-deep-blue mb-6 tracking-tighter leading-none animate-fade-in-up">
            Your Journey to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aqua-accent to-leaf-green italic">Absolute Purity</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl font-medium leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            From professional analysis to smart monitoring, we provide a seamless
            end-to-end experience for your sustainable water future.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Stunning Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[4.5rem] left-0 right-0 h-1 bg-gradient-to-r from-aqua-accent via-leaf-green to-ocean-blue opacity-20 blur-[1px]" />
          <div className="hidden lg:block absolute top-[4.5rem] left-0 right-0 h-[2px] bg-gradient-to-r from-aqua-accent via-leaf-green to-ocean-blue shadow-[0_0_15px_rgba(65,201,226,0.5)]" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Step Number & Icon Container */}
                <div className="relative inline-block mb-10 transform group-hover:scale-105 transition-all duration-500">
                  {/* Outer Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-aqua-accent to-ocean-blue rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

                  {/* Premium Glass Circle */}
                  <div className="relative z-10 w-28 h-28 mx-auto bg-white rounded-[2.5rem] shadow-2xl border border-border flex items-center justify-center group-hover:shadow-aqua-glow group-hover:border-aqua-accent/30 transition-all duration-500 bg-white/80 backdrop-blur-sm">
                    <step.icon className="h-11 w-11 text-ocean-blue group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />

                    {/* Floating Step Number */}
                    <div className="absolute -top-3 -right-3 z-20 w-10 h-10 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-xl border-2 border-white transform group-hover:rotate-12 transition-transform duration-500">
                      <span className="text-sm font-black text-white italic">{step.step}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-black text-deep-blue mb-4 tracking-tighter uppercase group-hover:text-aqua-accent transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed font-medium max-w-[200px] mx-auto opacity-80 group-hover:opacity-100 transition-opacity">
                  {step.description}
                </p>

                {/* Hover Indicator */}
                <div className="mt-8 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-8 h-1 bg-gradient-to-r from-aqua-accent to-leaf-green rounded-full shadow-glow" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
