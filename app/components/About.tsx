import { Code, ExternalLink, Layers, Palette } from 'lucide-react'
import React from 'react'

const About = () => {
  return (
      <section id="about" className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-center bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  About Me
              </h2>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                      <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                          I'm a passionate full stack developer who transforms complex problems into simple,
                          beautiful, and intuitive interfaces. With a strong foundation in both frontend and
                          backend technologies, I bring ideas to life through clean, efficient code.
                      </p>
                      <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                          My journey in web development has equipped me with a diverse skill set spanning
                          modern frameworks and tools. From building responsive user interfaces to architecting
                          robust backend systems, I thrive on creating seamless digital experiences.
                      </p>
                      <p className="text-lg text-gray-300 leading-relaxed">
                          Whether it's cloning complex platforms to sharpen my skills or developing original
                          applications from scratch, I'm constantly pushing the boundaries of what's possible
                          with web technologies.
                      </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <div className="bg-linear-to-br from-purple-900/50 to-pink-900/50 p-6 rounded-lg border border-purple-500/20 hover:scale-105 transition-transform">
                          <Code className="w-12 h-12 text-purple-400 mb-4" />
                          <h3 className="font-bold text-xl mb-2">Clean Code</h3>
                          <p className="text-gray-400 text-sm">Writing maintainable, scalable solutions</p>
                      </div>
                      <div className="bg-linear-to-br from-pink-900/50 to-purple-900/50 p-6 rounded-lg border border-purple-500/20 hover:scale-105 transition-transform">
                          <Palette className="w-12 h-12 text-pink-400 mb-4" />
                          <h3 className="font-bold text-xl mb-2">Modern Design</h3>
                          <p className="text-gray-400 text-sm">Pixel-perfect, responsive interfaces</p>
                      </div>
                      <div className="bg-linear-to-br from-purple-900/50 to-slate-900/50 p-6 rounded-lg border border-purple-500/20 hover:scale-105 transition-transform">
                          <Layers className="w-12 h-12 text-purple-400 mb-4" />
                          <h3 className="font-bold text-xl mb-2">Full Stack</h3>
                          <p className="text-gray-400 text-sm">End-to-end development expertise</p>
                      </div>
                      <div className="bg-linear-to-br from-slate-900/50 to-pink-900/50 p-6 rounded-lg border border-purple-500/20 hover:scale-105 transition-transform">
                          <ExternalLink className="w-12 h-12 text-pink-400 mb-4" />
                          <h3 className="font-bold text-xl mb-2">Performance</h3>
                          <p className="text-gray-400 text-sm">Optimized for speed and efficiency</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>
  )
}

export default About