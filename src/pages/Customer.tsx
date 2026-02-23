import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Droplets, QrCode, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Customer Entry Page
 * Special landing page for QR code scans
 */
const Customer = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Set special usage flag for the session
        sessionStorage.setItem("special_usage", "true");

        // Optional: Log analytics or specific entry behavior
        console.log("Special QR Access initiated");
    }, []);

    const handleEnterApp = () => {
        navigate("/home");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-deep-blue via-gradient-primary to-aqua-accent flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-center text-white shadow-2xl"
            >
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-white/20 rounded-full">
                        <Droplets className="h-16 w-16 text-aqua-accent animate-pulse" />
                    </div>
                </div>

                <h1 className="text-4xl font-bold mb-4">Welcome to AquaAdapt</h1>
                <p className="text-xl text-white/80 mb-8">
                    Your premium water purification companion.
                </p>

                <div className="space-y-6">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-3 mb-2">
                            <QrCode className="h-5 w-5 text-aqua-accent" />
                            <span className="font-semibold uppercase tracking-wider text-sm">QR Access Verified</span>
                        </div>
                        <p className="text-sm text-white/60">
                            You are accessing the specialized customer interface.
                        </p>
                    </div>

                    <Button
                        onClick={handleEnterApp}
                        className="w-full bg-gradient-cta hover:shadow-lg hover:shadow-aqua-accent/20 text-white h-14 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 group transition-all"
                    >
                        Enter Experience
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>

                <p className="mt-8 text-xs text-white/40 uppercase tracking-widest font-medium">
                    Powered by AquaAdapt Intelligence
                </p>
            </motion.div>
        </div>
    );
};

export default Customer;
