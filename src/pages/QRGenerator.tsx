import { useState, useEffect } from "react";
import QRCode from "qrcode";
import { motion } from "framer-motion";
import { QrCode, Download, Link as LinkIcon, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

/**
 * QR Code Generator Page
 * Utility for admins to generate customer access QR codes
 */
const QRGenerator = () => {
    const [url, setUrl] = useState("");
    const [qrDataUrl, setQrDataUrl] = useState("");
    const [copied, setCopied] = useState(false);
    const [mode, setMode] = useState<"app" | "apk">("app");

    // Default URL to the customer page (assuming current domain)
    useEffect(() => {
        const currentDomain = window.location.origin;
        if (mode === "app") {
            setUrl(`${currentDomain}/customer`);
        } else {
            setUrl(`${currentDomain}/download`);
        }
    }, [mode]);

    // Generate QR code whenever URL changes
    useEffect(() => {
        if (url) {
            QRCode.toDataURL(url, {
                width: 400,
                margin: 2,
                color: {
                    dark: "#0F172A", // deep-blue
                    light: "#FFFFFF"
                }
            })
                .then(setQrDataUrl)
                .catch(err => console.error("QR generation error:", err));
        }
    }, [url]);

    const handleCopy = () => {
        navigator.clipboard.writeText(url);
        setCopied(true);
        toast.success("Link copied to clipboard");
        setTimeout(() => setCopied(false), 2000);
    };

    const downloadQR = () => {
        const link = document.createElement("a");
        link.href = qrDataUrl;
        link.download = "aquaadapt-customer-qr.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("QR code downloaded");
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navigation />

            <main className="flex-1 pt-32 pb-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                            <QrCode className="h-10 w-10 text-aqua-accent" />
                            QR Access Generator
                        </h1>
                        <p className="text-slate-600">
                            Generate and download QR codes for physical placement to give customers instant access.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Controls */}
                        <CardHeader>
                            <CardTitle>Configuration</CardTitle>
                            <CardDescription>Customize the destination URL for this QR code.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
                                <button
                                    onClick={() => setMode("app")}
                                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${mode === "app" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                                >
                                    Customer App
                                </button>
                                <button
                                    onClick={() => setMode("apk")}
                                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${mode === "apk" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                                >
                                    APK Download
                                </button>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Destination URL</label>
                                <div className="flex gap-2">
                                    <Input
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
                                        placeholder="https://example.com/customer"
                                        className="rounded-xl border-slate-200"
                                    />
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={handleCopy}
                                        className="rounded-xl shrink-0"
                                    >
                                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                    </Button>
                                </div>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold pt-1">
                                    Point this to your hosted {mode === "app" ? "/customer" : "/download"} route
                                </p>
                            </div>

                            <div className="pt-4 space-y-4">
                                <h4 className="text-sm font-bold text-slate-900">Placement Tips</h4>
                                <ul className="text-sm text-slate-600 space-y-2">
                                    <li className="flex gap-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-aqua-accent mt-1.5" />
                                        Place on water filter units for quick service access.
                                    </li>
                                    <li className="flex gap-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-aqua-accent mt-1.5" />
                                        Include in maintenance reports and invoices.
                                    </li>
                                    <li className="flex gap-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-aqua-accent mt-1.5" />
                                        Print on customer loyalty cards.
                                    </li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Preview */}
                    <Card className="border-none shadow-xl shadow-slate-200/50 bg-gradient-to-br from-white to-slate-50 overflow-hidden">
                        <CardHeader>
                            <CardTitle className="flex justify-between items-center">
                                Preview
                                <Button
                                    onClick={downloadQR}
                                    disabled={!qrDataUrl}
                                    className="bg-aqua-accent hover:bg-aqua-accent/90 text-white rounded-xl gap-2"
                                >
                                    <Download className="h-4 w-4" />
                                    Download
                                </Button>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center py-8">
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                key={qrDataUrl}
                                className="p-6 bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col items-center"
                            >
                                {qrDataUrl ? (
                                    <>
                                        <img src={qrDataUrl} alt="QR Code" className="w-64 h-64 mb-4" />
                                        <div className="text-center">
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Scan to {mode === "app" ? "Access" : "Download"}</span>
                                            <div className="font-bold text-slate-900 mt-1">
                                                {mode === "app" ? "AquaAdapt Customer" : "AquaAdapt Mobile APK"}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <div className="w-64 h-64 flex items-center justify-center text-slate-300">
                                        Generating...
                                    </div>
                                )}
                            </motion.div>

                            <div className="mt-8 flex items-center gap-2 text-slate-400 text-xs">
                                <LinkIcon className="h-3 w-3" />
                                <code className="bg-slate-100 px-2 py-1 rounded-md max-w-[200px] truncate">
                                    {url}
                                </code>
                            </div>
                        </CardContent>
                    </Card>
                </div>
        </div>
            </main >

    <Footer />
        </div >
    );
};

export default QRGenerator;
