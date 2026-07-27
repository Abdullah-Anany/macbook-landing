import React from 'react'
import { navLinks } from '../constants';

const Navbar = () => {
    return (
        <header>
            <nav>
                <img src="/assets/logo.svg" alt="apple" />

                <ul>
                    {
                        navLinks.map((link) => (
                            <li key={link.label}>
                                <a href={link.label}>{link.label}</a>
                            </li>
                        ))}
                </ul>

                <div className="flex-center gap-3 ">
                    <button>
                        <img src="/assets/search.svg" alt="search" />
                    </button>

                    <button>
                        <img src="/assets/cart.svg" alt="bag" />
                    </button>

                </div>
            </nav>
        </header>
    )
}

export default Navbar