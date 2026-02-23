/**
 * HeroSection Component
 * Main hero section for the home page
 * Features animated water effects
 * Shows role-specific content for testers
 */

import { ArrowRight, FlaskConical, Home, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { getCurrentUser } from "@/services/localStorageService";
import type { UserRole } from "@/services/localStorageService";

const HeroSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const userRole: UserRole = (currentUser?.role as UserRole) || "user";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Gradient */}
      <div className="absolute inset-0 bg-gradient-hero animate-pulse-slow opacity-90" />

      {/* Animated Water Background with deep parallax intent */}
      <div className="absolute inset-0 water-bg opacity-40 scale-110" />

      {/* Enhanced Floating Elements Group */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 backdrop-blur-[2px] animate-float border border-white/5"
            style={{
              width: `${Math.random() * 120 + 40}px`,
              height: `${Math.random() * 120 + 40}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              opacity: 0.1 + Math.random() * 0.2,
            }}
          />
        ))}
      </div>

      {/* Main Content Container - Balanced padding for both desktop and mobile */}
      <div className="relative container mx-auto px-4 pt-32 pb-32 z-10">
        {userRole === "tester" ? (
          /* ===== TESTER ROLE HERO - Stunning Redesign ===== */
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Tester Info */}
              <div className="text-center lg:text-left animate-fade-in">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 shadow-xl">
                  <div className="h-2 w-2 rounded-full bg-aqua-accent animate-ping" />
                  <FlaskConical className="h-4 w-4 text-aqua-accent" />
                  <span className="text-white/90 text-xs font-black uppercase tracking-[0.2em]">
                    Certified Water Expert
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tighter">
                  Welcome,{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-aqua-accent to-leaf-green">
                    {currentUser?.fullName || "Tester"}
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-xl leading-relaxed font-medium">
                  Be a guardian of quality. Analyze, report, and protect your community with professional-grade analysis tools.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button
                    onClick={() => navigate("/booking")}
                    variant="cta"
                    size="xl"
                    className="group rounded-2xl shadow-indigo-500/20"
                  >
                    <Home className="mr-2 h-5 w-5" />
                    Residential Test
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button
                    onClick={() => navigate("/home-test")}
                    variant="glass"
                    size="xl"
                    className="group rounded-2xl"
                  >
                    <Factory className="mr-2 h-5 w-5" />
                    Industrial Analysis
                  </Button>
                </div>
              </div>

              {/* Tester Visual - Stunning 3D-like container */}
              <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[400px] md:h-[400px]">
                  {/* Layered glowing rings */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-aqua-accent/40 via-ocean-blue/20 to-leaf-green/30 animate-spin-slow opacity-60" />
                  <div className="absolute inset-8 rounded-full bg-white/5 backdrop-blur-sm border border-white/10" />
                  <div className="absolute inset-12 rounded-[3.5rem] bg-gradient-to-br from-[#064663] to-[#0A7EA4] flex items-center justify-center shadow-3xl overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 group-hover:scale-110 transition-transform duration-700" />
                    <div className="text-center p-8 relative z-10 transition-transform duration-500 group-hover:scale-105">
                      <div className="relative inline-block mb-6">
                        <div className="absolute inset-0 bg-aqua-accent/20 blur-2xl rounded-full" />
                        <FlaskConical className="h-20 w-20 sm:h-24 sm:w-24 text-aqua-accent mx-auto relative z-10 animate-bounce-subtle" />
                      </div>
                      <p className="text-white font-black text-2xl sm:text-3xl tracking-tighter uppercase">Tester Portal</p>
                      <div className="h-1 w-12 bg-aqua-accent mx-auto mt-4 rounded-full" />
                    </div>
                  </div>
                  {/* Dynamic hovering elements */}
                  <div className="absolute -top-4 right-10 w-6 h-6 rounded-2xl bg-leaf-green animate-float shadow-lg shadow-leaf-green/50" />
                  <div className="absolute bottom-10 -left-4 w-4 h-4 rounded-full bg-aqua-accent animate-float delay-700 shadow-lg shadow-aqua-accent/50" />
                  <div className="absolute top-1/4 -right-2 w-3 h-3 rounded-full bg-white/40 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ===== DEFAULT ROLE HERO - Stunning Redesign ===== */
          <div className="max-w-5xl mx-auto text-center">
            {/* Super Glow Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-10 animate-fade-in shadow-2xl">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-leaf-green opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-leaf-green" />
              </span>
              <span className="text-white/95 text-xs font-black uppercase tracking-[0.25em]">
                {t.hero.badge}
              </span>
            </div>

            {/* Premium Typography Heading */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white leading-[1.05] mb-8 animate-fade-in-up tracking-tighter drop-shadow-2xl"
              style={{ animationDelay: "0.2s" }}
            >
              {t.hero.title1}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-aqua-accent via-ocean-blue to-leaf-green italic">
                {t.hero.title2}
              </span>
              <br />
              {t.hero.title3}
            </h1>

            {/* Elegant Subheading */}
            <p
              className="text-lg sm:text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12 animate-fade-in-up leading-relaxed font-medium"
              style={{ animationDelay: "0.4s" }}
            >
              {t.hero.subtitle}
            </p>

            {/* High-End CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <Button
                onClick={() => navigate("/booking")}
                variant="cta"
                size="xl"
                className="group px-10 py-8 text-lg font-black rounded-[2rem] shadow-2xl hover:scale-105 active:scale-95 transition-all"
              >
                {t.hero.cta}
                <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                onClick={() => navigate("/services")}
                variant="glass"
                size="xl"
                className="px-10 py-8 text-lg font-bold rounded-[2rem] border-2 border-white/20 hover:bg-white/20 transition-all"
              >
                {t.hero.explore}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Stunning Animated Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 160C480 160 720 0 1440 0V160H0Z"
            fill="hsl(var(--background))"
            className="animate-wave"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;

