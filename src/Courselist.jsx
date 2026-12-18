import { useState } from "react";
import Course from "./course";
import images from "./assets/images.jpg";
import images2 from "./assets/images2.jpg";
import images3 from "./assets/images3.jpg";

function Courselist() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "PYTHON",
      price: "$1500",
      image: images,
      show: true,
      ratings: "RATE ⭐⭐⭐",
    },
    {
      id: 2,
      name: "JAVASCRIPT",
      price: "$1200",
      image: images2,
      show: true,
      ratings: "RATE ⭐⭐⭐⭐",
    },
    {
      id: 3,
      name: "REACT",
      price: "$1800",
      image: images3,
      show: true,
      ratings: "RATE ⭐⭐⭐⭐⭐",
    },
  ]);

  function handling(id) {
    const newCourses = courses.filter((cor) => cor.id !== id);
    setCourses(newCourses);
  }

  const sortedCourses = [...courses].sort(
    (x, y) =>
      Number(y.price.replace("$", "")) - Number(x.price.replace("$", ""))
  );

  const courseslist = sortedCourses.map((cor) => (
    <Course
      key={cor.id}
      id={cor.id}
      name={cor.name}
      price={cor.price}
      image={cor.image}
      show={cor.show}
      ratings={cor.ratings}
      delete={handling}
    />
  ));

  return <>{courseslist}</>;
}

export default Courselist;
