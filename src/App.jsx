import Navbar from "./navbar";
import Course from "./course";
import Footer from "./Footer";
import images from "./assets/images.jpg";
import images2 from "./assets/images2.jpg";
import images3 from "./assets/images3.jpg";

function App() {
  return (
    <>
      <Course
        name="PYTHON"
        price="$1500"
        image={images}
        show={true}
        ratings=" RATE ⭐⭐⭐"
      />
      <Course
        name="java"
        price="$1500"
        image={images2}
        ratings=" RATE ⭐⭐⭐"
      />
      <Course
        name="REACT"
        price="$1500"
        image={images3}
        ratings=" RATE ⭐⭐⭐"
      />
    </>
  );
}

export default App;
