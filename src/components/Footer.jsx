// Footer.jsx with react-icons
import { Link } from "react-router-dom";
import { HiHome, HiFolderOpen, HiMail } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from "react-icons/fa";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white dark:bg-[#7e2eff] border-t border-gray-200 dark:border-[#6a1fd9] mt-auto">
            <div className="max-w-7xl mx-auto px-6 md:px-16 py-10">
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8">
                    
                    <div>
                        <Link to="/">
                            <h2 className="text-2xl font-bold text-[#7e2eff] dark:text-white mb-3">
                                MyPortfolio
                            </h2>
                        </Link>
                        <p className="text-gray-600 dark:text-white/80 text-sm">
                            Creating amazing web experiences.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="flex items-center gap-2 text-gray-600 dark:text-white/80 hover:text-[#7e2eff] dark:hover:text-white transition">
                                    <HiHome size={18} /> Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/projects" className="flex items-center gap-2 text-gray-600 dark:text-white/80 hover:text-[#7e2eff] dark:hover:text-white transition">
                                    <HiFolderOpen size={18} /> Projects
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="flex items-center gap-2 text-gray-600 dark:text-white/80 hover:text-[#7e2eff] dark:hover:text-white transition">
                                    <HiMail size={18} /> Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                            Follow Us
                        </h3>
                        <div className="flex gap-3">
                            <a href="https://github.com" className="p-2 rounded-full bg-gray-100 dark:bg-white/20 text-gray-700 dark:text-white hover:bg-[#7e2eff] hover:text-white transition inline-flex">
                                <FaGithub size={18} />
                            </a>
                            <a href="https://linkedin.com" className="p-2 rounded-full bg-gray-100 dark:bg-white/20 text-gray-700 dark:text-white hover:bg-[#7e2eff] hover:text-white transition inline-flex">
                                <FaLinkedin size={18} />
                            </a>
                            <a href="https://twitter.com" className="p-2 rounded-full bg-gray-100 dark:bg-white/20 text-gray-700 dark:text-white hover:bg-[#7e2eff] hover:text-white transition inline-flex">
                                <FaTwitter size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                            Contact
                        </h3>
                        <p className="text-gray-600 dark:text-white/80 text-sm">info@example.com</p>
                        <p className="text-gray-600 dark:text-white/80 text-sm">Samarqand, Uzbekistan</p>
                    </div>

                </div>

                <div className="border-t border-gray-200 dark:border-[#6a1fd9] pt-6 text-center text-gray-500 dark:text-white/70">
                    <p className="flex items-center justify-center gap-1">
                        © {currentYear} MyPortfolio. All rights reserved.
                    </p>
                    <p className="flex items-center justify-center gap-1 mt-2">
                        Made with <FaHeart className="text-red-500" /> React & Tailwind
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;