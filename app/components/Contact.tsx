import { Github, Linkedin, Mail } from 'lucide-react'
import React from 'react'

const Contact = () => {
    return (
        <section id="contact" className="py-20 px-4 bg-slate-900/50">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-6 bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Let's Build Something Amazing
                </h2>
                <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
                <div className="flex justify-center gap-6 mb-12">
                    <a
                        href="https://github.com/SeunfunmiO"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-purple-900/30 rounded-full border border-purple-500/20 hover:border-purple-400/50 hover:scale-110 transition-all"
                    >
                        <Github className="w-6 h-6" />
                    </a>
                    <a
                        href="http://linkedin.com/in/cynthia-omisore"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-purple-900/30 rounded-full border border-purple-500/20 hover:border-purple-400/50 hover:scale-110 transition-all"
                    >
                        <Linkedin className="w-6 h-6" />
                    </a>
                    <a
                        href="mailto:contactseun.funmi1@gmail.com"
                        className="p-4 bg-purple-900/30 rounded-full border border-purple-500/20 hover:border-purple-400/50 hover:scale-110 transition-all"
                    >
                        <Mail className="w-6 h-6" />
                    </a>
                </div>
                <a
                    href="mailto:contactseun.funmi1@gmail.com"
                    className="inline-block px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:scale-105 transition-transform text-lg"
                >
                    Get In Touch
                </a>
            </div>
        </section>
    )
}

export default Contact