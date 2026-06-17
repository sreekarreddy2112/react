import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';


function Customcorosel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Carousel activeIndex={index} onSelect={handleSelect}>
      <Carousel.Item>
        <img style={{height:"50vh",width:"50vw"}} src="https://images.pexels.com/photos/2882566/pexels-photo-2882566.jpeg" alt="First slide" />
        <Carousel.Caption>
          <h3>Login slide </h3>
          <p>This is Login Page.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img style={{height:"50vh",width:"50vw"}} src="https://images.pexels.com/photos/2882557/pexels-photo-2882557.jpeg" alt="Second slide" />
        <Carousel.Caption>
          <h3>Enter slide </h3>
          <p>This is Enter Page.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img style={{height:"50vh",width:"50vw"}} src="https://images.pexels.com/photos/2882667/pexels-photo-2882667.jpeg" alt="Third slide" />
        <Carousel.Caption>
          <h3>Store slide </h3>
          <p>
            This is Store Page.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Customcorosel;