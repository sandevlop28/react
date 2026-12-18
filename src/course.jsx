import { useState } from "react";

function Course(props) {
  const [purchased, setpurchased] = useState(false);
  const [count, setcount] = useState(0);

  function onbuy(discount) {
    console.log(props.name, "purchase", discount, "discount%");
    setpurchased(true);
  }

  const increment = () => {
    setcount((x) => x + 1);
  };

  const decrement = () => {
    setcount((x) => x - 1);
  };

  return (
    <div className="book">
      <img src={props.image} alt={props.name} width="180" height="100" />
      <h6>{props.name}</h6>
      <h3>{props.price}</h3>
      <p>{props.ratings}</p>
      <br />
      <button onClick={() => onbuy(30)}>buy now</button>
      <p>{purchased ? "already purchase" : "not purchase"}</p>
      <br />
      <div>
        <button onClick={decrement}>-</button>
        <span> stock: {count} </span>
        <button onClick={increment}>+</button> <br /><br />
        <button onClick={() => props.delete(props.id)}>delete</button>
      </div>
    </div>
  );
}

export default Course;

