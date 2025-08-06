import React from 'react'

const WhatWeDo = ({ className }) => {
    return (
        <div className={`${className} min-h-screen bg-black flex flex-col justify-center items-center px-8 lg:px-16`}>
            <div className="max-w-6xl mx-auto text-center">
                <h1 className="text-6xl lg:text-8xl font-bold text-white mb-16 tracking-tight">
                    What We Do
                </h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Websites */}
                    <div className="group">
                        <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-8 rounded-2xl h-64 flex flex-col justify-center items-center transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Websites</h3>
                            <p className="text-blue-100 text-center text-sm">Modern, responsive websites that captivate and convert</p>
                        </div>
                    </div>

                    {/* Web Apps */}
                    <div className="group">
                        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-8 rounded-2xl h-64 flex flex-col justify-center items-center transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Web Apps</h3>
                            <p className="text-emerald-100 text-center text-sm">Powerful applications that support your business functions</p>
                        </div>
                    </div>

                    {/* Android Apps */}
                    <div className="group">
                        <div className="bg-gradient-to-br from-orange-600 to-red-700 p-8 rounded-2xl h-64 flex flex-col justify-center items-center transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Android Apps</h3>
                            <p className="text-orange-100 text-center text-sm">Native mobile solutions for the Android ecosystem</p>
                        </div>
                    </div>

                    {/* Database Systems */}
                    <div className="group">
                        <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-8 rounded-2xl h-64 flex flex-col justify-center items-center transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Database Systems</h3>
                            <p className="text-violet-100 text-center text-sm">Robust data management solutions for your business</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default WhatWeDo
