import React from 'react'

const Project = () => {
    const projects = [
        {
            title: "Urbangraphtees E-commerce",
            description: "Full-stack e-commerce platform with shopping cart, user authentication, and payment integration",
            tech: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
            type: "Full Stack"
        },
        {
            title: "Banking Application",
            description: "Secure banking app with transaction management, account overview, and real-time balance updates",
            tech: ["JavaScript", "REST API", "Local Storage"],
            type: "Frontend"
        },
        {
            title: "Period Tracking App",
            description: "Collaborative health tracking application with calendar integration and personalized insights",
            tech: ["React", "Vite", "Tailwind CSS"],
            type: "Team Project"
        },
        {
            title: "Medium Clone",
            description: "Pixel-perfect recreation of Medium's interface with article reading and writing features",
            tech: ["React", "Next.js", "TypeScript"],
            type: "Clone"
        },
        {
            title: "Mixlr Clone",
            description: "Audio streaming platform clone with live broadcasting capabilities",
            tech: ["React", "Web Audio API", "WebRTC"],
            type: "Clone"
        },
        {
            title: "Printivo Clone",
            description: "Print-on-demand service interface with product customization features",
            tech: ["React", "TypeScript", "Tailwind CSS"],
            type: "Clone"
        }
    ];


    return (
        <section id="projects" className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-12 text-center bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Featured Projects
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-linear-to-br from-purple-900/30 to-slate-900/30 rounded-lg border border-purple-500/20 overflow-hidden hover:border-purple-400/50 transition-all hover:scale-105 group"
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <span className="text-xs px-3 py-1 bg-purple-600/30 rounded-full text-purple-300 border border-purple-500/30">
                                        {project.type}
                                    </span>
                                </div>
                                <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech, idx) => (
                                        <span
                                            key={idx}
                                            className="text-xs px-2 py-1 bg-slate-800 rounded text-purple-300 border border-purple-500/20"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>


    )
}

export default Project