import { memo, useContext } from "react";
import restaurants from "../data/restaurants";
import { CartContext } from "../context/CartContext";

const RestaurantRow = memo(function RestaurantRow({ restaurant, count, onChange }) {
  console.log("Render:", restaurant.name);

  return (
    <article className="restaurant-row">
      <span className="restaurant-emoji">{restaurant.image}</span>
      <div className="restaurant-row-details">
        <h3>{restaurant.name}</h3>
        <p>{restaurant.food}</p>
      </div>
      <span className="rating">⭐ {restaurant.rating}</span>
      <button onClick={() => onChange(restaurant.id, -1)}>−</button>
      <span>{count}</span>
      <button onClick={() => onChange(restaurant.id, 1)}>+</button>
    </article>
  );
});

function Restaurant() {
  const { items, changeQuantity } = useContext(CartContext);

  return (
    <main className="app">
      <h1>🍽️ Available Restaurants</h1>
      <p>Explore restaurants near you</p>

      <div className="restaurant-list">
        {restaurants.map((r) => (
          <RestaurantRow
            key={r.id}
            restaurant={r}
            count={items[r.id] || 0}
            onChange={changeQuantity}
          />
        ))}
      </div>
    </main>
  );
}

export default Restaurant;