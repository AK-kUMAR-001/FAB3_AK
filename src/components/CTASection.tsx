import { ArrowRight, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Gradient - Enhanced pulse */}
      <div className="absolute inset-0 bg-gradient-hero animate-pulse-slow opacity-95" />

      {/* Water Effect Overlay - Parallax look */}
      <div className="absolute inset-0 water-bg opacity-30 scale-110" />

      {/* Dynamic Glassmorphism Decorative Elements */}
      <div className="absolute -left-32 -top-32 w-96 h-96 bg-aqua-accent/30 rounded-full blur-[100px] animate-float" />
      <div className="absolute -right-32 bottom-0 w-[500px] h-[500px] bg-leaf-green/20 rounded-full blur-[120px] animate-float delay-1000" />

      {/* Content */}
      <div className="relative container mx-auto px-4 text-center z-10">
        {/* Stunning Header Group */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 shadow-xl animate-fade-in">
            <div className="h-2 w-2 rounded-full bg-leaf-green" />
            <span className="text-white/90 text-xs font-black uppercase tracking-[0.25em]">
              Join the movement
            </span>
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white mb-8 animate-fade-in-up tracking-tighter drop-shadow-2xl leading-[1.1]">
            Ready to Start <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aqua-accent via-white to-leaf-green italic">Saving Water?</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-16 animate-fade-in-up leading-relaxed font-medium" style={{ animationDelay: "0.2s" }}>
            Book your free quality test today and discover how much you can save with a premium AquaAdapt system.
          </p>
        </div>

        {/* High-End CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up mb-20"
          style={{ animationDelay: "0.4s" }}
        >
          <Button
            onClick={() => navigate("/booking")}
            variant="cta"
            size="xl"
            className="group px-12 py-8 text-lg font-black rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all"
          >
            <Calendar className="mr-3 h-6 w-6" />
            Book Free Test
            <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
          </Button>

          <Button asChild variant="glass" size="xl" className="px-12 py-8 text-lg font-bold rounded-[2.5rem] border-2 border-white/20 hover:bg-white/20 transition-all">
            <a href="tel:+918925081899" className="flex items-center">
              <Phone className="mr-3 h-6 w-6" />
              +91 8925081899
            </a>
          </Button>
        </div>

        {/* Premium Trust Badge */}
        <div
          className="inline-flex items-center gap-4 px-8 py-5 rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/20 animate-fade-in shadow-2xl group hover:scale-105 transition-transform duration-500"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-gradient-cta border-2 border-white/20 flex items-center justify-center text-xs font-black text-white shadow-xl transform group-hover:rotate-12 transition-all"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <div className="text-left">
            <div className="text-white font-black text-lg leading-none mb-1">5,000+</div>
            <div className="text-white/60 text-xs font-bold uppercase tracking-widest">Successful Tests</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
