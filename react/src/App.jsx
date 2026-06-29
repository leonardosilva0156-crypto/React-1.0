import Card from "./components/card"
import Formulario from "./components/formulario"
import { useState } from "react"
import './index.css'



function App() {

 const [card, setCard] = useState([
  {
    id: 1,
    image: "",
    title: "Tênis Nike Air Max 270",
    description: "O Nike Air Max 270 é um tênis de corrida e estilo de vida que combina conforto e design moderno. Ele apresenta uma unidade Air Max de 270 graus na sola para amortecimento excepcional, além de um cabedal em malha respirável para manter os pés frescos. Com um visual elegante e uma variedade de cores, o Air Max 270 é perfeito para quem busca desempenho e estilo em um único tênis.",
    price: "R$ 599,99",
  },

  {
    id: 2,
    image: "",
    title: "Tênis Adidas Ultraboost",
    description: "O Adidas Ultraboost é um tênis de corrida de alto desempenho que oferece conforto e suporte excepcionais. Ele apresenta a tecnologia Boost na entressola, proporcionando uma resposta energética a cada passo. O cabedal em Primeknit se ajusta ao formato do pé, oferecendo uma sensação de segunda pele. Com um design moderno e uma variedade de cores, o Ultraboost é ideal para corredores que buscam desempenho e estilo.",
    price: "R$ 799,99",
  },

  {
    id: 3,
    image: "",
    title: "Tênis Puma RS-X",
    description: "O Puma RS-X é um tênis de estilo de vida que combina design retrô com tecnologia moderna. Ele apresenta a tecnologia Running System (RS) na entressola para amortecimento e conforto, além de um cabedal em malha respirável para manter os pés frescos. Com um visual ousado e uma variedade de cores, o RS-X é perfeito para quem busca um tênis que se destaque tanto no estilo quanto no conforto.",
    price: "R$ 499,99",
  },
  
 ])

 function adicionar(title, description, price, image){
  const novoCard = {
    id: card.length +1,
    title,
    description,
    price,
    image,
  }
  
  setCard([...card, novoCard])
 }
 
  
    return (
    
    <div>
      <h1 className="titulo">Sejam bem-vindos a loja de produtos e acessórios vite!</h1>
      <p className='confira'>confira nossos produtos!</p>

      <Formulario adicionar={adicionar} />

      <Card
        image=""
        title="Tênis Nike Air Max 270"
        description="O Nike Air Max 270 é um tênis de corrida e estilo de vida que combina conforto e design moderno. Ele apresenta uma unidade Air Max de 270 graus na sola para amortecimento excepcional, além de um cabedal em malha respirável para manter os pés frescos. Com um visual elegante e uma variedade de cores, o Air Max 270 é perfeito para quem busca desempenho e estilo em um único tênis."
        price="R$ 599,99"
      />

      <Card
        image=""
        title="Tênis Adidas Ultraboost"
        description="O Adidas Ultraboost é um tênis de corrida de alto desempenho que oferece conforto e suporte excepcionais. Ele apresenta a tecnologia Boost na entressola, proporcionando uma resposta energética a cada passo. O cabedal em Primeknit se ajusta ao formato do pé, oferecendo uma sensação de segunda pele. Com um design moderno e uma variedade de cores, o Ultraboost é ideal para corredores que buscam desempenho e estilo."
        price="R$ 799,99"
      />

      <Card
        image=""
        title="Tênis Puma RS-X"
        description="O Puma RS-X é um tênis de estilo de vida que combina design retrô com tecnologia moderna. Ele apresenta a tecnologia Running System (RS) na entressola para amortecimento e conforto, além de um cabedal em malha respirável para manter os pés frescos. Com um visual ousado e uma variedade de cores, o RS-X é perfeito para quem busca um tênis que se destaque tanto no estilo quanto no conforto."
        price="R$ 499,99"
      />
    </div>
  );
}

export default App
