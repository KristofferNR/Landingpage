import pictureOne from "../assets/arkitektur.png"
import pictureTwo from "../assets/renovering.png"
import pictureThree from "../assets/ny-byggnation.png"
import homeIcon from "/public/home.svg"
import skissIcon from "/public/pencil-draw.svg"
import renoIcon from "/public/renovering.svg"
import "../style/Service.css"

export default function Service() {

    return (
        <section id="service-container">
            <div className="service service-wrapper-left">
                <img className="service-img" src={pictureOne}/>
                <div>
                    <h2>Arkitektur & Design</h2>
                    <p>Varje projekt börjar på ritbordet. Vi hjälper dig att förvandla idéer till byggbara ritningar och fotorealistiska 3D-modeller. Genom att optimera ljus, rymd och materialval i planeringsstadiet säkerställer vi ett slutresultat som matchar din vision perfekt.</p>
                </div>
            </div>
            <div className="service service-wrapper-right">
                <div>
                    <h2>Totalrenovering</h2>
                    <p>Vi tar helhetsansvaret för din renovering – från rivning till sista finishen. Som din enda kontaktperson samordnar vi alla hantverkare och ser till att projektet flyter på smidigt. Vi levererar hantverk i toppklass, oavsett om det gäller ett nytt kök eller en hel villa.</p>
                </div>
                <img className="service-img" src={pictureTwo}/>
            </div>
            <div className="service service-wrapper-left">
                <img className="service-img" src={pictureThree}/>
                <div>
                    <h2>Ny byggnation</h2>
                    <p>Ska du bygga nytt? Vi förverkligar arkitektritade hem med kompromisslöst fokus på hållbarhet och kvalitet. Från grundläggning till takläggning arbetar vi med marknadens bästa material för att skapa ett unikt hem som står pall i generationer.</p>
                </div>
            </div>
            <img src={skissIcon} className="floating-icon skiss"/>
            <img src={renoIcon} className="floating-icon reno"/>
            <img src={homeIcon} className="floating-icon home"/>
        </section>
    )
}