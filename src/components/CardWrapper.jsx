import "../style/CardWrapper.css"

export default function CardWrapper({children}) {

    return (
        
        <div className="card-container">
            <div id="card-header">
                <h1 >Vår process</h1>
                <p>Från den första penndraget till den sista spiken – vi guidar dig genom hela byggresan. Med ett fokus på arkitektonisk precision och totalentreprenad ser vi till att vägen till ditt drömprojekt är lika strukturerad som resultatet är hållbart. Vi kombinerar designens kreativitet med byggets hantverksskicklighet för att skapa hem som håller i generationer.</p>
            </div>
            <div className="card-wrapper">
            {children}
            </div>
            <p className="floating-text scale">SCALE 1:20 @ A3</p>
            <p className="floating-text dim">DIM: 2400mm x 1200mm</p>
        </div>
    )
}