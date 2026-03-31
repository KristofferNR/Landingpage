import Header from './components/Header'
import Card from './components/Card';
import CardWrapper from './components/CardWrapper';
import Service from './components/Service';
import Form from './components/Form';
import Footer from './components/Footer';


import './App.css'

function App() {

  const cardContents = [
    {
      icon: "/discussion.svg",
      header: "Första mötet",
      text: "Vi sätter oss ner och diskuterar dina visioner, behov och budget för att skapa en gemensam målbild.",
    },
    {
      icon: "/pencil-draw.svg",
      header: "Skiss & Design",
      text: "Våra arkitekter tar fram detaljerade skisser och 3D-modeller så att du kan uppleva rummet innan vi bygger.",
    },
    {
      icon: "/home.svg",
      header: "Bygget",
      text: "Våra erfarna hantverkare tar över och förvandlar skissen till verklighet med högsta precision.",
    },
    
  ];

  return (
    <>
      <Header/>
      <CardWrapper>
        {cardContents.map((cardContent) => <Card cardContent={cardContent} />)}
      </CardWrapper>
      <Service/>
      <Form/>
      <Footer/>
    </>
  )
}

export default App
