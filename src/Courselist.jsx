import { useState, useEffect } from "react";
 import Course from "./course";
import useFetch from "./datafetch";

function Courselist() {
  const { data: courses, setData: setCourses, error } = useFetch("http://localhost:3000/course");

  function handling(id) {
    const newCourses = courses.filter((cor) => cor.id !== id);
    setCourses(newCourses);
  }

  if (error) {
    return <p style={{ color: "red", fontWeight: "bold" }}>Error: {error}</p>;
  }

  const sortedCourses = [...courses].sort(
    (x, y) => Number(y.price.replace("$", "")) - Number(x.price.replace("$", ""))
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
