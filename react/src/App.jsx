import Card from "./components/card"
import Formulario from "./components/formulario"
import { useState } from "react"
import { useEffect } from "react"
import './index.css'


function App() {

  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    
    setTimeout(() => {
      
      alert("Carregando produtos...")
      
      setProdutos([
        {
          id: 1,
          title: "Tênis Nike Air Max",
          description: "O Tênis Nike Air Max é um clássico da marca, conhecido por seu conforto e estilo. Com design moderno e tecnologia de amortecimento, é perfeito para quem busca desempenho e elegância.",
          price: "R$ 499,99",
        },
        {
          id: 2,
          title: "Camiseta Adidas Originals",
          description: "A Camiseta Adidas Originals é uma peça versátil e estilosa, ideal para o dia a dia. Feita com materiais de alta qualidade, oferece conforto e durabilidade, além de um visual moderno.",
          price: "R$ 149,99",
        },
        {
          id: 3,
          title: "Relógio Casio G-Shock",
          description: "O Relógio Casio G-Shock é resistente a impactos e à água, tornando-o perfeito para aventuras ao ar livre. Com design robusto e funcionalidades avançadas, é ideal para quem busca durabilidade e estilo.",
          price: "R$ 299,99",
        },
      ])
    }, 1000)
  
    
  }, [])

  function adicionar(title, description, price) {
    const novoProduto = {
      id: produtos.length + 1,
      title,
      description,
      price,
    }
    setProdutos([...produtos, novoProduto])
  }

  return (
    
    <div>
      <h1 className="titulo">Sejam bem-vindos a loja de produtos e acessórios vite!</h1>
      <h2 className='confira'>confira nossos produtos:</h2>

     {produtos.map((produto) => (
        <Card
          key={produto.title}
          title={produto.title}
          description={produto.description}
          price={produto.price}
        />
      ))}
          <Formulario adicionar={adicionar} />

    </div>
  );
}

export default App
