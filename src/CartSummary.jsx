function CartSummary({ cartItems, removeFromCart, closeCart }) {

const total = cartItems.reduce(
(sum, item) => sum + item.price * item.qty,
0
);

return (

<div className="cart-panel">

<div className="cart-header">

<h2>Your Cart</h2>

<button className="cart-close" onClick={closeCart}>
✖
</button>

</div>

{cartItems.length === 0 && <p>Cart is empty</p>}

{cartItems.map(item => (

<div key={item.id} className="cart-item">

<img src={item.image} alt={item.name} />

<div>

<h4>{item.name}</h4>

<p>₹{item.price}</p>

<p>Qty: {item.qty}</p>

<button
className="remove-btn"
onClick={() => removeFromCart(item.id)}

>

Remove </button>

</div>

</div>

))}

<h3>Total: ₹{total}</h3>

</div>

);

}

export default CartSummary;
