/**
 * Contact Page
 * Direct customer support with Call and WhatsApp options
 * Removes Get Started CTA, focuses on communication
 */

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import ContactButtons from "@/components/ContactButtons";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Headphones,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

// Support contact configuration
const SUPPORT_PHONE = "+918925081899";
const SUPPORT_EMAIL = "support@aquaadapt.com";

const Contact = () => {
  /**
   * Initiate phone call to support
   */
  const handleCall = () => {
    window.location.href = `tel:${SUPPORT_PHONE}`;
  };

  /**
   * Open WhatsApp chat with support
   */
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello! I need assistance with AquaAdapt water filtration services.");
    window.open(`https://wa.me/${SUPPORT_PHONE.replace("+", "")}?text=${message}`, "_blank");
  };

  // Support features
  const supportFeatures = [
    { icon: Clock, text: "Available 9 AM - 9 PM, Mon - Sat" },
    { icon: Headphones, text: "Dedicated customer support team" },
    { icon: CheckCircle2, text: "Quick response within 24 hours" },
  ];

  return (
    <div className="flex flex-col min-h-screen home-bg overflow-x-hidden">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-32 pb-24 bg-gradient-primary water-bg relative overflow-hidden">
          {/* Decorative Waves Overlay */}
          <div className="absolute inset-0 opacity-20 bg-[url('/waves.svg')] bg-repeat-x bg-bottom animate-water-wave" />

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8 shadow-xl">
                <Headphones className="h-5 w-5 text-aqua-accent animate-pulse" />
                <span className="text-white/90 text-xs font-black uppercase tracking-[0.2em]">Customer Support</span>
              </div>
              <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-none">
                We're Here <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-aqua-accent via-white to-leaf-green italic">to Help</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl font-medium leading-relaxed max-w-xl mx-auto">
                Connect with our expert support team instantly via call or WhatsApp.
                Premium assistance for your water filtration journey.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-24 relative overflow-hidden">
          {/* Decorative Background Glows */}
          <div className="absolute -left-64 top-0 w-full h-full pointer-events-none">
            <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-aqua-accent/5 rounded-full blur-[120px] animate-float" />
            <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-leaf-green/5 rounded-full blur-[120px] animate-float delay-1000" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl mx-auto">
              {/* Quick Contact Cards */}
              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {/* Call Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card variant="elevated" className="h-full overflow-hidden group cursor-pointer border-none shadow-2xl rounded-[3rem]" onClick={handleCall}>
                    <CardContent className="p-0">
                      <div className="bg-gradient-primary p-12 text-white relative h-full">
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative z-10">
                          <div className="w-20 h-20 bg-white/10 rounded-[2rem] border border-white/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
                            <Phone className="h-10 w-10 text-aqua-accent" />
                          </div>
                          <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase italic">Call Us</h3>
                          <p className="text-white/60 text-lg mb-10 leading-relaxed font-medium">
                            Speak directly with our support team for immediate technical and billing assistance.
                          </p>
                          <Button
                            variant="glass"
                            size="xl"
                            className="w-full gap-3 rounded-2xl group-hover:bg-white/20 transition-all font-black"
                            onClick={handleCall}
                          >
                            <Phone className="h-6 w-6" />
                            CALL NOW
                          </Button>
                          <div className="text-center mt-6">
                            <span className="text-white/40 text-sm font-bold tracking-widest uppercase mb-1 block">Phone Number</span>
                            <span className="text-white/80 font-black text-xl tracking-wider">{SUPPORT_PHONE}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* WhatsApp Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card variant="elevated" className="h-full overflow-hidden group cursor-pointer border-none shadow-2xl rounded-[3rem]" onClick={handleWhatsApp}>
                    <CardContent className="p-0">
                      <div className="bg-gradient-cta p-12 text-white relative h-full">
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative z-10">
                          <div className="w-20 h-20 bg-white/10 rounded-[2rem] border border-white/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-xl">
                            <MessageCircle className="h-10 w-10 text-white" />
                          </div>
                          <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase italic">WhatsApp</h3>
                          <p className="text-white/70 text-lg mb-10 leading-relaxed font-medium">
                            Chat with us on WhatsApp for quick queries, documentation, and instant support.
                          </p>
                          <Button
                            variant="glass"
                            size="xl"
                            className="w-full gap-3 rounded-2xl group-hover:bg-white/20 transition-all font-black"
                            onClick={handleWhatsApp}
                          >
                            <MessageCircle className="h-6 w-6" />
                            CHAT WITH US
                          </Button>
                          <div className="text-center mt-6">
                            <span className="text-white/60 text-sm font-bold tracking-widest uppercase mb-1 block">Availability</span>
                            <span className="text-white font-black text-xl tracking-wider italic">24/7 SUPPORT READY</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Detailed Contact Info Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Office Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card className="bg-white/60 backdrop-blur-xl border-white/40 rounded-[2.5rem] shadow-xl overflow-hidden group">
                    <CardContent className="p-10">
                      <div className="flex items-start gap-6">
                        <div className="p-5 bg-gradient-primary rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                          <MapPin className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-black text-deep-blue mb-2 tracking-tighter uppercase italic">Main Office</h4>
                          <p className="text-dark-grey/70 font-medium text-lg leading-relaxed">
                            123 Green Tech Park,<br />
                            Sector 42, Gurugram,<br />
                            Haryana - 122001
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Email Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Card className="bg-white/60 backdrop-blur-xl border-white/40 rounded-[2.5rem] shadow-xl overflow-hidden group">
                    <CardContent className="p-10">
                      <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-start gap-6 group/link">
                        <div className="p-5 bg-gradient-primary rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                          <Mail className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-black text-deep-blue mb-2 tracking-tighter uppercase italic">Email Support</h4>
                          <p className="text-dark-grey font-black text-lg group-hover/link:text-aqua-accent transition-colors">
                            {SUPPORT_EMAIL}
                          </p>
                          <p className="text-dark-grey/50 text-sm font-bold uppercase tracking-widest mt-2">
                            Average reply time: 4 hours
                          </p>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
      <ContactButtons />
    </div>
  );
};

export default Contact;
