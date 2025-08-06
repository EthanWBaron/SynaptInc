import React from 'react'
import LogoContainer from "./components/LogoContainer.jsx";
import Hero from "./components/Hero.jsx";
import WhatWeDo from "./components/WhatWeDo.jsx";
import HorizontalScrollSection from "./components/HorizontalScrollSection.jsx";

const App = () => {
    return (
        <div >
            <div className='h-screen w-full fixed top-0 z-20'>
                <LogoContainer />
            </div>
            <Hero/>
            <HorizontalScrollSection/>
        </div>
    )
}
export default App
