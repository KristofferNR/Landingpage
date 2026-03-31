import CardInfo from "./CardInfo";
import "../style/Card.css"

export default function Card({ cardContent }) {

    return (
        <div className="card">
            <CardInfo icon={cardContent.icon} header={cardContent.header} text={cardContent.text}/>
        </div>
    )
}