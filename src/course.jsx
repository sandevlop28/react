import { useEffect, useState } from "react";

function Course(props) {
  const [purchased, setPurchased] = useState(false);
  const [count, setCount] = useState(0);

  // Runs whenever 'purchased' changes for this specific course
  useEffect(() => {
    if (purchased) {
      console.log(`${props.name} status changed to purchased!`);
    }
  }, [purchased, props.name]);

  function onbuy(discount) {
    console.log(props.name, "purchase", discount, "discount%");
    setPurchased(true);
  }

  const increment = () => {
    setCount((x) => x + 1);
  };

  const decrement = () => {
    // Prevents stock from going below 0
    setCount((x) => Math.max(0, x - 1));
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
        <button onClick={increment}>+</button> <br />
        <br />
        <button onClick={() => props.delete(props.id)}>delete</button>
      </div>
    </div>
  );
}

export default Course;
