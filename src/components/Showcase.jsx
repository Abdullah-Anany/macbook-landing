import { useGSAP } from '@gsap/react';
import React from 'react'
import { useMediaQuery } from 'react-responsive'
import gsap from 'gsap';

const Showcase = () => {

    const isTablet = useMediaQuery({
        query: "(max-width: 1024px)"
    });

    useGSAP(() => {

        if (isTablet) return;

        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#showcase',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
                pin: true,
            }
        });

        timeline
            .to('.mask img', {
                transform: 'scale(1.1',
                ease: 'power1.in'
            })
            .to('.content', {
                opacity: 1,
                y: 0,
                ease: 'power1.in'
            });
    }, [isTablet])

    return (
        <section id="showcase">
            <div className="media">
                <video src="/assets/videos/game.mp4" loop muted autoPlay playsInline />
                <div className="mask">
                    <img src='/assets/mask-logo.svg' />
                </div>
            </div>

            <div className="content">
                <div className="wrapper">
                    <div className='lg:max-w-md'>
                        <h2>Rocket Chip</h2>

                        <div className="space-y-5 mt-7 pe-10">
                            <p>Introducting {""}
                                <span className='text-white'>
                                    M4, the next generation of Apple Silicon
                                </span>
                                . M4 Powers
                            </p>

                            <p>
                                It drives apple intelligence on iPad Pro, so you can write, create and accomplish more with ease.
                            </p>
                            <p>
                                A brand-new display engine delivering breathtaking precision, color accuracy and GPU with hardware accelerated ray tracing.
                            </p>
                            <p className='text-primary'>
                                Learn more about Apple Intelligence
                            </p>
                        </div>
                    </div>
                    <div className='max-w-3xs space-y-14'>
                        <div className='space-y-2'>
                            <p>Up to</p>
                            <h3>4x faster</h3>
                            <p>Pro rendering performance than M2</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Showcase