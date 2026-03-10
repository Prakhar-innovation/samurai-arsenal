import { useState } from "react"
import products from "./products"
import ProductList from "./ProductList"
import SearchBar from "./SearchBar"

function Home(){

const [search,setSearch] = useState("")

const filteredProducts = products.filter(p =>
p.name.toLowerCase().includes(search.toLowerCase())
)

return(

<div className="content">

<h1 className="main-title">Samurai Arsenal</h1>

<SearchBar setSearch={setSearch}/>

<ProductList products={filteredProducts}/>

</div>

)

}

export default Home
