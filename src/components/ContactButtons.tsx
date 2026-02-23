/**
 * Contact Buttons Component
 * Floating action buttons for WhatsApp and Call
 * Includes language support for multiple languages
 */

import { useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const ContactButtons = () => {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  // Phone number
  const phoneNumber = "8925081899";
  const countryCode = "91"; // India

  /**
   * Handle WhatsApp button click
   * Opens WhatsApp with pre-filled message
   */
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello AquaAdapt! I'm interested in your water filtration services. Can you help me?"
    );
    window.open(
      `https://wa.me/${countryCode}${phoneNumber}?text=${message}`,
      "_blank"
    );
    setIsExpanded(false);
  };

  /**
   * Handle Call button click
   * Initiates phone call
   */
  const handleCall = () => {
    window.location.href = `tel:+${countryCode}${phoneNumber}`;
    setIsExpanded(false);
  };

  return (
    <>
      {/* Expanded Menu - Shows on hover/click */}
      {isExpanded && (
        <div className="fixed bottom-24 right-6 flex flex-col gap-3 z-40 animate-scale-in">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsApp}
            className={cn(
              "group relative flex items-center gap-4 px-6 py-4",
              "bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white rounded-[2rem]",
              "shadow-2xl hover:shadow-green-500/20 transition-all duration-500",
              "transform hover:scale-110 active:scale-95"
            )}
            title={t.contact.whatsapp}
            aria-label={t.contact.whatsapp}
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm font-medium whitespace-nowrap hidden sm:inline">
              {t.contact.whatsapp}
            </span>
          </button>

          {/* Call Button */}
          <button
            onClick={handleCall}
            className={cn(
              "group relative flex items-center gap-4 px-6 py-4",
              "bg-gradient-to-r from-[#007AFF] to-[#0051AF] text-white rounded-[2rem]",
              "shadow-2xl hover:shadow-blue-500/20 transition-all duration-500",
              "transform hover:scale-110 active:scale-95"
            )}
            title={t.contact.call}
            aria-label={t.contact.call}
          >
            <Phone className="h-5 w-5" />
            <span className="text-sm font-medium whitespace-nowrap hidden sm:inline">
              {t.contact.call}
            </span>
          </button>
        </div>
      )}

      {/* Main Floating Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={cn(
            "relative flex items-center justify-center h-16 w-16",
            "bg-gradient-primary text-white rounded-[2rem]",
            "shadow-2xl hover:shadow-aqua-glow transition-all duration-500",
            "transform hover:scale-110 active:scale-95",
            "border-2 border-white/20 overflow-hidden group"
          )}
          title={isExpanded ? "Close" : "Contact us"}
          aria-label={isExpanded ? "Close" : "Contact us"}
        >
          {isExpanded ? (
            <X className="h-8 w-8 animate-in spin-in-90 duration-500" />
          ) : (
            <>
              {/* Liquid-like pulse effect */}
              <div className="absolute inset-0 bg-white/20 animate-pulse-slow rounded-full scale-150 blur-2xl group-hover:scale-100 transition-transform duration-700" />
              <div className="relative flex items-center justify-center gap-2">
                <MessageCircle className="h-7 w-7 transition-all group-hover:rotate-12 group-hover:scale-110" />
                <Phone className="h-6 w-6 transition-all group-hover:-rotate-12 group-hover:scale-110" />
              </div>
            </>
          )}
        </button>

        {/* Floating label/tooltip */}
        {!isExpanded && (
          <div className="absolute -top-12 right-0 bg-dark-grey text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap animate-fade-in pointer-events-none">
            💬 Chat or Call
          </div>
        )}
      </div>

      {/* Backdrop for mobile - closes menu when clicked */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsExpanded(false)}
          aria-label="Close contact menu"
        />
      )}
    </>
  );
};

export default ContactButtons;
