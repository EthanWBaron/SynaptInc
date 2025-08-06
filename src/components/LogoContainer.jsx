import React from 'react'
import {Canvas} from "@react-three/fiber";
import {Logo} from "./Logo.jsx";
import {Environment} from "@react-three/drei";
import {gsap} from 'gsap';
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LogoContainer = () => {
    return (
        <Canvas
            camera={{ position: [0, 0, 3] }}
            className="w-full h-full"
        >
            <Environment preset='city' />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <Logo
                scale={15}
                rotation={[1.5, 0, 0.5]}
                position={[0.5, -1, 0]}
            />
        </Canvas>
    )
}
export default LogoContainer
