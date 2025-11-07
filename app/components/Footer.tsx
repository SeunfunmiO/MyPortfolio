import React from 'react'

const Footer = () => {
    return (
        <footer className="py-8 border-t border-purple-500/20">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <p className="text-gray-400">
                    © {new Date().getFullYear()} Cynthia Oluwaseunfunmi Omisore. Crafted with passion and code.
                </p>
            </div>
        </footer>
    )
}

export default Footer