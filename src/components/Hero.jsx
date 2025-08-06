import React, {useEffect, useRef} from 'react'
import SynapseNetwork from "./SynapseNetwork.jsx";
import {Canvas} from "@react-three/fiber";


const Hero = () => {

    return (
        <section className="hero-section h-screen">
            {/* Background Canvas */}

            <div className=" relative z-10 flex items-center justify-start h-full px-8">
                <div className="max-w-2xl">
                    <h1 className="text-6xl lg:text-8xl font-bold mb-6 tracking-tight">
                        Synapt
                        <span className="text-blue-400">Inc</span>
                    </h1>
                    <p className="text-xl lg:text-2xl text-gray-300 font-light leading-relaxed">
                        Creating Software Solutions to streamline business function
                    </p>
                </div>
            </div>

            <div className="absolute inset-0 z-0">
                <Canvas
                    camera={{ position: [0, 0, 8], fov: 75 }}
                    className="w-full h-full"
                >
                    <SynapseNetwork />
                    <ambientLight intensity={0.2} />
                </Canvas>
            </div>

        </section>

    );
};

export default Hero;
