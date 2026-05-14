// Header.jsx
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import {
    Home,
    FolderKanban,
    Mail,
    Menu,
    X,
    Moon,
    Sun
} from "lucide-react";

import LanguageSelect from "./LanguageSelect";

function Header() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("theme");
        return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    });

    const { t } = useTranslation();
    const location = useLocation();

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    const isActive = (path) => location.pathname === path;

    return (
        <header className="sticky top-0 z-50 transition-all duration-300 shadow-md bg-white dark:bg-[#7e2eff] border-b border-gray-200 dark:border-[#6a1fd9]">

            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-16 py-4">

                <Link to="/">
                <h2 className="text-3xl font-bold cursor-pointer transition-all duration-300 hover:scale-105">
    <span className="bg-gradient-to-r from-[#7e2eff] to-[#a855f7] dark:from-white dark:to-white bg-clip-text text-transparent animate-pulse">
        {t("header.logo1")}
    </span>
    <span className="text-[#7e2eff] dark:text-white ml-2 hover:text-[#a855f7] dark:hover:text-gray-300 transition-colors duration-300">
        {t("header.logo2")}
    </span>
</h2>
                </Link>

                <nav className="hidden md:flex items-center gap-8">

                    <Link
                        to="/"
                        className={`relative flex items-center gap-2 text-lg font-medium transition-all duration-300 pb-1 group ${isActive("/")
                            ? "text-[#7e2eff] dark:text-white"
                            : "text-gray-700 dark:text-white/80 hover:text-[#7e2eff] dark:hover:text-white"
                            }`}
                    >
                        <Home size={20} />
                        {t("header.home")}
                        <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#7e2eff] dark:bg-white transition-transform duration-300 scale-x-0 group-hover:scale-x-100 ${isActive("/") ? "scale-x-100" : ""
                            }`}></span>
                    </Link>

                    <Link
                        to="/projects"
                        className={`relative flex items-center gap-2 text-lg font-medium transition-all duration-300 pb-1 group ${isActive("/projects")
                            ? "text-[#7e2eff] dark:text-white"
                            : "text-gray-700 dark:text-white/80 hover:text-[#7e2eff] dark:hover:text-white"
                            }`}
                    >
                        <FolderKanban size={20} />
                        {t("header.projects")}
                        <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#7e2eff] dark:bg-white transition-transform duration-300 scale-x-0 group-hover:scale-x-100 ${isActive("/projects") ? "scale-x-100" : ""
                            }`}></span>
                    </Link>

                    <Link
                        to="/contact"
                        className={`relative flex items-center gap-2 text-lg font-medium transition-all duration-300 pb-1 group ${isActive("/contact")
                            ? "text-[#7e2eff] dark:text-white"
                            : "text-gray-700 dark:text-white/80 hover:text-[#7e2eff] dark:hover:text-white"
                            }`}
                    >
                        <Mail size={20} />
                        {t("header.contact")}
                        <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#7e2eff] dark:bg-white transition-transform duration-300 scale-x-0 group-hover:scale-x-100 ${isActive("/contact") ? "scale-x-100" : ""
                            }`}></span>
                    </Link>

                    <LanguageSelect />

                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-12 bg-gray-100 dark:bg-white/10"
                    >
                        {darkMode ? (
                            <Sun size={20} className="text-yellow-400" />
                        ) : (
                            <Moon size={20} className="text-[#7e2eff]" />
                        )}
                    </button>

                </nav>

                <div className="flex items-center gap-3 md:hidden">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-full transition-all duration-300 hover:scale-110 bg-gray-100 dark:bg-white/10"
                    >
                        {darkMode ? (
                            <Sun size={20} className="text-yellow-400" />
                        ) : (
                            <Moon size={20} className="text-[#7e2eff]" />
                        )}
                    </button>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="transition-transform duration-300 hover:scale-110"
                    >
                        {menuOpen
                            ? <X size={28} className="text-gray-700 dark:text-white" />
                            : <Menu size={28} className="text-gray-700 dark:text-white" />
                        }
                    </button>
                </div>

            </div>

            {menuOpen && (
                <nav className="md:hidden flex flex-col gap-4 px-6 py-5 border-t bg-white dark:bg-[#6a1fd9] border-gray-200 dark:border-[#5a1ac9]">

                    <Link
                        to="/"
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 text-lg transition-all duration-300 py-2 px-3 rounded-lg ${isActive("/")
                            ? "bg-[#7e2eff]/10 dark:bg-white/20 text-[#7e2eff] dark:text-white font-semibold"
                            : "text-gray-700 dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/10 hover:translate-x-2"
                            }`}
                    >
                        <Home size={20} />
                        {t("header.home")}
                    </Link>

                    <Link
                        to="/projects"
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 text-lg transition-all duration-300 py-2 px-3 rounded-lg ${isActive("/projects")
                            ? "bg-[#7e2eff]/10 dark:bg-white/20 text-[#7e2eff] dark:text-white font-semibold"
                            : "text-gray-700 dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/10 hover:translate-x-2"
                            }`}
                    >
                        <FolderKanban size={20} />
                        {t("header.projects")}
                    </Link>

                    <Link
                        to="/contact"
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 text-lg transition-all duration-300 py-2 px-3 rounded-lg ${isActive("/contact")
                            ? "bg-[#7e2eff]/10 dark:bg-white/20 text-[#7e2eff] dark:text-white font-semibold"
                            : "text-gray-700 dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/10 hover:translate-x-2"
                            }`}
                    >
                        <Mail size={20} />
                        {t("header.contact")}
                    </Link>

                    <div className="pt-2 px-3">
                        <LanguageSelect />
                    </div>

                </nav>
            )}

        </header>
    )
}

export default Header;