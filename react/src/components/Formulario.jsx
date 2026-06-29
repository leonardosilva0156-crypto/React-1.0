function Formulario({adicionar}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    
    return(
        <div className="formulario">
            <h1>Adicionar Produto</h1>
            <form>
                <input type="text" placeholder="Título do produto" value={title} onChange={(e) => setTitle(e.target.value)} />
                <input type="text" placeholder="Descrição do produto" value={description} onChange={(e) => setDescription(e.target.value)} />
                <input type="text" placeholder="Preço do produto" value={price} onChange={(e) => setPrice(e.target.value)} />
                <input type="text" placeholder="URL da imagem" value={image} onChange={(e) => setImage(e.target.value)} />
                <button  type="submit" onClick={(e) => {
                    e.preventDefault();
                    adicionar(title, description, price, image);
                }}>
                    Adicionar Produto
                </button>
            </form>
        </div>
    )
}

export default Formulario;