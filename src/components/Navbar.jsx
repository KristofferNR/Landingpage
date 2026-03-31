import nerothLogo from "../assets/neroth-logo.svg"

import "../style/Navbar.css"

export default function Navbar() {

    return (
        <>
            <nav id="navbar">
                <div id="nav-logo">
                    <img src={nerothLogo}/>
                </div>
                <div id="navigation">
                    <a>Hem</a>
                    <a>Tjänster</a>
                    <a>Om oss</a>
                    <a>Kontakt</a>
                </div>
            </nav>
        </>
    )
}