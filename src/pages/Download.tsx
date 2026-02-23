import { motion } from "framer-motion";
import { Download as DownloadIcon, Smartphone, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

/**
 * Download Page
 * Public landing page for mobile APK download
 */
const Download = () => {
    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = "/AquaAdapt.apk"; // Pointing to the file in public/
        link.download = "AquaAdapt.apk";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navigation />

            <main className="flex-1 pt-32 pb-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <div className="inline-flex p-4 bg-aqua-accent/10 rounded-3xl mb-6">
                            <Smartphone className="h-12 w-12 text-aqua-accent" />
                        </div>
                        <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                            AquaAdapt for Android
                        </h1>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Experience the full power of smart water filtration management directly on your mobile device.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        {/* Download Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-200 border border-slate-100 text-left"
                        >
                            <div className="flex items-center gap-2 text-green-600 font-bold text-sm uppercase tracking-widest mb-6">
                                <ShieldCheck className="h-5 w-5" />
                                Verified & Secure APK
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 mb-2">Direct Download</h3>
                            <p className="text-slate-500 mb-8">
                                Version 1.0.0 (Debug Build) • 4.5 MB
                            </p>

                            <Button
                                onClick={handleDownload}
                                className="w-full bg-gradient-cta hover:shadow-xl hover:shadow-aqua-accent/20 h-16 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 transition-all"
                            >
                                <DownloadIcon className="h-6 w-6" />
                                Download APK
                            </Button>

                            <div className="mt-8 space-y-4">
                                <div className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-aqua-accent shrink-0" />
                                    <span className="text-slate-600 text-sm">Offline support for sensor monitoring</span>
                                </div>
                                <div className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-aqua-accent shrink-0" />
                                    <span className="text-slate-600 text-sm">Instant push notifications for quality alerts</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Instructions */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-left space-y-8"
                        >
                            <h2 className="text-3xl font-bold text-slate-900">How to Install</h2>

                            <div className="space-y-6">
                                <div className="flex gap-5">
                                    <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold shrink-0">1</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1 text-lg">Download</h4>
                                        <p className="text-slate-600">Click the button to download the AquaAdapt APK file.</p>
                                    </div>
                                </div>

                                <div className="flex gap-5">
                                    <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold shrink-0">2</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1 text-lg">Allow Source</h4>
                                        <p className="text-slate-600">Enable "Install from Unknown Sources" in your browser settings if prompted.</p>
                                    </div>
                                </div>

                                <div className="flex gap-5">
                                    <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold shrink-0">3</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1 text-lg">Install & Launch</h4>
                                        <p className="text-slate-600">Open the downloaded file and tap "Install". Once finished, tap "Open".</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-aqua-accent/5 p-6 rounded-2xl border border-aqua-accent/10 flex items-center justify-between">
                                <span className="font-semibold text-deep-blue">Need help? Chat with us</span>
                                <ArrowRight className="h-5 w-5 text-aqua-accent" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Download;
