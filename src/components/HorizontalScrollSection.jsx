import React, {useEffect, useRef} from 'react'
import WhatWeDo from "./WhatWeDo.jsx";
import HowWeDo from "./HowWeDo.jsx";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

const HorizontalScrollSection = () => {
    const sectionRef = useRef(null);
    const triggerRef = useRef(null);

    useEffect(() => {
        if (!sectionRef.current || !triggerRef.current) return;

        const sections = sectionRef.current.children;
        const numSections = sections.length;

        const translateDistance = -(numSections - 1) * 100;

        const pin = gsap.fromTo(sectionRef.current, {
            x: 0
        }, {
            x: `${translateDistance}vw`,
            ease: 'none',
            scrollTrigger: {
                trigger: triggerRef.current,
                start: 'top top',
                end: () => `+=${(numSections - 1) * window.innerWidth}`,
                scrub: 1,
                pin: triggerRef.current,
                anticipatePin: 1,
                // Add snap functionality
                snap: {
                    snapTo: 1 / (numSections - 1), // Creates snap points at 0, 0.5, 1 for 2 sections
                    duration: {min: 0.2, max: 0.6},
                    ease: "none"
                }
            }
        });

        return () => {
            pin.kill();
        };
    }, []);

    return (
        <section className='h-[300vh] relative'>
            <div ref={triggerRef} className='h-screen overflow-hidden'>
                <div
                    ref={sectionRef}
                    className="flex h-screen w-[200vw]" // 2 sections = 200vw
                >
                    <WhatWeDo className='w-screen h-screen flex-shrink-0' />
                    <HowWeDo className='w-screen h-screen flex-shrink-0' />
                </div>
            </div>
        </section>
    );
};

export default HorizontalScrollSection