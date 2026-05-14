import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Download } from "lucide-react";

function Hero() {

    const { t } = useTranslation();

    return (
        <section className="min-h-[90vh] bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 flex items-center justify-center px-6 relative overflow-hidden">
            
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#7e2eff]/10 dark:bg-[#7e2eff]/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#a855f7]/10 dark:bg-[#a855f7]/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-[#7e2eff]/5 to-[#a855f7]/5 dark:from-[#7e2eff]/10 dark:to-[#a855f7]/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Side */}
                <div className="space-y-6">
                    
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7e2eff]/10 dark:bg-[#7e2eff]/20 border border-[#7e2eff]/30 w-fit">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7e2eff] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#7e2eff]"></span>
                        </span>
                        <p className="text-[#7e2eff] dark:text-[#a855f7] text-sm font-medium">
                            {t("hero.smallTitle")}
                        </p>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                        <span className="bg-gradient-to-r from-[#7e2eff] to-[#a855f7] bg-clip-text text-transparent">
                            {t("hero.name")}
                        </span>
                    </h1>

                    <h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 font-semibold">
                        {t("hero.job")}
                    </h2>

                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                        {t("hero.description")}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-4 flex-wrap">
                        <Link
                            to="/projects"
                            className="group relative overflow-hidden bg-gradient-to-r from-[#7e2eff] to-[#a855f7] hover:from-[#6a1fd9] hover:to-[#9645f7] transition-all duration-300 px-8 py-3 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transform"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {t("hero.projectsButton")}
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>

                        <Link
                            to="/contact"
                            className="group border-2 border-[#7e2eff] hover:bg-[#7e2eff] text-[#7e2eff] hover:text-white transition-all duration-300 px-8 py-3 rounded-xl font-semibold hover:scale-105 transform shadow-md hover:shadow-xl"
                        >
                            <span className="flex items-center gap-2">
                                {t("hero.contactButton")}
                                <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                            </span>
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-8 pt-8">
                        <div>
                            <p className="text-2xl font-bold text-[#7e2eff] dark:text-[#a855f7]">5+</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Years Experience</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-[#7e2eff] dark:text-[#a855f7]">20+</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Projects Completed</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-[#7e2eff] dark:text-[#a855f7]">10+</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Happy Clients</p>
                        </div>
                    </div>

                </div>

                {/* Right Side - Profile Image */}
                <div className="flex justify-center relative">
                    
                    {/* Animated border */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7e2eff] to-[#a855f7] animate-spin-slow opacity-75 blur-xl"></div>
                    
                    <div className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px] rounded-full bg-gradient-to-r from-[#7e2eff] to-[#a855f7] p-1 shadow-2xl">
                        
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 overflow-hidden flex items-center justify-center">
                            
                            <img
                                src="/images/image.png"
                                alt="Profile"
                                className="w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                            
                        </div>
                        
                    </div>

                    {/* Decorative circles */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#7e2eff]/20 rounded-full blur-2xl"></div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#a855f7]/20 rounded-full blur-2xl"></div>

                </div>

            </div>

        </section>
    )
}

export default Hero;