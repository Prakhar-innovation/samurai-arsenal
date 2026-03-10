import React from "react";
import { FaSearch } from "react-icons/fa";

function Navbar({setCategory,setSearch}){

return(

<div className="navbar">

<div
className="logo"
onClick={()=>setCategory("all")}
>
⚔ Samurai Arsenal
</div>

<ul className="nav-menu">

<li onClick={()=>setCategory("all")}>Home</li>
<li onClick={()=>setCategory("katana")}>Katanas</li>
<li onClick={()=>setCategory("kunai")}>Kunai</li>
<li onClick={()=>setCategory("spear")}>Spears</li>
<li onClick={()=>setCategory("clothing")}>Clothing</li>

</ul>

<div className="search-container">

<FaSearch className="search-icon"/>

<input
type="text"
placeholder="Search weapons..."
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

</div>

)

}

export default Navbar
