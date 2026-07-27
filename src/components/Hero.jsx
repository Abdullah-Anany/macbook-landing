import React, { useEffect, useRef } from 'react'


const Hero = () => {
    const videoRef = useRef();

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 2;
        }
    }, [])

    return (
        <section id="hero">
            <div>
                <h1>MacBook Pro</h1>
                <img src="/assets/title.png" alt="title" />
            </div>

            <video ref={videoRef} src="/assets/videos/hero.mp4" autoPlay muted playsInline />

            <button>
                Buy
            </button>

            <p>From $1599 to $159/mo for 10 months</p>
        </section>
    )
}

export default Hero