import images from "./assets/images.jpg";
import images2 from "./assets/images2.jpg";
import images3 from "./assets/images3.jpg";

function Course(props) {
  const image = "html";

  if (props.show == true) {
    return (
      <div className="book">
        <img src={props.image} alt="html" width="180" height="100" />
        <h6>{props.name}</h6>
        <h3>{props.price}</h3>
        <p>{props.ratings}</p>
      </div>
    );
  }
}

export default Course;
