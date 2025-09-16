"use client"
import React, { useState } from "react";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navbarTabs = [
        {
            name: "Home",
            link: "#"
        },
        {
            name: "Features",
            link: "#"
        },
        {
            name: "Pricing",
            link: "#"
        },
        {
            name: "Contact",
            link: "#"
        },{
          name:"Shop",
          link:"#"
        }
    ]

    return (
        <nav className="w-full bg-white border-b border-gray-200 background-blur sticky top-0 z-50 backdrop-blur-2xl">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
                {/* Logo */}
                <div className="flex items-center">
                    <span className="text-2xl font-bold text-green-950">Livio</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8">
                    {navbarTabs.map((tab, index) => (
                        <a href={tab.link} key={index} className="text-gray-700 hover:text-green-950 font-medium transition-colors">
                            {tab.name}
                        </a>
                    ))}
                </div>

                {/* Desktop Button */}
                <div className="hidden md:block">
                    <button className="bg-green-950 text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-green-900 transition-colors">
                        Get Started
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button 
                    className="md:hidden p-2 text-gray-700 hover:text-green-950"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {!isMenuOpen ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-gray-200">
                    <div className="px-4 py-4 space-y-3">
                        {navbarTabs.map((tab, index) => (
                            <a
                                key={index}
                                href={tab.link}
                                className="block text-gray-700 hover:text-green-950 font-medium transition-colors"
                            >
                                {tab.name}
                            </a>
                        ))}
                        <button className="w-full bg-green-950 text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-green-900 transition-colors">
                            Get Started
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}