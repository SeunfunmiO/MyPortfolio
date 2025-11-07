import React from 'react'

const Skill = () => {
    const skills = [
        { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Redux Toolkit", "Vite"] },
        { category: "Styling", items: ["Tailwind CSS", "Bootstrap", "Responsive Design"] },
        { category: "Backend", items: ["Node.js", "Express", "MongoDB", "GraphQL"] },
        { category: "Tools & Others", items: ["Git", "REST APIs", "MERN Stack", "Agile Development"] }
    ];

    return (
        <section id="skills" className="py-20 px-4 bg-slate-900/50">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-12 text-center bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Technical Skills
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skillSet, index) => (
                        <div
                            key={index}
                            className="bg-linear-to-br from-purple-900/30 to-slate-900/30 p-6 rounded-lg border border-purple-500/20 hover:border-purple-400/50 transition-all hover:scale-105"
                        >
                            <h3 className="text-xl font-bold mb-4 text-purple-400">{skillSet.category}</h3>
                            <div className="space-y-2">
                                {skillSet.items.map((skill, idx) => (
                                    <div key={idx} className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                                        <span className="text-gray-300">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

    )
}

export default Skill