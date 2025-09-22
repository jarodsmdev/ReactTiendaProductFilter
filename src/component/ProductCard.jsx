import './ProductCard.css'

function ProductCard({name, price, description}){
    return(
        <div className="product-card">
            <h3 className="product-name">{name}</h3>
            <p className="product-price">${price}</p>
            <p className="product-descripcion">{description}</p>
            <button className="add-to-cart">Agregar al carrito</button>
        </div>
    )
}

export default ProductCard;