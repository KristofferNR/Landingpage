
import Navbar from "./Navbar";

import "../style/Header.css";

export default function Header() {

    return (
        <header>
            <div id="header">
                <Navbar />
                <div id="header-txt">
                    <h1>Låt inte dina höga visioner stoppa dig.</h1>
                    <p>Vi är totalentreprenören som tar hand om hela din renovering. Från första designskiss till färdigt byggprojekt. Få en kostnadsfri offert inom 24h</p>
                </div>
                <button id="header-btn">Boka möte</button>
            </div>
        </header>
    )

}