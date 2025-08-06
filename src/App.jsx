import React from 'react'
import LogoContainer from "./components/LogoContainer.jsx";
import Hero from "./components/Hero.jsx";
import WhatWeDo from "./components/WhatWeDo.jsx";

const App = () => {
    return (
        <div >
            <div className='h-screen w-full fixed top-0 z-20'>
                <LogoContainer />
            </div>
            <Hero/>
            <WhatWeDo/>
        </div>
    )
}
export default App
