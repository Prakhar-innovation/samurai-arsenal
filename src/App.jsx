import React, { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./Navbar";
import ProductList from "./ProductList";
import CartSummary from "./CartSummary";
import products from "./products";

function App(){

const [cart,setCart] = useState([]);
const [category,setCategory] = useState("all");
const [search,setSearch] = useState("");
const [showCart,setShowCart] = useState(false);
const [slash,setSlash] = useState(false);

/* =============================
ADD TO CART
============================= */

const handleAddToCart = (product)=>{

setCart(prev=>{

const exist = prev.find(item=>item.id===product.id);

if(exist){

return prev.map(item =>
item.id===product.id
? {...item,qty:item.qty+1}
: item
);

}

return [...prev,{...product,qty:1}];

});

/* trigger slash animation */

setSlash(true);

setTimeout(()=>{
setSlash(false);
},400);

};

/* =============================
REMOVE ITEM
============================= */

const removeFromCart = (id)=>{

setCart(prev => prev.filter(item=>item.id!==id));

};

/* =============================
FILTER PRODUCTS
============================= */

const filteredProducts = products.filter(product=>{

const categoryMatch =
category==="all" || product.category===category;

const searchMatch =
product.name.toLowerCase().includes(search.toLowerCase());

return categoryMatch && searchMatch;

});

/* =============================
PARALLAX BACKGROUND
============================= */

useEffect(()=>{

const moveBackground = (e)=>{

const x = (window.innerWidth/2 - e.clientX)/40;
const y = (window.innerHeight/2 - e.clientY)/40;

const bg = document.querySelector(".background-video");

if(bg){

bg.style.transform =
`translate(${x}px, ${y}px) scale(1.05)`;

}

};

window.addEventListener("mousemove",moveBackground);

return ()=>{
window.removeEventListener("mousemove",moveBackground);
};

},[]);

/* =============================
CURSOR TRAIL
============================= */

useEffect(()=>{

const moveCursor=(e)=>{

const dot=document.createElement("div");

dot.className="cursor-trail";

dot.style.left=e.clientX+"px";
dot.style.top=e.clientY+"px";

document.body.appendChild(dot);

setTimeout(()=>dot.remove(),600);

};

window.addEventListener("mousemove",moveCursor);

return ()=>{
window.removeEventListener("mousemove",moveCursor);
};

},[]);

return(

<div className="app-container">

  {/* NAVBAR */}

<Navbar
setCategory={setCategory}
setSearch={setSearch}
/>

{/* BACKGROUND VIDEO */}

<video
className="background-video"
autoPlay
loop
muted
playsInline

>

<source src="/ronin.mp4" type="video/mp4"/>
</video>

{/* SLASH EFFECT */}

{slash && <div className="slash-effect"></div>}

{/* MAIN CONTENT */}

<div className="content">

<h1 className="main-title">
Samurai Arsenal
</h1>

<ProductList
products={filteredProducts}
onAddToCart={handleAddToCart}
/>

</div>

{/* CART ICON */}

<div
className="cart-icon"
onClick={()=>setShowCart(!showCart)}
>

🛒

<span className="cart-count">
{cart.reduce((a,b)=>a+b.qty,0)}
</span>

</div>

{/* CART PANEL */}

{showCart && (

<CartSummary
cartItems={cart}
removeFromCart={removeFromCart}
closeCart={()=>setShowCart(false)}
/>

)}

{/* FOOTER */}

<footer className="footer">

⚔ Samurai Arsenal • Forged for Warriors

</footer>

</div>

);

}

export default App;
