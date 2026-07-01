import React, { useState } from "react";


function Formulario({adicionar}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    
    
    return(
        <div className="formulario">
            <h1>Adicionar Produto</h1>
            <form>
                <input className="valor" type="text" placeholder="Título do produto" value={title} onChange={(e) => setTitle(e.target.value)} />
                <input className="valor" type="text" placeholder="Descrição do produto" value={description} onChange={(e) => setDescription(e.target.value)} />
                <input className="valor" type="text" placeholder="Preço do produto" value={price} onChange={(e) => setPrice(e.target.value)} />
                <button  className="bnt" type="submit" onClick={(e) => {

                    if(title.trim() === "" || description.trim() === "" || price.trim() === "") {
                        alert("Por favor, preencha todos os campos.");
                        return;
                    }
                    
                    e.preventDefault();        
                    adicionar(title, description, price);
                    setTitle("");
                    setDescription("");
                    setPrice("");
                    console.log(title, description, price);
                    
                }}>
                    Adicionar Produto
                </button>
            </form>
        </div>
    )
}

export default Formulario;