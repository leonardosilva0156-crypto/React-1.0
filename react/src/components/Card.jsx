function Card(props){
    
    return(
        <div className="produto">

            <h2 className="produto-titulo">{props.title}</h2>
            <p className="descricao">{props.description}</p>
            <p className="preco">{props.price}</p>
            <button className="btn">Comprar</button>
        </div>
    )
}

export default Card;