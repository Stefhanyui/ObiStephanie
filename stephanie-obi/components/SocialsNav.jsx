import { Home } from "lucide-react"
import {
    FaLinkedin,
    FaBehance,
} from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"

import "../styles/SocialsNav.scss"

export default function SocialsNav() {
    return (
        <header className="socials-nav">
            <a href="/">
                <Home />
            </a>

            <nav>
                <ul>
                    <li>
                        <a href="https://www.linkedin.com/in/stephanieobiuxdesigns">
                            <FaLinkedin />
                        </a>
                    </li>
                    <li>
                        <a href="https://www.behance.net/stephanieobi">
                            <FaBehance />
                        </a>
                    </li>
                    <li>
                        <a href="https://x.com/1Stephanieobi">
                            <FaXTwitter />
                        </a>
                    </li>
                </ul>
            </nav>

            <a href="tel:+234 803 303 1700" className="call-button">Book a call</a>
        </header>
    )
}