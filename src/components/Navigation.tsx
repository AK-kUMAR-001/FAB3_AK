/**
 * Navigation Component
 * Main navigation bar with responsive mobile menu
 * Includes glassmorphism effect on scroll
 */

import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Droplets, Phone, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/LanguageSelector";
import { getCurrentUser } from "@/services/localStorageService";
import type { UserRole } from "@/services/localStorageService";
import { cn } from "@/lib/utils";

const Navigation = () => {
  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Track scroll position for transparent->solid nav transition
  const [isScrolled, setIsScrolled] = useState(false);

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState<UserRole>("user");
  const [isSpecialUsage, setIsSpecialUsage] = useState(false);

  // Get current route for active link styling
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation links with role-based access
  const allNavLinks: { href: string; label: string; allowedRoles?: UserRole[] }[] = [
    { href: "/home", label: "Home", allowedRoles: ["user", "tester", "admin"] },
    { href: "/services", label: "Services", allowedRoles: ["user", "admin"] },
    { href: "/booking", label: "Book Test", allowedRoles: ["user", "admin"] },
    { href: "/home-test", label: "Test", allowedRoles: ["tester", "admin"] },
    { href: "/dashboard", label: "Dashboard", allowedRoles: ["user", "admin"] },
    { href: "/analytics", label: "Intelligence", allowedRoles: ["analyst", "admin"] },
    { href: "/admin", label: "Admin", allowedRoles: ["admin"] },
  ];

  // Filter nav links based on user role
  const navLinks = allNavLinks.filter(link => {
    if (!link.allowedRoles) return true; // No restriction = visible to all
    return link.allowedRoles.includes(userRole);
  });

  // Check authentication status on mount and when location changes
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setIsLoggedIn(true);
      setUserName(user.fullName || user.email);
      setUserRole((user.role as UserRole) || "user");
    } else {
      setIsLoggedIn(false);
      setUserName("");
      setUserRole("user");
    }

    // Check for special usage flag
    setIsSpecialUsage(sessionStorage.getItem("special_usage") === "true");
  }, [location.pathname]);

  // Handle scroll event for nav background change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Handle logout
  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserName("");
    navigate("/", { replace: true });
  };

  return (
    <header
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-500 rounded-[2rem]",
        isScrolled
          ? "bg-white/95 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] py-2"
          : "bg-white/40 backdrop-blur-md border border-white/20 py-4"
      )}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <Link to={isSpecialUsage ? "/customer" : "/"} className="flex items-center gap-2 group shrink-0">
          <div className="relative">
            {/* Glow effect on hover */}
            <div className={`absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isScrolled ? "bg-aqua-accent/40" : "bg-white/40"}`} />
            <Droplets
              className={cn(
                "h-7 w-7 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12",
                "text-aqua-accent"
              )}
            />
          </div>
          <span
            className={cn(
              "text-2xl font-black transition-colors whitespace-nowrap tracking-tighter",
              "text-deep-blue"
            )}
          >
            Aqua<span className="text-aqua-accent">{isSpecialUsage ? "Customer" : "Adapt"}</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6 lg:gap-8 flex-1 justify-center">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => navigate(link.href)}
              className={cn(
                "font-bold transition-all duration-300 relative group text-xs uppercase tracking-[0.15em] bg-transparent border-none cursor-pointer",
                "text-dark-grey hover:text-aqua-accent",
                location.pathname === link.href && "text-aqua-accent"
              )}
            >
              {link.label}
              {/* Underline animation */}
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-aqua-accent transition-all duration-500",
                  location.pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </button>
          ))}
        </div>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <LanguageSelector />
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/contact")}
            className="gap-2 rounded-xl px-5 font-bold border-2 text-deep-blue border-deep-blue/20 hover:bg-deep-blue/5"
          >
            <Phone className="h-4 w-4" />
            Contact
          </Button>
          {isLoggedIn ? (
            <Button
              onClick={handleLogout}
              variant="cta"
              size="sm"
              className="gap-2 rounded-xl px-5 font-bold shadow-soft"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          ) : (
            <Button
              variant="aqua"
              size="sm"
              onClick={() => navigate("/auth")}
              className="gap-2 rounded-xl px-6 font-black shadow-lg shadow-aqua-accent/20 text-deep-blue"
            >
              <User className="h-4 w-4" />
              Login
            </Button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={cn(
            "md:hidden p-3 rounded-2xl transition-all duration-300 shrink-0 ml-2 border",
            "text-deep-blue border-border bg-light-blue/10 hover:bg-light-blue/20"
          )}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation Menu - Stunning Float Effect */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-500 ease-in-out px-4",
          isMenuOpen ? "max-h-[32rem] opacity-100 pb-6 mt-4" : "max-h-0 opacity-0"
        )}
      >
        <div className="bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl p-6 space-y-3 border border-border">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => {
                navigate(link.href);
                setIsMenuOpen(false);
              }}
              className={cn(
                "block w-full text-left px-6 py-4 rounded-2xl font-black transition-all duration-300 uppercase tracking-widest text-xs bg-transparent border-none",
                location.pathname === link.href
                  ? "bg-gradient-to-r from-aqua-accent/20 to-ocean-blue/10 text-aqua-accent"
                  : "text-dark-grey hover:bg-light-blue/40"
              )}
            >
              {link.label}
            </button>
          ))}

          {/* Mobile CTA Buttons */}
          <div className="pt-6 flex flex-col gap-3 border-t border-border/50">
            <div className="flex justify-center py-2">
              <LanguageSelector />
            </div>
            <Button
              variant="outline"
              onClick={() => {
                navigate("/contact");
                setIsMenuOpen(false);
              }}
              className="w-full gap-2 rounded-2xl py-6 font-bold border-2"
            >
              <Phone className="h-4 w-4" />
              Contact Us
            </Button>
            {isLoggedIn ? (
              <Button
                onClick={handleLogout}
                variant="cta"
                className="w-full gap-2 rounded-2xl py-6 font-black"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            ) : (
              <Button
                variant="cta"
                onClick={() => {
                  navigate("/auth");
                  setIsMenuOpen(false);
                }}
                className="w-full gap-2 rounded-2xl py-6 font-black shadow-xl shadow-aqua-accent/20"
              >
                <User className="h-4 w-4" />
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export { Navigation };
export default Navigation;
