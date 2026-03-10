import { useParams } from "react-router-dom"
import products from "./products"
import ProductList from "./ProductList"

function CategoryPage(){

const {category} = useParams()

const filteredProducts = products.filter(
p => p.category === category
)

return(

<div className="content">

<h2 className="section-title">{category}</h2>

<ProductList products={filteredProducts}/>

</div>

)

}

export default CategoryPage
