import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import projects from "../data/projects";

function ProjectDetails() {

    const { id } = useParams();

    const { t, i18n } = useTranslation();

    const project = projects.find(
        project => project.id === parseInt(id)
    );

    // Not Found
    if (!project) {
        return (
            <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">

                <div className="text-center">

                    <div className="text-8xl mb-4">🚫</div>

                    <h1 className="text-5xl font-black">
                        {t("projectDetails.notFoundTitle")}
                    </h1>

                    <p className="text-gray-400 mt-5 max-w-md">
                        {t("projectDetails.notFoundDescription")}
                    </p>

                    <Link
                        to="/projects"
                        className="
                            inline-flex
                            items-center
                            gap-2
                            mt-8
                            px-7
                            py-3
                            rounded-full
                            bg-gradient-to-r
                            from-cyan-500
                            to-blue-600
                            hover:scale-105
                            transition-all
                            duration-300
                            font-semibold
                        "
                    >
                        ← {t("projectDetails.backButton")}
                    </Link>

                </div>

            </section>
        );
    }

    return (
        <section className="relative bg-black text-white min-h-screen overflow-hidden">

            {/* Background Blur */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full"></div>

            <div className="relative max-w-7xl mx-auto px-6 py-20">

                {/* Top */}
                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Image */}
                    <div
                        className="
                            relative
                            group
                            overflow-hidden
                            rounded-3xl
                            border
                            border-white/10
                            bg-white/5
                            backdrop-blur-xl
                            transition
                        "
                    >

                        <img
                            src={project.image}
                            alt={project.title[i18n.language]}
                            className="
                               w-[300px] h-[300px] md:w-[360px] md:h-[360px]
                              
                                group-hover:scale-105
                                transition
                                duration-700
                            "
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                    </div>

                    {/* Content */}
                    <div>

                        <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                            {t("projectDetails.smallTitle")}
                        </p>

                        <h1 className="text-5xl lg:text-6xl font-black leading-tight">
                            {project.title[i18n.language]}
                        </h1>

                        <p className="text-gray-400 leading-8 mt-8 text-lg">
                            {project.description[i18n.language]}
                        </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-4 mt-10">

                            {project.technologies.map((tech, index) => (
                                <span
                                    key={index}
                                    className="
                                        px-5
                                        py-2
                                        rounded-full
                                        bg-white/5
                                        border
                                        border-white/10
                                        backdrop-blur-lg
                                        text-sm
                                        hover:border-cyan-400
                                        hover:text-cyan-400
                                        transition-all
                                        duration-300
                                    "
                                >
                                    {tech}
                                </span>
                            ))}

                        </div>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-5 mt-12">

                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    px-8
                                    py-4
                                    rounded-2xl
                                    bg-gradient-to-r
                                    from-cyan-500
                                    to-blue-600
                                    hover:scale-105
                                    transition-all
                                    duration-300
                                    font-semibold
                                    shadow-2xl
                                    shadow-cyan-500/20
                                "
                            >
                                🚀 {t("projectDetails.liveDemo")}
                            </a>

                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    px-8
                                    py-4
                                    rounded-2xl
                                    border
                                    border-white/10
                                    bg-white/5
                                    backdrop-blur-xl
                                    hover:border-cyan-400
                                    hover:text-cyan-400
                                    transition-all
                                    duration-300
                                    font-semibold
                                "
                            >
                                💻 GitHub
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ProjectDetails;