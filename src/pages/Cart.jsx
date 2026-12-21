import { useContext } from "react";
import { Link } from "react-router";
import { CartContext } from "../context/CartContext";
import restaurants from "../data/restaurants";

function Cart() {
  const { items, quantity, isFirstOrder, changeQuantity, dispatch } =
    useContext(CartContext);

  const price = 250; // dummy price
  const total = quantity * price;
  const discount = isFirstOrder ? Math.round(total * 0.1) : 0;

  return (
    <main className="app">
      <h1>🛒 Your Cart</h1>

      {restaurants.filter(r => items[r.id] > 0).map(r => (
        <article className="restaurant-row" key={r.id}>
          <span className="restaurant-emoji">{r.image}</span>
          <div className="restaurant-row-details">
            <h3>{r.name}</h3>
            <p>₹{price} × {items[r.id]}</p>
          </div>
          <button onClick={() => changeQuantity(r.id, -1)}>−</button>
          <span>{items[r.id]}</span>
          <button onClick={() => changeQuantity(r.id, 1)}>+</button>
        </article>
      ))}

      {quantity === 0 ? (
        <p>Cart is empty. <Link to="/restaurant">Add food</Link></p>
      ) : (
        <>
          <p>Subtotal: ₹{total}</p>
          {isFirstOrder && <p>First order 10% off: −₹{discount}</p>}
          <h2>Total: ₹{total - discount}</h2>

          <button onClick={() => dispatch({ type: "clear" })}>Clear Cart</button>{" "}
          <Link to="/tracking" className="primary-btn"
            onClick={() => dispatch({ type: "placeOrder" })}>
            Place Order
          </Link>
        </>
      )}
    </main>
  );
}

export default Cart;