export default function CardInfo({ text, header, icon}) {

    return (
        <>
            <img src={icon}/>
            <h2>{header}</h2>
            <p>{text}</p>
        </>
    )
}