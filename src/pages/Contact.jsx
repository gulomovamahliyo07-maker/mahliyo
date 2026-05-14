import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

function Contact() {
    const { t } = useTranslation();
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouse = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouse);
        return () => window.removeEventListener("mousemove", handleMouse);
    }, []);

    const infoItems = [
        { label: t("contact.email"), value: "mahliyo@example.com", num: "01" },
        { label: t("contact.phone"), value: "+998 99 233 47 88", num: "02" },
        { label: t("contact.location"), value: "Samarkand, Uzbekistan", num: "03" },
    ];

    return (
        <section className="relative min-h-screen bg-[#202121] text-[#f0f0f0] font-['Inter',sans-serif] overflow-hidden">
            {/* Cursor glow effect */}
            <div 
                className="fixed w-[600px] h-[600px] rounded-full pointer-events-none z-0 transition-all duration-300 ease-out will-change-transform"
                style={{ 
                    left: mousePos.x, 
                    top: mousePos.y,
                    background: 'radial-gradient(circle, rgba(108,143,255,0.08) 0%, rgba(108,143,255,0.02) 50%, transparent 80%)',
                    transform: 'translate(-50%, -50%)'
                }}
            />

            {/* Animated background particles */}
            <div className="absolute inset-0 z-0 opacity-30">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-700" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 py-20 md:py-24">
                {/* Header Section */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#6c8fff] mb-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6c8fff]" />
                        {t("contact.smallTitle")}
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6c8fff]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                        {t("contact.title")}
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                        {t("contact.description")}
                    </p>
                </div>

                {/* Grid Layout */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Left Panel - Contact Info */}
                    <div className="group bg-[#272828]/80 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10 hover:border-[#6c8fff]/30 transition-all duration-300">
                        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-500">
                            {t("contact.infoTitle")}
                        </span>

                        <div className="mt-8 space-y-6">
                            {infoItems.map((item, idx) => (
                                <div 
                                    key={item.num}
                                    className="group/item flex items-start gap-4 pb-6 border-b border-white/10 last:border-0 transition-all duration-200 hover:translate-x-1"
                                >
                                    <span className="text-xs font-medium text-gray-600 group-hover/item:text-[#6c8fff] transition-colors">
                                        {item.num}
                                    </span>
                                    <div>
                                        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-gray-500 mb-1">
                                            {item.label}
                                        </p>
                                        <p className="text-base font-medium text-white">
                                            {item.value}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 pt-6 flex items-center gap-3 text-sm text-gray-400 border-t border-white/10">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                            </span>
                            Available for new projects
                        </div>
                    </div>

                    {/* Right Panel - Contact Form */}
                    <div className="bg-[#272828]/80 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10 hover:border-[#6c8fff]/30 transition-all duration-300">
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-[11px] font-medium tracking-[0.12em] uppercase text-gray-500 mb-2">
                                    {t("contact.form.name")}
                                </label>
                                <input
                                    type="text"
                                    placeholder={t("contact.form.namePlaceholder")}
                                    className="w-full bg-[#2e2f2f] border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#6c8fff] focus:ring-1 focus:ring-[#6c8fff]/50 transition-all duration-200"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] font-medium tracking-[0.12em] uppercase text-gray-500 mb-2">
                                    {t("contact.form.email")}
                                </label>
                                <input
                                    type="email"
                                    placeholder={t("contact.form.emailPlaceholder")}
                                    className="w-full bg-[#2e2f2f] border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#6c8fff] focus:ring-1 focus:ring-[#6c8fff]/50 transition-all duration-200"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] font-medium tracking-[0.12em] uppercase text-gray-500 mb-2">
                                    {t("contact.form.message")}
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder={t("contact.form.messagePlaceholder")}
                                    className="w-full bg-[#2e2f2f] border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#6c8fff] focus:ring-1 focus:ring-[#6c8fff]/50 transition-all duration-200 resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="group/btn relative w-full flex items-center justify-center gap-2 bg-[#6c8fff] text-white font-semibold py-4 rounded-xl text-sm tracking-wide hover:opacity-90 transition-all duration-300 overflow-hidden"
                            >
                                <span className="relative z-10">{t("contact.form.button")}</span>
                                <span className="relative z-10 text-lg group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-[#6c8fff] to-[#8ba0ff] opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;