import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import restaurants from "../data/restaurants";

function Home() {
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  function handleChange(event) {
    setSearch(event.target.value);
  }

  const searchText = search.trim().toLowerCase();

  const filteredRestaurants = restaurants.filter((restaurant) => {
    return (
      restaurant.name.toLowerCase().includes(searchText) ||
      restaurant.food.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="app">
      <header className="app-header">
        <h1>Discover delicious food</h1>
        <p>Order from your favourite restaurants</p>
      </header>

      <div className="search-container">
        <span aria-hidden="true">🔍</span>

        <input
          ref={inputRef}
          type="text"
          placeholder="Search restaurants or food..."
          aria-label="Search restaurants or food"
          value={search}
          onChange={handleChange}
        />
      </div>

      <h2 className="section-title">
        Restaurants ({filteredRestaurants.length})
      </h2>

      <div className="restaurant-grid">
        {filteredRestaurants.map((restaurant) => (
          <Link
            to="/restaurant"
            key={restaurant.id}
            className="block"
          >
            <article className="restaurant-card">
              <div className="food-image">{restaurant.image}</div>

              <div className="restaurant-details">
                <h3>{restaurant.name}</h3>
                <p className="food-name">{restaurant.food}</p>

                <div className="restaurant-info">
                  <span className="rating">⭐ {restaurant.rating}</span>
                  <span>🕒 {restaurant.deliveryTime} mins</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <div className="no-results">
          <h2>😕 No restaurants found</h2>
          <p>Try searching for something else.</p>
        </div>
      )}
    </main>
  );
}

export default Home;