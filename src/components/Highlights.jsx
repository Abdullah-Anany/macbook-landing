import React from 'react'
import useMediaQuery from 'react-responsive'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Highlights = () => {

    const isMobile = useMediaQuery({
        query: "(max-width: 1024px)"
    });

    useGSAP(() => {
        if (!isMobile) {
            gsap.to(['.left-column', '.right-column'], {
                scrollTrigger: {
                    trigger: '#highlights',
                    start: isMobile ? 'bottom bottom' : 'top top',
                },
                y: 0,
                opacity: 1,
                stagger: 0.5,
                duration: 1,
                ease: 'power1.inOut'
            });
        }
    })

    return (
        <section id="highlights">
            <h2>There's never been a better time to upgrade.</h2>
            <h3>Here's what you get with a new MacBook Pro.</h3>

            <div className='masonry'>
                <div className="left-column">
                    <div>
                        <img src="/assets/laptop.png" alt="laptop" />
                        <p>
                            Fly through demanding tasks up to 9.8x faster.
                        </p>
                    </div>
                    <div>
                        <img src="/assets/sun.png" alt="sun" />
                        <p>
                            Stunning <br /> Liquid HDR <br /> Display.
                        </p>
                    </div>
                </div>

                <div className="right-column">
                    <div className='apple-gradient'>
                        <img src="/assets/ai.png" alt="ai" />
                        <p>
                            Built for <br /> Apple Intelligence.
                        </p>
                    </div>
                    <div>
                        <img src="/assets/battery.png" alt="battery" />
                        <p>
                            Up to
                            <span className='green-gradient'>{' '}14 hours more{' '}</span>
                            of Battery life
                            <span className='text-dark-100'>{' '} (Up to 24 hours total). </span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Highlights