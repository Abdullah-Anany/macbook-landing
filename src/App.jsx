import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import { ScrollTrigger, SplitText } from 'gsap/all'
import gsap from 'gsap'
import Showcase from './components/Showcase'
import Features from './components/Features'
import Highlights from './components/Highlights'

gsap.registerPlugin(ScrollTrigger);

const App = () => {
    return (

        <div>
            <Navbar />
            <Hero />
            <ProductViewer />
            <Showcase />
            <Features />
            <Highlights />
        </div>

    )
}

export default App